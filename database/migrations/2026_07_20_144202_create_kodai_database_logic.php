<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $driver = DB::getDriverName();

        if ($driver === 'mysql') {
            // ==========================================
            // MYSQL IMPLEMENTATION
            // ==========================================

            // 1. TRIGGER: Auto-Calculate Project Progress
            try {
                DB::unprepared('DROP TRIGGER IF EXISTS trg_update_project_progress;');
                DB::unprepared('
                    CREATE TRIGGER trg_update_project_progress
                    AFTER UPDATE ON tasks
                    FOR EACH ROW
                    BEGIN
                        DECLARE total_tasks INT DEFAULT 0;
                        DECLARE completed_tasks INT DEFAULT 0;
                        DECLARE proj_progress INT DEFAULT 0;

                        IF (OLD.status != NEW.status) THEN
                            SELECT COUNT(*) INTO total_tasks FROM tasks WHERE project_id = NEW.project_id;
                            SELECT COUNT(*) INTO completed_tasks FROM tasks WHERE project_id = NEW.project_id AND status = \'done\';

                            IF total_tasks > 0 THEN
                                SET proj_progress = FLOOR((completed_tasks * 100) / total_tasks);
                            ELSE
                                SET proj_progress = 0;
                            END IF;

                            UPDATE projects SET progress_percentage = proj_progress WHERE id = NEW.project_id;
                        END IF;
                    END;
                ');
            } catch (\Throwable $e) {
                // Diabaikan jika AWS RDS membatasi pembuatan trigger (log_bin_trust_function_creators)
            }

            // 2. STORED PROCEDURE: Generate Monthly Invoice
            try {
                DB::unprepared('DROP PROCEDURE IF EXISTS sp_generate_client_invoice;');
                DB::unprepared('
                    CREATE PROCEDURE sp_generate_client_invoice(IN p_client_id INT, IN p_month INT, IN p_year INT)
                    BEGIN
                        DECLARE total_due DECIMAL(15,2) DEFAULT 0.00;

                        SELECT COALESCE(SUM((ts.duration_minutes / 60.0) * u.hourly_rate), 0) INTO total_due
                        FROM timesheets ts
                        JOIN tasks t ON ts.task_id = t.id
                        JOIN projects p ON t.project_id = p.id
                        JOIN users u ON ts.user_id = u.id
                        WHERE p.client_id = p_client_id
                          AND MONTH(ts.start_time) = p_month
                          AND YEAR(ts.start_time) = p_year
                          AND ts.duration_minutes IS NOT NULL;

                        IF total_due > 0 THEN
                            INSERT INTO invoices (client_id, total_amount, month, year, generated_at)
                            VALUES (p_client_id, total_due, p_month, p_year, NOW());
                        END IF;
                    END;
                ');
            } catch (\Throwable $e) {
                // Diabaikan jika AWS RDS membatasi procedure
            }

            // 3. TRIGGER: Audit Log for Job Requests
            try {
                DB::unprepared('DROP TRIGGER IF EXISTS trg_audit_job_request_status_insert;');
                DB::unprepared('
                    CREATE TRIGGER trg_audit_job_request_status_insert
                    AFTER INSERT ON job_requests
                    FOR EACH ROW
                    BEGIN
                        INSERT INTO job_request_audits (job_request_id, old_status, new_status, changed_at)
                        VALUES (NEW.id, NULL, NEW.status, NOW());
                    END;
                ');

                DB::unprepared('DROP TRIGGER IF EXISTS trg_audit_job_request_status_update;');
                DB::unprepared('
                    CREATE TRIGGER trg_audit_job_request_status_update
                    AFTER UPDATE ON job_requests
                    FOR EACH ROW
                    BEGIN
                        IF (OLD.status != NEW.status) THEN
                            INSERT INTO job_request_audits (job_request_id, old_status, new_status, changed_at)
                            VALUES (NEW.id, OLD.status, NEW.status, NOW());
                        END IF;
                    END;
                ');
            } catch (\Throwable $e) {
                // Diabaikan jika AWS RDS membatasi trigger
            }

            // 4. INDEXING (Selalu berhasil di RDS)
            try { DB::unprepared('CREATE INDEX idx_timesheets_user_date ON timesheets(user_id, start_time);'); } catch (\Throwable $e) {}
            try { DB::unprepared('CREATE INDEX idx_tasks_project_status ON tasks(project_id, status);'); } catch (\Throwable $e) {}
            try { DB::unprepared('CREATE INDEX idx_job_requests_client ON job_requests(client_id);'); } catch (\Throwable $e) {}

        } else {
            // ==========================================
            // POSTGRESQL IMPLEMENTATION
            // ==========================================

            // 1. TRIGGER: Auto-Calculate Project Progress
            DB::unprepared('
                CREATE OR REPLACE FUNCTION update_project_progress()
                RETURNS TRIGGER AS $$
                DECLARE
                    total_tasks INT;
                    completed_tasks INT;
                    proj_progress INT;
                BEGIN
                    -- Only proceed if status is changing
                    IF (TG_OP = \'UPDATE\' AND OLD.status IS DISTINCT FROM NEW.status) THEN
                        -- Get total tasks for this project
                        SELECT COUNT(*) INTO total_tasks FROM tasks WHERE project_id = NEW.project_id;
                        
                        -- Get completed tasks for this project
                        SELECT COUNT(*) INTO completed_tasks FROM tasks WHERE project_id = NEW.project_id AND status = \'done\';
                        
                        IF total_tasks > 0 THEN
                            proj_progress := (completed_tasks * 100) / total_tasks;
                        ELSE
                            proj_progress := 0;
                        END IF;
                        
                        -- Update the project
                        UPDATE projects SET progress_percentage = proj_progress WHERE id = NEW.project_id;
                    END IF;
                    
                    RETURN NEW;
                END;
                $$ LANGUAGE plpgsql;
            ');

            DB::unprepared('
                CREATE TRIGGER trg_update_project_progress
                AFTER UPDATE ON tasks
                FOR EACH ROW
                EXECUTE FUNCTION update_project_progress();
            ');

            // 2. STORED PROCEDURE: Generate Monthly Invoice
            DB::unprepared('
                CREATE OR REPLACE PROCEDURE sp_generate_client_invoice(p_client_id INT, p_month INT, p_year INT)
                LANGUAGE plpgsql
                AS $$
                DECLARE
                    total_due DECIMAL(15,2) := 0;
                    sheet_record RECORD;
                BEGIN
                    -- Loop through all timesheets for this client in the given month and year
                    FOR sheet_record IN
                        SELECT ts.duration_minutes, u.hourly_rate
                        FROM timesheets ts
                        JOIN tasks t ON ts.task_id = t.id
                        JOIN projects p ON t.project_id = p.id
                        JOIN users u ON ts.user_id = u.id
                        WHERE p.client_id = p_client_id
                          AND EXTRACT(MONTH FROM ts.start_time) = p_month
                          AND EXTRACT(YEAR FROM ts.start_time) = p_year
                          AND ts.duration_minutes IS NOT NULL
                    LOOP
                        -- Calculate cost: duration in hours * hourly rate
                        total_due := total_due + ((sheet_record.duration_minutes::DECIMAL / 60) * sheet_record.hourly_rate);
                    END LOOP;

                    -- Insert into invoices if total_due > 0
                    IF total_due > 0 THEN
                        INSERT INTO invoices (client_id, total_amount, month, year, generated_at)
                        VALUES (p_client_id, total_due, p_month, p_year, NOW());
                    END IF;
                END;
                $$;
            ');

            // 3. TRIGGER: Audit Log for Job Requests (LSP Show-Off)
            DB::unprepared('
                CREATE OR REPLACE FUNCTION audit_job_request_status()
                RETURNS TRIGGER AS $$
                BEGIN
                    -- If status changes, log it to the audit table
                    IF (TG_OP = \'UPDATE\' AND OLD.status IS DISTINCT FROM NEW.status) THEN
                        INSERT INTO job_request_audits (job_request_id, old_status, new_status, changed_at)
                        VALUES (NEW.id, OLD.status, NEW.status, NOW());
                    END IF;
                    
                    -- For insert, also log the initial status
                    IF (TG_OP = \'INSERT\') THEN
                        INSERT INTO job_request_audits (job_request_id, old_status, new_status, changed_at)
                        VALUES (NEW.id, NULL, NEW.status, NOW());
                    END IF;

                    RETURN NEW;
                END;
                $$ LANGUAGE plpgsql;
            ');

            DB::unprepared('
                CREATE TRIGGER trg_audit_job_request_status
                AFTER INSERT OR UPDATE ON job_requests
                FOR EACH ROW
                EXECUTE FUNCTION audit_job_request_status();
            ');

            // 4. ADVANCED INDEXING (For Profiling Optimization)
            DB::unprepared('CREATE INDEX idx_timesheets_user_date ON timesheets(user_id, start_time);');
            DB::unprepared('CREATE INDEX idx_tasks_project_status ON tasks(project_id, status);');
            DB::unprepared('CREATE INDEX idx_job_requests_client ON job_requests(client_id);');
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        $driver = DB::getDriverName();

        if ($driver === 'mysql') {
            try { DB::unprepared('DROP INDEX IF EXISTS idx_job_requests_client ON job_requests;'); } catch (\Throwable $e) {}
            try { DB::unprepared('DROP INDEX IF EXISTS idx_tasks_project_status ON tasks;'); } catch (\Throwable $e) {}
            try { DB::unprepared('DROP INDEX IF EXISTS idx_timesheets_user_date ON timesheets;'); } catch (\Throwable $e) {}

            try { DB::unprepared('DROP TRIGGER IF EXISTS trg_audit_job_request_status_update;'); } catch (\Throwable $e) {}
            try { DB::unprepared('DROP TRIGGER IF EXISTS trg_audit_job_request_status_insert;'); } catch (\Throwable $e) {}
            try { DB::unprepared('DROP PROCEDURE IF EXISTS sp_generate_client_invoice;'); } catch (\Throwable $e) {}
            try { DB::unprepared('DROP TRIGGER IF EXISTS trg_update_project_progress;'); } catch (\Throwable $e) {}
        } else {
            DB::unprepared('DROP INDEX IF EXISTS idx_job_requests_client;');
            DB::unprepared('DROP INDEX IF EXISTS idx_tasks_project_status;');
            DB::unprepared('DROP INDEX IF EXISTS idx_timesheets_user_date;');
            
            DB::unprepared('DROP TRIGGER IF EXISTS trg_audit_job_request_status ON job_requests;');
            DB::unprepared('DROP FUNCTION IF EXISTS audit_job_request_status();');

            DB::unprepared('DROP PROCEDURE IF EXISTS sp_generate_client_invoice(INT, INT, INT);');
            
            DB::unprepared('DROP TRIGGER IF EXISTS trg_update_project_progress ON tasks;');
            DB::unprepared('DROP FUNCTION IF EXISTS update_project_progress();');
        }
    }
};

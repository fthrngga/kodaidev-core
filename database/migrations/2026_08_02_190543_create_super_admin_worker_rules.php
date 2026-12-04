<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Audit Table for Rate Changes (Universal Blueprint)
        if (!Schema::hasTable('worker_rate_audits')) {
            Schema::create('worker_rate_audits', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
                $table->decimal('old_rate', 10, 2);
                $table->decimal('new_rate', 10, 2);
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (DB::getDriverName() === 'pgsql') {
            // 2. PL/pgSQL Function: Audit Rate Change
            DB::unprepared("
                CREATE OR REPLACE FUNCTION audit_worker_rate_change() RETURNS trigger AS $$
                BEGIN
                    IF NEW.hourly_rate IS DISTINCT FROM OLD.hourly_rate AND OLD.role = 'worker' THEN
                        INSERT INTO worker_rate_audits (user_id, old_rate, new_rate)
                        VALUES (OLD.id, OLD.hourly_rate, NEW.hourly_rate);
                    END IF;
                    RETURN NEW;
                END;
                $$ LANGUAGE plpgsql;
            ");

            DB::unprepared("
                DROP TRIGGER IF EXISTS trg_audit_worker_rate ON users;
                CREATE TRIGGER trg_audit_worker_rate
                AFTER UPDATE ON users
                FOR EACH ROW EXECUTE PROCEDURE audit_worker_rate_change();
            ");

            // 3. PL/pgSQL Function: Prevent Deletion of Active Worker
            DB::unprepared("
                CREATE OR REPLACE FUNCTION check_worker_active_before_delete() RETURNS trigger AS $$
                BEGIN
                    IF OLD.role = 'worker' THEN
                        IF EXISTS (SELECT 1 FROM tasks WHERE user_id = OLD.id AND status != 'done') THEN
                            RAISE EXCEPTION 'Worker has active unfinished tasks and cannot be deleted.';
                        END IF;
                    END IF;
                    RETURN OLD;
                END;
                $$ LANGUAGE plpgsql;
            ");

            DB::unprepared("
                DROP TRIGGER IF EXISTS trg_check_worker_delete ON users;
                CREATE TRIGGER trg_check_worker_delete
                BEFORE DELETE ON users
                FOR EACH ROW EXECUTE PROCEDURE check_worker_active_before_delete();
            ");
        }
    }

    public function down(): void
    {
        if (DB::getDriverName() === 'pgsql') {
            DB::unprepared("DROP TRIGGER IF EXISTS trg_check_worker_delete ON users;");
            DB::unprepared("DROP FUNCTION IF EXISTS check_worker_active_before_delete();");
            
            DB::unprepared("DROP TRIGGER IF EXISTS trg_audit_worker_rate ON users;");
            DB::unprepared("DROP FUNCTION IF EXISTS audit_worker_rate_change();");
        }
        
        Schema::dropIfExists('worker_rate_audits');
    }
};

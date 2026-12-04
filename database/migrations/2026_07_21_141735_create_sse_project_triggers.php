<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (DB::getDriverName() !== 'pgsql') {
            return;
        }

        // 1. Create the notify function (PostgreSQL only)
        DB::unprepared("
            CREATE OR REPLACE FUNCTION notify_project_update() RETURNS trigger AS $$
            BEGIN
                -- Notify with payload containing project_id
                -- NEW.project_id works for tasks and project_comments because both have project_id column
                PERFORM pg_notify('project_updates_' || NEW.project_id, '{\"event\": \"update\"}');
                RETURN NEW;
            END;
            $$ LANGUAGE plpgsql;
        ");

        // 2. Attach triggers to tables
        DB::unprepared("
            DROP TRIGGER IF EXISTS trg_tasks_update ON tasks;
            CREATE TRIGGER trg_tasks_update 
            AFTER INSERT OR UPDATE ON tasks 
            FOR EACH ROW EXECUTE PROCEDURE notify_project_update();
        ");

        DB::unprepared("
            DROP TRIGGER IF EXISTS trg_comments_update ON project_comments;
            CREATE TRIGGER trg_comments_update 
            AFTER INSERT OR UPDATE ON project_comments 
            FOR EACH ROW EXECUTE PROCEDURE notify_project_update();
        ");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (DB::getDriverName() !== 'pgsql') {
            return;
        }

        DB::unprepared("DROP TRIGGER IF EXISTS trg_tasks_update ON tasks;");
        DB::unprepared("DROP TRIGGER IF EXISTS trg_comments_update ON project_comments;");
        DB::unprepared("DROP FUNCTION IF EXISTS notify_project_update();");
    }
};

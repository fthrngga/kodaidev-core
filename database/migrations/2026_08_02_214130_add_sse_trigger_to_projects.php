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

        DB::unprepared("
            CREATE OR REPLACE FUNCTION notify_project_self_update() RETURNS trigger AS $$
            BEGIN
                PERFORM pg_notify('project_updates_' || NEW.id, '{\"event\": \"update\"}');
                RETURN NEW;
            END;
            $$ LANGUAGE plpgsql;
        ");

        DB::unprepared("
            DROP TRIGGER IF EXISTS trg_projects_update ON projects;
            CREATE TRIGGER trg_projects_update 
            AFTER INSERT OR UPDATE ON projects 
            FOR EACH ROW EXECUTE PROCEDURE notify_project_self_update();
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

        DB::unprepared("DROP TRIGGER IF EXISTS trg_projects_update ON projects;");
        DB::unprepared("DROP FUNCTION IF EXISTS notify_project_self_update();");
    }
};

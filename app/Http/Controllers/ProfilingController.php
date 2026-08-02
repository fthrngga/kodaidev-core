<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ProfilingController extends Controller
{
    public function index()
    {
        // 1. Storage & Index Metrics
        $storageMetrics = DB::select("
            SELECT 
                relname AS table_name, 
                pg_size_pretty(pg_total_relation_size(relname::text)) AS total_size, 
                pg_size_pretty(pg_indexes_size(relname::text)) AS index_size,
                pg_size_pretty(pg_table_size(relname::text)) AS table_size
            FROM pg_class 
            WHERE relkind = 'r' 
              AND relnamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public') 
            ORDER BY pg_total_relation_size(relname::text) DESC;
        ");

        // 2. Table Traffic & Scan Metrics
        $trafficMetrics = DB::select("
            SELECT 
                relname AS table_name,
                seq_scan,
                idx_scan,
                n_tup_ins AS rows_inserted,
                n_tup_upd AS rows_updated,
                n_tup_del AS rows_deleted,
                n_live_tup AS live_rows
            FROM pg_stat_user_tables
            ORDER BY (n_tup_ins + n_tup_upd + n_tup_del) DESC;
        ");

        // 3. Database Overall Summary
        $dbSummary = DB::select("
            SELECT 
                pg_size_pretty(pg_database_size(current_database())) as total_db_size,
                current_database() as db_name,
                current_setting('server_version') as pg_version
        ")[0];

        return Inertia::render('DatabaseProfiling', [
            'storageMetrics' => $storageMetrics,
            'trafficMetrics' => $trafficMetrics,
            'dbSummary' => $dbSummary,
        ]);
    }
}

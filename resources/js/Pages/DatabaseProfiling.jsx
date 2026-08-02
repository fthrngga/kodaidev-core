import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function DatabaseProfiling({ storageMetrics, trafficMetrics, dbSummary }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-bold uppercase tracking-widest text-true-black">
                    PostgreSQL System Health
                </h2>
            }
        >
            <Head title="Database Health Metrics" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                
                {/* Header Alert */}
                <div className="border-[2px] border-black bg-acid-green p-4 font-mono shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <h3 className="font-bold text-lg uppercase mb-1">Live Database Diagnostics</h3>
                    <p className="text-sm">
                        These metrics are queried directly from PostgreSQL's internal system catalogs (<span className="bg-black text-acid-green px-1">pg_class</span> and <span className="bg-black text-acid-green px-1">pg_stat_user_tables</span>).
                        They represent raw, un-cached data reflecting the physical state of the database engine.
                    </p>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="border-[2px] border-black bg-paper p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all">
                        <div className="font-mono text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Total DB Size</div>
                        <div className="text-4xl font-black font-mono">{dbSummary.total_db_size}</div>
                    </div>
                    <div className="border-[2px] border-black bg-electric-blue text-paper p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all">
                        <div className="font-mono text-sm font-bold uppercase tracking-widest text-blue-200 mb-2">Active Database</div>
                        <div className="text-3xl font-black font-mono">{dbSummary.db_name}</div>
                    </div>
                    <div className="border-[2px] border-black bg-true-black text-paper p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all">
                        <div className="font-mono text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">PostgreSQL Version</div>
                        <div className="text-xl font-bold font-mono overflow-hidden whitespace-nowrap text-ellipsis">{dbSummary.pg_version.split(',')[0]}</div>
                    </div>
                </div>

                {/* Storage & Index Metrics Table */}
                <div className="border-[4px] border-black bg-paper shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                    <div className="border-b-[4px] border-black bg-safety-orange p-4 flex justify-between items-center">
                        <h3 className="font-black text-xl uppercase tracking-widest text-true-black">Physical Storage Analysis</h3>
                        <span className="font-mono text-xs font-bold bg-white px-2 py-1 border-[1px] border-black">pg_class</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left font-mono text-sm whitespace-nowrap">
                            <thead className="border-b-[2px] border-black bg-gray-200">
                                <tr>
                                    <th className="border-r-[2px] border-black px-4 py-3 text-true-black">TABLE NAME</th>
                                    <th className="border-r-[2px] border-black px-4 py-3 text-true-black text-right">DATA SIZE</th>
                                    <th className="border-r-[2px] border-black px-4 py-3 text-true-black text-right">INDEX SIZE</th>
                                    <th className="px-4 py-3 text-true-black text-right">TOTAL SIZE (DATA + INDEX)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {storageMetrics.map((row, idx) => (
                                    <tr key={idx} className="border-b-[1px] border-black hover:bg-yellow-100 transition-colors">
                                        <td className="border-r-[2px] border-black px-4 py-3 font-bold text-true-black bg-gray-50">{row.table_name}</td>
                                        <td className="border-r-[2px] border-black px-4 py-3 text-right">{row.table_size}</td>
                                        <td className="border-r-[2px] border-black px-4 py-3 text-right">{row.index_size}</td>
                                        <td className="px-4 py-3 text-right font-bold text-acid-green bg-true-black">{row.total_size}</td>
                                    </tr>
                                ))}
                                {storageMetrics.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="px-4 py-4 text-center italic text-gray-500">No tables found in public schema.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Table Traffic & Scan Metrics Table */}
                <div className="border-[4px] border-black bg-paper shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                    <div className="border-b-[4px] border-black bg-electric-blue p-4 flex justify-between items-center">
                        <h3 className="font-black text-xl uppercase tracking-widest text-paper">Tuple Traffic & Query Scans</h3>
                        <span className="font-mono text-xs font-bold bg-white text-true-black px-2 py-1 border-[1px] border-black">pg_stat_user_tables</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left font-mono text-sm whitespace-nowrap">
                            <thead className="border-b-[2px] border-black bg-gray-200">
                                <tr>
                                    <th className="border-r-[2px] border-black px-4 py-3 text-true-black" rowSpan="2">TABLE NAME</th>
                                    <th className="border-r-[2px] border-black px-4 py-3 text-true-black text-center border-b-[2px]" colSpan="2">QUERY PLAN SCANS</th>
                                    <th className="px-4 py-3 text-true-black text-center border-b-[2px]" colSpan="4">TUPLE MUTATIONS (LIFETIME)</th>
                                </tr>
                                <tr>
                                    <th className="border-r-[2px] border-black px-4 py-2 text-right text-xs bg-red-100">SEQ SCAN (SLOW)</th>
                                    <th className="border-r-[2px] border-black px-4 py-2 text-right text-xs bg-green-100">IDX SCAN (FAST)</th>
                                    <th className="border-r-[2px] border-black px-4 py-2 text-right text-xs">INSERTED</th>
                                    <th className="border-r-[2px] border-black px-4 py-2 text-right text-xs">UPDATED</th>
                                    <th className="border-r-[2px] border-black px-4 py-2 text-right text-xs">DELETED</th>
                                    <th className="px-4 py-2 text-right text-xs bg-gray-100">LIVE ROWS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {trafficMetrics.map((row, idx) => (
                                    <tr key={idx} className="border-b-[1px] border-black hover:bg-blue-50 transition-colors">
                                        <td className="border-r-[2px] border-black px-4 py-3 font-bold text-true-black bg-gray-50">{row.table_name}</td>
                                        <td className={`border-r-[2px] border-black px-4 py-3 text-right font-bold ${row.seq_scan > 0 ? 'text-red-600' : 'text-gray-400'}`}>
                                            {row.seq_scan || 0}
                                        </td>
                                        <td className={`border-r-[2px] border-black px-4 py-3 text-right font-bold ${row.idx_scan > 0 ? 'text-green-600' : 'text-gray-400'}`}>
                                            {row.idx_scan || 0}
                                        </td>
                                        <td className="border-r-[2px] border-black px-4 py-3 text-right text-blue-600">{row.rows_inserted || 0}</td>
                                        <td className="border-r-[2px] border-black px-4 py-3 text-right text-yellow-600">{row.rows_updated || 0}</td>
                                        <td className="border-r-[2px] border-black px-4 py-3 text-right text-red-600">{row.rows_deleted || 0}</td>
                                        <td className="px-4 py-3 text-right font-bold">{row.live_rows || 0}</td>
                                    </tr>
                                ))}
                                {trafficMetrics.length === 0 && (
                                    <tr>
                                        <td colSpan="7" className="px-4 py-4 text-center italic text-gray-500">No traffic data found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}

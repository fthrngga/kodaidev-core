import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ metrics }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-bold uppercase tracking-widest text-true-black">
                    Command Center
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    
                    {/* Metric 1 */}
                    <div className="border-[1px] border-black bg-acid-green p-6 shadow-harsh transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="mb-2 text-sm uppercase tracking-widest text-true-black">Active Projects</h3>
                        <div className="font-mono text-5xl font-black text-true-black">{metrics?.active_projects || '00'}</div>
                    </div>

                    {/* Metric 2 */}
                    <div className="border-[1px] border-black bg-safety-orange p-6 shadow-harsh transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="mb-2 text-sm uppercase tracking-widest text-paper">Overdue Tasks</h3>
                        <div className="font-mono text-5xl font-black text-paper">{metrics?.overdue_tasks || '00'}</div>
                    </div>

                    {/* Metric 3 */}
                    <div className="border-[1px] border-black bg-electric-blue p-6 shadow-harsh transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="mb-2 text-sm uppercase tracking-widest text-paper">Dev Workload</h3>
                        <div className="font-mono text-5xl font-black text-paper">{metrics?.workload_hours || '0.0'}h</div>
                    </div>

                </div>

                <div className="mt-8 border-[1px] border-black bg-paper shadow-harsh">
                    <div className="border-b-[1px] border-black bg-true-black px-6 py-4">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-paper">System Log / Recent Activity</h3>
                    </div>
                    <div className="p-0">
                        <table className="w-full text-left font-mono text-sm">
                            <thead className="border-b-[1px] border-black bg-gray-200">
                                <tr>
                                    <th className="border-r-[1px] border-black px-4 py-2">TIMESTAMP</th>
                                    <th className="border-r-[1px] border-black px-4 py-2">EVENT</th>
                                    <th className="px-4 py-2">USER</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b-[1px] border-black hover:bg-acid-green">
                                    <td className="border-r-[1px] border-black px-4 py-2">2026-07-20 09:12:33</td>
                                    <td className="border-r-[1px] border-black px-4 py-2">Project X updated to 100%</td>
                                    <td className="px-4 py-2">SYSTEM</td>
                                </tr>
                                <tr className="border-b-[1px] border-black hover:bg-acid-green">
                                    <td className="border-r-[1px] border-black px-4 py-2">2026-07-20 08:45:11</td>
                                    <td className="border-r-[1px] border-black px-4 py-2">Timesheet logged (120m)</td>
                                    <td className="px-4 py-2">Dev_01</td>
                                </tr>
                                <tr className="hover:bg-acid-green">
                                    <td className="border-r-[1px] border-black px-4 py-2">2026-07-19 23:59:00</td>
                                    <td className="border-r-[1px] border-black px-4 py-2">Invoice #1042 generated</td>
                                    <td className="px-4 py-2">CRON</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

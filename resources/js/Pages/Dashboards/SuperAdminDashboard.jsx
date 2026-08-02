import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function SuperAdminDashboard({ metrics }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-bold uppercase tracking-widest text-true-black">
                    Super Admin Console
                </h2>
            }
        >
            <Head title="Super Admin Dashboard" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    
                    <div className="border-[1px] border-black bg-acid-green p-6 shadow-harsh transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="mb-2 text-sm uppercase tracking-widest text-true-black">Active Projects</h3>
                        <div className="font-mono text-5xl font-black text-true-black">{metrics?.active_projects || '00'}</div>
                    </div>

                    <div className="border-[1px] border-black bg-safety-orange p-6 shadow-harsh transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="mb-2 text-sm uppercase tracking-widest text-paper">Overdue Tasks</h3>
                        <div className="font-mono text-5xl font-black text-paper">{metrics?.overdue_tasks || '00'}</div>
                    </div>

                    <div className="border-[1px] border-black bg-electric-blue p-6 shadow-harsh transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="mb-2 text-sm uppercase tracking-widest text-paper">Total Workers</h3>
                        <div className="font-mono text-5xl font-black text-paper">{metrics?.total_workers || '00'}</div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}

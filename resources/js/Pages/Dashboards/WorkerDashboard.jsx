import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function WorkerDashboard({ metrics }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-bold uppercase tracking-widest text-true-black">
                    Worker Dashboard
                </h2>
            }
        >
            <Head title="Worker Dashboard" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    
                    <div className="border-[1px] border-black bg-acid-green p-6 shadow-harsh transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="mb-2 text-sm uppercase tracking-widest text-true-black">Assigned Tasks</h3>
                        <div className="font-mono text-5xl font-black text-true-black">{metrics?.assigned_tasks || '00'}</div>
                    </div>

                    <div className="border-[1px] border-black bg-electric-blue p-6 shadow-harsh transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="mb-2 text-sm uppercase tracking-widest text-paper">Workload (Hours)</h3>
                        <div className="font-mono text-5xl font-black text-paper">{metrics?.workload_hours || '0.0'}</div>
                    </div>

                </div>

                <div className="mt-8">
                    <Link href={route('job_requests.index')} className="inline-block border-[1px] border-black bg-safety-orange px-6 py-3 font-mono font-bold uppercase tracking-widest text-paper shadow-harsh hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
                        View Pending Job Requests
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

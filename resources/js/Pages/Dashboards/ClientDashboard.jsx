import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function ClientDashboard({ metrics }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-bold uppercase tracking-widest text-true-black">
                    Client Portal
                </h2>
            }
        >
            <Head title="Client Dashboard" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    
                    <div className="border-[1px] border-black bg-electric-blue p-6 shadow-harsh transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="mb-2 text-sm uppercase tracking-widest text-paper">Active Projects</h3>
                        <div className="font-mono text-5xl font-black text-paper">{metrics?.active_projects || '00'}</div>
                    </div>

                    <div className="border-[1px] border-black bg-safety-orange p-6 shadow-harsh transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="mb-2 text-sm uppercase tracking-widest text-paper">Pending Requests</h3>
                        <div className="font-mono text-5xl font-black text-paper">{metrics?.pending_requests || '00'}</div>
                    </div>

                </div>

                <div className="mt-8">
                    <Link href={route('job_requests.index')} className="inline-block border-[1px] border-black bg-acid-green px-6 py-3 font-mono font-bold uppercase tracking-widest text-true-black shadow-harsh hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
                        Request New Job
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

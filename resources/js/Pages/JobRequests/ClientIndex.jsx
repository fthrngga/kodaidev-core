import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import React, { useEffect } from 'react';

export default function ClientIndex({ jobRequests }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        description: '',
        budget: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('job_requests.store'), {
            onSuccess: () => reset(),
        });
    };

    useEffect(() => {
        const evtSource = new EventSource('/job-requests/stream');
        evtSource.onmessage = (event) => {
            if (event.data === 'update') {
                router.reload({ preserveScroll: true, preserveState: true });
            }
        };
        return () => evtSource.close();
    }, []);

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-bold uppercase tracking-widest text-true-black">
                    My Job Requests
                </h2>
            }
        >
            <Head title="My Job Requests" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Submission Form */}
                    <div className="lg:col-span-1">
                        <div className="border-[1px] border-black bg-paper shadow-harsh">
                            <div className="border-b-[1px] border-black bg-acid-green p-4">
                                <h3 className="font-black uppercase tracking-widest text-true-black">Submit Request</h3>
                            </div>
                            <form onSubmit={submit} className="p-4 space-y-4">
                                <div>
                                    <label className="mb-1 block font-mono text-sm font-bold uppercase tracking-widest text-true-black">Title</label>
                                    <input 
                                        type="text" 
                                        value={data.title}
                                        onChange={e => setData('title', e.target.value)}
                                        className="w-full border-[1px] border-black bg-white p-3 sm:p-2 font-mono text-sm focus:border-black focus:ring-0" 
                                        required
                                    />
                                    {errors.title && <div className="text-red-600 text-xs font-mono font-bold mt-1">{errors.title}</div>}
                                </div>
                                <div>
                                    <label className="mb-1 block font-mono text-sm font-bold uppercase tracking-widest text-true-black">Description</label>
                                    <textarea 
                                        rows="4"
                                        value={data.description}
                                        onChange={e => setData('description', e.target.value)}
                                        className="w-full border-[1px] border-black bg-white p-3 sm:p-2 font-mono text-sm focus:border-black focus:ring-0"
                                        required
                                    ></textarea>
                                    {errors.description && <div className="text-red-600 text-xs font-mono font-bold mt-1">{errors.description}</div>}
                                </div>
                                <div>
                                    <label className="mb-1 block font-mono text-sm font-bold uppercase tracking-widest text-true-black">Budget Limit (Rp)</label>
                                    <input 
                                        type="text"
                                        value={data.budget ? parseInt(data.budget).toLocaleString('id-ID') : ''}
                                        onChange={e => {
                                            const rawValue = e.target.value.replace(/\D/g, '');
                                            setData('budget', rawValue);
                                        }}
                                        className="w-full border-[1px] border-black bg-white p-3 sm:p-2 font-mono text-sm focus:border-black focus:ring-0" 
                                        placeholder="Optional"
                                    />
                                    {errors.budget && <div className="text-red-600 text-xs font-mono font-bold mt-1">{errors.budget}</div>}
                                </div>
                                <button 
                                    type="submit" 
                                    disabled={processing}
                                    className="w-full border-[1px] border-black bg-true-black py-4 sm:py-3 font-mono font-bold uppercase text-paper hover:bg-gray-800 transition-colors disabled:opacity-50"
                                >
                                    Send Request
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Request List */}
                    <div className="lg:col-span-2 space-y-4">
                        {jobRequests?.length === 0 ? (
                            <div className="border-[1px] border-black bg-paper p-6 text-center font-mono italic shadow-harsh">
                                You haven't submitted any job requests yet.
                            </div>
                        ) : (
                            jobRequests?.map(req => (
                                <div key={req.id} className="border-[1px] border-black bg-paper p-4 shadow-harsh flex flex-col sm:flex-row justify-between sm:items-center">
                                    <div>
                                        <h4 className="font-bold uppercase mb-1">{req.title}</h4>
                                        <p className="font-mono text-sm text-gray-700">{req.description}</p>
                                    </div>
                                    <div className="mt-4 sm:mt-0">
                                        <span className={`inline-block border-[1px] border-black px-3 py-1 font-mono text-xs font-bold uppercase ${
                                            req.status === 'pending' ? 'bg-safety-orange text-paper' : 
                                            req.status === 'accepted' ? 'bg-electric-blue text-paper' : 
                                            req.status === 'completed' ? 'bg-acid-green text-true-black' : 'bg-gray-300'
                                        }`}>
                                            {req.status}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

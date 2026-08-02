import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import ModalAlert from '@/Components/ModalAlert';

export default function WorkerIndex({ pendingRequests }) {
    const [modalData, setModalData] = useState({ isOpen: false, requestId: null });

    useEffect(() => {
        const evtSource = new EventSource('/job-requests/stream');
        evtSource.onmessage = (event) => {
            if (event.data === 'update') {
                router.reload({ preserveScroll: true, preserveState: true });
            }
        };
        return () => evtSource.close();
    }, []);

    const handleAcceptClick = (id) => {
        setModalData({ isOpen: true, requestId: id });
    };

    const confirmAccept = () => {
        if (modalData.requestId) {
            router.post(route('job_requests.accept', modalData.requestId), {}, {
                onSuccess: () => setModalData({ isOpen: false, requestId: null })
            });
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-bold uppercase tracking-widest text-true-black">
                    Available Job Requests
                </h2>
            }
        >
            <Head title="Job Requests" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="space-y-6">
                    {pendingRequests?.length === 0 ? (
                        <div className="border-[1px] border-black bg-paper p-6 text-center font-mono italic shadow-harsh">
                            No pending job requests at the moment.
                        </div>
                    ) : (
                        pendingRequests?.map(req => (
                            <div key={req.id} className="border-[1px] border-black bg-paper p-6 shadow-harsh">
                                <div className="flex flex-col sm:flex-row justify-between items-start">
                                    <div>
                                        <div className="font-mono text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">
                                            Client: {req.client_name}
                                        </div>
                                        <h3 className="text-2xl font-black uppercase text-true-black mb-2">{req.title}</h3>
                                        <p className="font-mono text-sm mb-4">{req.description}</p>
                                    </div>
                                    <button 
                                        onClick={() => handleAcceptClick(req.id)}
                                        className="w-full sm:w-auto mt-4 sm:mt-0 border-[1px] border-black bg-electric-blue px-6 py-4 sm:py-2 font-mono font-bold text-paper uppercase hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
                                    >
                                        Accept Job
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            <ModalAlert 
                show={modalData.isOpen}
                onClose={() => setModalData({ isOpen: false, requestId: null })}
                onConfirm={confirmAccept}
                title="Accept Job Request?"
                description="This will automatically create a new Project and an initial Planning Task assigned to you. Are you sure you want to proceed?"
                confirmText="Accept"
            />
        </AuthenticatedLayout>
    );
}

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import ModalAlert from '@/Components/ModalAlert';

export default function WorkerManagementIndex({ workers }) {
    const { props } = usePage();
    const flash = props.flash;

    const [dismissedError, setDismissedError] = useState(false);
    const [dismissedSuccess, setDismissedSuccess] = useState(false);

    // Dengar event 'finish' dari router Inertia, 
    // sehingga setiap kali aksi server selesai (sukses/gagal), alert selalu dikembalikan ke state awal.
    useEffect(() => {
        return router.on('finish', () => {
            setDismissedError(false);
            setDismissedSuccess(false);
        });
    }, []);

    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        email: '',
        password: '',
        hourly_rate: 0,
    });

    const [editingWorker, setEditingWorker] = useState(null);
    const [confirmDeleteFor, setConfirmDeleteFor] = useState(null);
    
    const editForm = useForm({
        hourly_rate: 0,
    });

    const formatIDR = (number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(number);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('workers.store'), {
            onSuccess: () => reset(),
        });
    };

    const openEditModal = (worker) => {
        setEditingWorker(worker);
        editForm.setData('hourly_rate', worker.hourly_rate);
    };

    const submitEdit = (e) => {
        e.preventDefault();
        editForm.put(route('workers.update', editingWorker.id), {
            onSuccess: () => setEditingWorker(null),
        });
    };

    const confirmDeleteWorker = (workerId) => {
        router.delete(route('workers.destroy', workerId), {
            onFinish: () => setConfirmDeleteFor(null)
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-bold uppercase tracking-widest text-true-black">
                    Worker Management
                </h2>
            }
        >
            <Head title="Worker Management" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {!dismissedSuccess && flash?.success && (
                    <div className="mb-6 flex justify-between items-center border-[2px] border-black bg-acid-green p-4 font-mono shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        <div className="font-bold uppercase text-true-black">✅ {flash.success}</div>
                        <button onClick={() => setDismissedSuccess(true)} className="text-xl font-black text-true-black hover:scale-125 transition-transform" aria-label="Close">✕</button>
                    </div>
                )}
                {!dismissedError && flash?.error && (
                    <div className="mb-6 flex justify-between items-center border-[2px] border-black bg-safety-orange p-4 font-mono shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        <div className="font-bold uppercase text-true-black">⚠️ {flash.error}</div>
                        <button onClick={() => setDismissedError(true)} className="text-xl font-black text-true-black hover:scale-125 transition-transform" aria-label="Close">✕</button>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    
                    {/* Add Worker Form */}
                    <div className="lg:col-span-1">
                        <div className="border-[1px] border-black bg-paper shadow-harsh">
                            <div className="border-b-[1px] border-black bg-true-black p-4">
                                <h3 className="font-black uppercase tracking-widest text-paper">Add New Worker</h3>
                            </div>
                            <form onSubmit={submit} className="p-4 space-y-4">
                                <div>
                                    <label className="mb-1 block font-mono text-sm font-bold uppercase tracking-widest text-true-black">Name</label>
                                    <input 
                                        type="text" 
                                        value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        className="w-full border-[1px] border-black bg-white p-2 font-mono text-sm focus:border-black focus:ring-0" 
                                        required
                                    />
                                    {errors.name && <div className="text-red-600 text-xs font-mono font-bold mt-1">{errors.name}</div>}
                                </div>
                                <div>
                                    <label className="mb-1 block font-mono text-sm font-bold uppercase tracking-widest text-true-black">Email</label>
                                    <input 
                                        type="email" 
                                        value={data.email}
                                        onChange={e => setData('email', e.target.value)}
                                        className="w-full border-[1px] border-black bg-white p-2 font-mono text-sm focus:border-black focus:ring-0" 
                                        required
                                    />
                                    {errors.email && <div className="text-red-600 text-xs font-mono font-bold mt-1">{errors.email}</div>}
                                </div>
                                <div>
                                    <label className="mb-1 block font-mono text-sm font-bold uppercase tracking-widest text-true-black">Password</label>
                                    <input 
                                        type="password" 
                                        value={data.password}
                                        onChange={e => setData('password', e.target.value)}
                                        className="w-full border-[1px] border-black bg-white p-2 font-mono text-sm focus:border-black focus:ring-0" 
                                        required
                                    />
                                    {errors.password && <div className="text-red-600 text-xs font-mono font-bold mt-1">{errors.password}</div>}
                                </div>
                                <div>
                                    <label className="mb-1 block font-mono text-sm font-bold uppercase tracking-widest text-true-black">Hourly Rate (Rp)</label>
                                    <input 
                                        type="number" 
                                        step="1"
                                        value={data.hourly_rate}
                                        onChange={e => setData('hourly_rate', e.target.value)}
                                        className="w-full border-[1px] border-black bg-white p-2 font-mono text-sm focus:border-black focus:ring-0" 
                                        required
                                    />
                                    {errors.hourly_rate && <div className="text-red-600 text-xs font-mono font-bold mt-1">{errors.hourly_rate}</div>}
                                </div>
                                <button 
                                    type="submit" 
                                    disabled={processing}
                                    className="w-full border-[1px] border-black bg-acid-green py-3 font-mono font-bold uppercase text-true-black shadow-harsh hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50"
                                >
                                    Register Worker
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Workers List */}
                    <div className="lg:col-span-3">
                        <div className="border-[1px] border-black bg-paper shadow-harsh overflow-x-auto">
                            <table className="w-full text-left font-mono text-sm whitespace-nowrap">
                                <thead className="border-b-[1px] border-black bg-gray-200">
                                    <tr>
                                        <th className="border-r-[1px] border-black px-4 py-3">NAME</th>
                                        <th className="border-r-[1px] border-black px-4 py-3">ACTIVE TASKS/PROJECTS</th>
                                        <th className="border-r-[1px] border-black px-4 py-3 text-right">RATE</th>
                                        <th className="px-4 py-3 text-center">ACTION</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {workers?.map(worker => (
                                        <tr key={worker.id} className="border-b-[1px] border-black hover:bg-gray-100">
                                            <td className="border-r-[1px] border-black px-4 py-3 font-bold">
                                                {worker.name} <br/>
                                                <span className="text-xs font-normal text-gray-500">{worker.email}</span>
                                            </td>
                                            <td className="border-r-[1px] border-black px-4 py-3 text-xs">
                                                {worker.tasks && worker.tasks.length > 0 ? (
                                                    <ul className="list-disc pl-4 space-y-1">
                                                        {worker.tasks.map(task => (
                                                            <li key={task.id}>
                                                                <span className="font-bold">{task.project?.name || 'Unknown'}</span>: {task.title}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                ) : (
                                                    <span className="italic text-gray-400">Idle / No active tasks</span>
                                                )}
                                            </td>
                                            <td className="border-r-[1px] border-black px-4 py-3 text-right font-bold text-acid-green bg-true-black">
                                                {formatIDR(worker.hourly_rate)}/hr
                                            </td>
                                            <td className="px-4 py-3 text-center space-x-2">
                                                <button 
                                                    onClick={() => openEditModal(worker)}
                                                    className="border-[1px] border-black bg-electric-blue px-2 py-1 text-xs font-bold text-paper hover:bg-blue-600"
                                                >
                                                    EDIT RATE
                                                </button>
                                                <button 
                                                    onClick={() => setConfirmDeleteFor(worker)}
                                                    className="border-[1px] border-black bg-safety-orange px-2 py-1 text-xs font-bold text-true-black hover:bg-red-500 hover:text-paper"
                                                >
                                                    DELETE
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {(!workers || workers.length === 0) && (
                                        <tr>
                                            <td colSpan="4" className="px-4 py-3 text-center italic">No workers found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom Delete Confirmation Modal */}
            {confirmDeleteFor && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 p-4">
                    <div className="w-full max-w-md border-[4px] border-black bg-paper shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 text-center animate-[bounceIn_0.3s_ease-out]">
                        <div className="mb-4 text-4xl">⚠️</div>
                        <h3 className="mb-2 font-mono text-xl font-black uppercase text-true-black">Delete Worker?</h3>
                        <p className="font-mono text-sm text-gray-700 mb-6 border-b-[2px] border-black pb-4 border-dashed">
                            Are you sure you want to delete <span className="font-bold">{confirmDeleteFor.name}</span>?
                            <br/><br/>
                            <span className="text-xs text-red-600 font-bold bg-gray-100 p-2 block border-[1px] border-black">
                                NOTE: PostgreSQL constraints will abort this action if the worker currently has active unfinished tasks.
                            </span>
                        </p>
                        <div className="flex gap-4">
                            <button 
                                onClick={() => setConfirmDeleteFor(null)}
                                className="flex-1 border-[2px] border-black bg-gray-200 py-3 font-mono font-bold uppercase text-true-black hover:bg-gray-300 hover:-translate-y-0.5 transition-transform"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={() => confirmDeleteWorker(confirmDeleteFor.id)}
                                className="flex-1 border-[2px] border-black bg-safety-orange py-3 font-mono font-bold uppercase text-true-black hover:bg-red-500 hover:text-paper shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-transform"
                            >
                                DELETE
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Rate Modal */}
            {editingWorker && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 p-4">
                    <div className="w-full max-w-sm border-[4px] border-black bg-paper shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                        <div className="border-b-[2px] border-black bg-true-black p-4">
                            <h3 className="font-black uppercase tracking-widest text-paper">Edit Worker Rate</h3>
                        </div>
                        <form onSubmit={submitEdit} className="p-4 space-y-4">
                            <div>
                                <label className="mb-1 block font-mono text-sm font-bold uppercase tracking-widest text-true-black">
                                    New Hourly Rate (Rp) for {editingWorker.name}
                                </label>
                                <input 
                                    type="number" 
                                    step="1"
                                    value={editForm.data.hourly_rate}
                                    onChange={e => editForm.setData('hourly_rate', e.target.value)}
                                    className="w-full border-[2px] border-black bg-white p-2 font-mono text-sm focus:border-black focus:ring-0" 
                                    required
                                />
                                {editForm.errors.hourly_rate && <div className="text-red-600 text-xs font-mono font-bold mt-1">{editForm.errors.hourly_rate}</div>}
                            </div>
                            <div className="flex gap-2 pt-2">
                                <button 
                                    type="button"
                                    onClick={() => setEditingWorker(null)}
                                    className="flex-1 border-[2px] border-black bg-gray-200 py-2 font-mono font-bold uppercase text-true-black hover:bg-gray-300 hover:-translate-y-0.5 transition-transform"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit" 
                                    disabled={editForm.processing}
                                    className="flex-1 border-[2px] border-black bg-acid-green py-2 font-mono font-bold uppercase text-true-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-transform disabled:opacity-50"
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}

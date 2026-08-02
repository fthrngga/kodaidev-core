import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage, router } from '@inertiajs/react';
import { useState, useEffect, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';

export default function ProjectBoard({ projects }) {
    const user = usePage().props.auth.user;
    const [addingTaskFor, setAddingTaskFor] = useState(null);
    const [addingCommentFor, setAddingCommentFor] = useState(null);
    const [completingTask, setCompletingTask] = useState(null); // stores the task object
    
    const taskForm = useForm({ title: '', estimated_hours: 0 });
    const commentForm = useForm({ message: '' });
    const statusForm = useForm({ status: '', hours_spent: 0 });

    // Server-Sent Events (SSE) Listener for Real-Time PostgreSQL Updates (Smart Auto-Reconnect)
    useEffect(() => {
        if (!projects || projects.length === 0) return;
        
        const eventSources = [];
        
        projects.forEach(project => {
            const eventSource = new EventSource(`/projects/${project.id}/stream`);
            eventSource.onmessage = (event) => {
                if (event.data === 'update') {
                    router.reload({ only: ['projects'], preserveScroll: true, preserveState: true });
                }
            };
            eventSources.push(eventSource);
        });

        return () => {
            eventSources.forEach(es => es.close());
        };
    }, [projects?.map(p => p.id).join(',')]);

    // Auto-scroll chat containers to bottom when new messages arrive
    useEffect(() => {
        if (!projects) return;
        projects.forEach(project => {
            const el = document.getElementById(`chat-container-${project.id}`);
            if (el) {
                el.scrollTop = el.scrollHeight;
            }
        });
    }, [projects]);

    const openTaskForm = (projectId) => {
        setAddingTaskFor(projectId);
        taskForm.reset();
    };

    const submitTask = (e, projectId) => {
        e.preventDefault();
        taskForm.post(route('projects.store_task', projectId), {
            onSuccess: () => {
                setAddingTaskFor(null);
                taskForm.reset();
            }
        });
    };

    const submitComment = (e, projectId) => {
        e.preventDefault();
        commentForm.post(route('projects.store_comment', projectId), {
            onSuccess: () => {
                setAddingCommentFor(null);
                commentForm.reset();
            }
        });
    };

    const handleTaskClick = (task) => {
        if (user.role !== 'worker' || task.status === 'done') return;

        if (task.status === 'todo') {
            // Immediate toggle to in_progress
            router.patch(route('tasks.update_status', task.id), { status: 'in_progress' }, { preserveScroll: true });
        } else if (task.status === 'in_progress') {
            // Open modal to mark as done and log hours
            setCompletingTask(task);
            statusForm.setData({ status: 'done', hours_spent: task.estimated_hours });
        }
    };

    const submitCompleteTask = (e) => {
        e.preventDefault();
        statusForm.patch(route('tasks.update_status', completingTask.id), {
            preserveScroll: true,
            onSuccess: () => {
                setCompletingTask(null);
                statusForm.reset();
            }
        });
    };

    const submitEstimation = (projectId) => {
        router.patch(route('projects.submit_estimation', projectId), {}, { preserveScroll: true });
    };

    const approveEstimation = (projectId) => {
        router.patch(route('projects.approve_estimation', projectId), {}, { preserveScroll: true });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-bold uppercase tracking-widest text-true-black">
                    {user.role === 'client' ? 'My Active Orders' : 'Project & Task Board'}
                </h2>
            }
        >
            <Head title={user.role === 'client' ? 'My Orders' : 'Project Board'} />

            {/* Complete Task Modal */}
            <Transition show={!!completingTask} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={() => setCompletingTask(null)}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/50" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="w-full max-w-md transform overflow-hidden border-[4px] border-black bg-acid-green p-6 text-left align-middle shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
                                    <Dialog.Title as="h3" className="text-2xl font-black uppercase tracking-widest text-true-black border-b-[2px] border-black pb-2 mb-4">
                                        Mark Task as Done
                                    </Dialog.Title>
                                    
                                    <form onSubmit={submitCompleteTask}>
                                        <div className="mb-4">
                                            <p className="font-mono text-sm font-bold text-true-black mb-2">
                                                Task: {completingTask?.title}
                                            </p>
                                            <label className="block font-mono text-xs uppercase font-bold text-true-black mb-1">
                                                Waktu yang Dihabiskan:
                                            </label>
                                            <div className="flex items-center gap-2 mb-2">
                                                <div className="relative">
                                                    <input 
                                                        type="number"
                                                        min="0"
                                                        value={Math.floor(statusForm.data.hours_spent || 0)}
                                                        onChange={(e) => {
                                                            const h = e.target.value === '' ? 0 : parseInt(e.target.value);
                                                            const m = Math.round(((statusForm.data.hours_spent || 0) - Math.floor(statusForm.data.hours_spent || 0)) * 60);
                                                            statusForm.setData('hours_spent', h + (m / 60));
                                                        }}
                                                        className="w-24 border-[2px] border-black bg-paper p-3 font-mono font-bold focus:ring-0 focus:border-black text-center pr-6"
                                                    />
                                                    <span className="absolute right-2 top-3 font-mono font-bold text-gray-500">h</span>
                                                </div>
                                                <span className="font-black text-xl">:</span>
                                                <div className="relative">
                                                    <select
                                                        value={Math.round(((statusForm.data.hours_spent || 0) - Math.floor(statusForm.data.hours_spent || 0)) * 60)}
                                                        onChange={(e) => {
                                                            const h = Math.floor(statusForm.data.hours_spent || 0);
                                                            const m = parseInt(e.target.value);
                                                            statusForm.setData('hours_spent', h + (m / 60));
                                                        }}
                                                        className="w-24 border-[2px] border-black bg-paper p-3 font-mono font-bold focus:ring-0 focus:border-black text-center appearance-none pl-4"
                                                    >
                                                        <option value="0">00</option>
                                                        <option value="15">15</option>
                                                        <option value="30">30</option>
                                                        <option value="45">45</option>
                                                    </select>
                                                    <span className="absolute right-2 top-3 font-mono font-bold text-gray-500">m</span>
                                                </div>
                                            </div>
                                            {statusForm.errors.hours_spent && <div className="mt-1 text-red-600 font-mono text-xs font-bold">{statusForm.errors.hours_spent}</div>}
                                            <p className="mt-2 text-xs font-mono text-true-black/70">
                                                This will automatically log your timesheet and complete the task.
                                            </p>
                                        </div>

                                        <div className="flex gap-4 mt-6">
                                            <button 
                                                type="button" 
                                                onClick={() => setCompletingTask(null)}
                                                className="flex-1 border-[2px] border-black bg-paper px-4 py-2 font-mono font-bold uppercase hover:bg-gray-200"
                                            >
                                                Cancel
                                            </button>
                                            <button 
                                                type="submit" 
                                                disabled={statusForm.processing}
                                                className="flex-1 border-[2px] border-black bg-true-black px-4 py-2 font-mono font-bold uppercase text-paper hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50"
                                            >
                                                COMPLETE
                                            </button>
                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <div className="mx-auto max-w-[95%] px-4 sm:px-6 lg:px-8 pb-12">
                <div className="space-y-12">
                    
                    {projects?.map(project => (
                        <div key={project.id} className="relative bg-paper border-[2px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col lg:flex-row">
                            
                            {/* Left Column (Ticket Info) - 1/3 */}
                            <div className="lg:w-1/3 border-b-[2px] lg:border-b-0 lg:border-r-[2px] border-black border-dashed flex flex-col justify-between">
                                <div className="p-6">
                                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
                                        Order #{String(project.id).padStart(5, '0')}
                                    </div>
                                    <h3 className="text-3xl font-black uppercase text-true-black leading-none mb-6">
                                        {project.name}
                                    </h3>
                                    
                                    <div className="space-y-4 font-mono text-sm">
                                        <div className="flex justify-between border-b-[1px] border-black pb-1">
                                            <span className="font-bold uppercase tracking-widest">Client</span>
                                            <span>{project.client?.name || 'N/A'}</span>
                                        </div>
                                        <div className="flex justify-between border-b-[1px] border-black pb-1">
                                            <span className="font-bold uppercase tracking-widest">Deadline</span>
                                            <span>{new Date(project.deadline_date).toLocaleDateString()}</span>
                                        </div>
                                        {project.budget && (
                                            <div className="flex justify-between border-b-[1px] border-black pb-1">
                                                <span className="font-bold uppercase tracking-widest text-xs">Budget Limit</span>
                                                <span className="text-xs">Rp {Math.ceil(project.budget).toLocaleString('id-ID')}</span>
                                            </div>
                                        )}
                                        <div className="flex justify-between border-b-[1px] border-black pb-1 text-electric-blue bg-true-black px-2 mt-2">
                                            <span className="font-bold uppercase tracking-widest">Estimated</span>
                                            <span>Rp {project.estimated_cost ? Math.ceil(project.estimated_cost).toLocaleString('id-ID') : '0'}</span>
                                        </div>
                                        <div className="flex justify-between border-b-[1px] border-black pb-1 text-acid-green bg-true-black px-2 mt-1">
                                            <span className="font-bold uppercase tracking-widest">Actual Cost</span>
                                            <span>Rp {project.actual_cost ? Math.ceil(project.actual_cost).toLocaleString('id-ID') : '0'}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6 bg-gray-100 border-t-[2px] border-black">
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="font-mono font-bold uppercase tracking-widest text-xs">Progress</span>
                                        <span className="font-mono font-black text-2xl">{project.progress_percentage}%</span>
                                    </div>
                                    <div className="w-full bg-paper border-[2px] border-black h-6 p-0.5">
                                        <div 
                                            className="h-full bg-true-black transition-all duration-500 ease-out" 
                                            style={{ width: `${project.progress_percentage}%` }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Middle Column (Tasks) - 1/3 */}
                            <div className="lg:w-1/3 border-b-[2px] lg:border-b-0 lg:border-r-[2px] border-black border-dashed flex flex-col">
                                <div className="flex-1 p-6">
                                    {/* Project Phase Banners and Buttons */}
                                    {project.status === 'estimating' && user.role === 'worker' && (
                                        <div className="mb-4 bg-yellow-300 border-[2px] border-black p-3">
                                            <p className="font-mono text-xs font-bold uppercase mb-2">Estimation Phase</p>
                                            <p className="font-mono text-xs mb-3">Add tasks below. When finished, submit estimation to client.</p>
                                            <button 
                                                onClick={() => submitEstimation(project.id)}
                                                className="w-full border-[2px] border-black bg-true-black text-white py-3 sm:py-2 font-mono font-bold uppercase hover:bg-gray-800 transition-colors"
                                            >
                                                Submit Estimation to Client
                                            </button>
                                        </div>
                                    )}
                                    {project.status === 'estimating' && user.role === 'client' && (
                                        <div className="mb-4 bg-yellow-100 border-[2px] border-black p-3 text-center">
                                            <p className="font-mono text-xs italic">Worker is currently estimating the cost.</p>
                                        </div>
                                    )}

                                    {project.status === 'waiting_approval' && user.role === 'client' && (
                                        <div className="mb-4 bg-electric-blue text-white border-[2px] border-black p-3">
                                            <p className="font-mono text-xs font-bold uppercase mb-2">Approval Required</p>
                                            <p className="font-mono text-xs mb-3">Review the task breakdown and estimated cost.</p>
                                            <button 
                                                onClick={() => approveEstimation(project.id)}
                                                className="w-full border-[2px] border-black bg-acid-green text-true-black py-3 sm:py-2 font-mono font-bold uppercase hover:bg-yellow-400 transition-colors"
                                            >
                                                Approve & Deal (Rp {Math.ceil(project.estimated_cost).toLocaleString('id-ID')})
                                            </button>
                                        </div>
                                    )}
                                    {project.status === 'waiting_approval' && user.role === 'worker' && (
                                        <div className="mb-4 bg-gray-100 border-[2px] border-black p-3 text-center">
                                            <p className="font-mono text-xs italic">Waiting for client approval.</p>
                                        </div>
                                    )}

                                    <h4 className="font-mono font-bold uppercase tracking-widest text-true-black mb-4 border-b-[2px] border-black pb-2 flex justify-between">
                                        <span>Task Breakdown</span>
                                        {user.role === 'worker' && project.status === 'active' && <span className="text-[10px] text-gray-500">CLICK TO PROGRESS</span>}
                                    </h4>
                                    <div className="space-y-2 overflow-y-auto brutalist-scrollbar max-h-[250px] pr-2">
                                        {project.tasks?.map(task => (
                                            <div 
                                                key={task.id} 
                                                onClick={() => project.status === 'active' && handleTaskClick(task)}
                                                className={`flex items-center justify-between font-mono text-sm border-[1px] border-black p-2 transition-colors ${
                                                    user.role === 'worker' && task.status !== 'done' && project.status === 'active' ? 'cursor-pointer hover:bg-black hover:text-white' : 'bg-gray-50'
                                                }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`shrink-0 w-3 h-3 border-[1px] border-black ${
                                                        task.status === 'todo' ? 'bg-safety-orange' : 
                                                        task.status === 'in_progress' ? 'bg-electric-blue' : 'bg-acid-green'
                                                    }`} />
                                                    <span className={`truncate max-w-[150px] sm:max-w-[200px] lg:max-w-[120px] xl:max-w-[180px] ${task.status === 'done' ? 'line-through text-gray-500' : 'font-bold'}`}>{task.title}</span>
                                                </div>
                                                <div className={`text-[10px] text-right whitespace-nowrap ${user.role === 'worker' && task.status !== 'done' ? 'group-hover:text-white' : 'text-gray-600'}`}>
                                                    {task.status === 'todo' && 'TODO'}
                                                    {task.status === 'in_progress' && 'IN PROG'}
                                                    {task.status === 'done' && 'DONE'}
                                                </div>
                                            </div>
                                        ))}
                                        {(!project.tasks || project.tasks.length === 0) && (
                                            <div className="italic font-mono text-sm text-gray-500 py-2">No tasks broken down yet.</div>
                                        )}
                                    </div>

                                    {/* Add Task Form for Worker */}
                                    {user.role === 'worker' && (project.status === 'estimating' || (project.status === 'active' && project.progress_percentage < 100)) && (
                                        <div className="mt-4">
                                            {addingTaskFor === project.id ? (
                                                <form onSubmit={(e) => submitTask(e, project.id)} className="flex flex-col gap-2 items-end border-[2px] border-black bg-gray-50 p-3">
                                                    <input 
                                                        type="text"
                                                        value={taskForm.data.title}
                                                        onChange={(e) => taskForm.setData('title', e.target.value)}
                                                        className="w-full border-[1px] border-black bg-white p-2 font-mono text-xs focus:border-black focus:ring-0" 
                                                        required 
                                                        placeholder="Task Name"
                                                    />
                                                    <div className="flex flex-col sm:flex-row w-full gap-2">
                                                        <div className="flex gap-1 w-full sm:w-2/5">
                                                            <div className="relative w-1/2">
                                                                <input 
                                                                    type="number"
                                                                    min="0"
                                                                    value={Math.floor(taskForm.data.estimated_hours || 0)}
                                                                    onChange={(e) => {
                                                                        const h = e.target.value === '' ? 0 : parseInt(e.target.value);
                                                                        const m = Math.round(((taskForm.data.estimated_hours || 0) - Math.floor(taskForm.data.estimated_hours || 0)) * 60);
                                                                        taskForm.setData('estimated_hours', h + (m / 60));
                                                                    }}
                                                                    className="w-full border-[1px] border-black bg-white p-3 sm:p-2 font-mono text-xs focus:border-black focus:ring-0 text-center pr-4" 
                                                                />
                                                                <span className="absolute right-1 top-2.5 sm:top-2 text-[10px] font-bold text-gray-500">h</span>
                                                            </div>
                                                            <div className="relative w-1/2">
                                                                <select
                                                                    value={Math.round(((taskForm.data.estimated_hours || 0) - Math.floor(taskForm.data.estimated_hours || 0)) * 60)}
                                                                    onChange={(e) => {
                                                                        const h = Math.floor(taskForm.data.estimated_hours || 0);
                                                                        const m = parseInt(e.target.value);
                                                                        taskForm.setData('estimated_hours', h + (m / 60));
                                                                    }}
                                                                    className="w-full border-[1px] border-black bg-white p-3 sm:p-2 font-mono text-xs focus:border-black focus:ring-0 appearance-none text-center"
                                                                >
                                                                    <option value="0">00</option>
                                                                    <option value="15">15</option>
                                                                    <option value="30">30</option>
                                                                    <option value="45">45</option>
                                                                </select>
                                                                <span className="absolute right-1 top-2.5 sm:top-2 text-[10px] font-bold text-gray-500">m</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex w-full sm:w-3/5 gap-2">
                                                            <button type="button" onClick={() => setAddingTaskFor(null)} className="flex-1 border-[1px] border-black bg-white px-2 py-3 sm:py-2 font-mono font-bold text-[10px] uppercase hover:bg-gray-200">Cancel</button>
                                                            <button type="submit" disabled={taskForm.processing || taskForm.data.estimated_hours <= 0} className="flex-1 border-[1px] border-black bg-true-black px-2 py-3 sm:py-2 font-mono font-bold text-[10px] uppercase text-paper hover:bg-gray-800 disabled:opacity-50">Add</button>
                                                        </div>
                                                    </div>
                                                </form>
                                            ) : (
                                                <button 
                                                    onClick={() => openTaskForm(project.id)}
                                                    className="border-[2px] border-black border-dashed bg-transparent px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-true-black hover:bg-black hover:text-white transition-colors w-full text-center"
                                                >
                                                    + Break Down Job (Add Task)
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Right Column (Discussion) - 1/3 */}
                            <div className="lg:w-1/3 bg-gray-50 p-6 flex flex-col">
                                <h4 className="font-mono font-bold uppercase tracking-widest text-true-black mb-4 text-xs">
                                    Communication Logs
                                    <span className="ml-2 inline-block w-2 h-2 rounded-full bg-acid-green animate-pulse" title="Live Database Connection Active"></span>
                                </h4>
                                <div id={`chat-container-${project.id}`} className="overflow-y-auto brutalist-scrollbar mb-4 space-y-3 font-mono text-sm border-[2px] border-black p-4 bg-white h-[250px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] scroll-smooth">
                                    {project.comments?.map(comment => (
                                        <div key={comment.id} className={`flex flex-col ${comment.user_id === user.id ? 'items-end' : 'items-start'}`}>
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-0.5">{comment.user?.name}</span>
                                            <div className={`border-[2px] border-black px-3 py-1.5 ${comment.user_id === user.id ? 'bg-acid-green shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-paper shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'}`}>
                                                {comment.message}
                                            </div>
                                        </div>
                                    ))}
                                    {(!project.comments || project.comments.length === 0) && (
                                        <div className="text-center italic text-gray-400 py-4">No comments yet.</div>
                                    )}
                                </div>
                                
                                <form onSubmit={(e) => submitComment(e, project.id)} className="flex gap-2 mt-auto pt-2">
                                    <input 
                                        type="text"
                                        value={addingCommentFor === project.id ? commentForm.data.message : ''}
                                        onChange={(e) => {
                                            if(addingCommentFor !== project.id) setAddingCommentFor(project.id);
                                            commentForm.setData('message', e.target.value)
                                        }}
                                        className="flex-1 border-[2px] border-black bg-white p-3 sm:p-2 font-mono text-sm focus:border-black focus:ring-0" 
                                        placeholder="Write a message..."
                                        required
                                    />
                                    <button 
                                        type="submit" 
                                        disabled={commentForm.processing || addingCommentFor !== project.id}
                                        className="border-[2px] border-black bg-true-black px-4 sm:px-6 py-3 sm:py-2 font-mono font-bold uppercase text-paper hover:bg-gray-800 disabled:opacity-50"
                                    >
                                        Send
                                    </button>
                                </form>
                            </div>

                        </div>
                    ))}
                    
                    {projects?.length === 0 && (
                        <div className="border-[2px] border-black bg-paper p-12 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                            <p className="font-mono font-bold uppercase tracking-widest text-gray-500">No active projects found.</p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';

export default function ModalAlert({ show = false, onClose, onConfirm, title, description, confirmText = 'Confirm' }) {
    return (
        <Transition show={show} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={onClose}>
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
                            <Dialog.Panel className="w-full max-w-md transform overflow-hidden border-[2px] border-black bg-paper p-6 text-left align-middle shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
                                <Dialog.Title
                                    as="h3"
                                    className="text-2xl font-black uppercase tracking-widest text-true-black"
                                >
                                    {title}
                                </Dialog.Title>
                                <div className="mt-4">
                                    <p className="font-mono text-sm text-true-black">
                                        {description}
                                    </p>
                                </div>

                                <div className="mt-8 flex justify-end space-x-4">
                                    <button
                                        type="button"
                                        className="border-[1px] border-black bg-gray-200 px-4 py-2 font-mono font-bold uppercase hover:bg-gray-300 transition-colors"
                                        onClick={onClose}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="button"
                                        className="border-[1px] border-black bg-true-black px-4 py-2 font-mono font-bold uppercase text-paper hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] transition-all"
                                        onClick={onConfirm}
                                    >
                                        {confirmText}
                                    </button>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}

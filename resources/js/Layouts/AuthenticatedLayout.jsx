import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;

    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    return (
        <div className="min-h-screen bg-paper text-true-black selection:bg-acid-green selection:text-true-black">
            <nav className="border-b-[2px] border-black bg-paper">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex">
                            <div className="flex shrink-0 items-center border-r-[2px] border-black pr-6">
                                <Link href="/">
                                    <ApplicationLogo className="block h-6 w-auto fill-current text-true-black" />
                                </Link>
                            </div>

                            <div className="hidden space-x-6 sm:-my-px sm:ms-6 sm:flex">
                                <NavLink
                                    href={route('dashboard')}
                                    active={route().current('dashboard')}
                                >
                                    Dashboard
                                </NavLink>
                                
                                {user.role === 'super_admin' && (
                                    <NavLink
                                        href={route('workers.index')}
                                        active={route().current('workers.*')}
                                    >
                                        Workers
                                    </NavLink>
                                )}

                                {(user.role === 'client' || user.role === 'worker') && (
                                    <NavLink
                                        href={route('projects.index')}
                                        active={route().current('projects.*')}
                                    >
                                        Projects
                                    </NavLink>
                                )}

                                {(user.role === 'client' || user.role === 'worker') && (
                                    <NavLink
                                        href={route('job_requests.index')}
                                        active={route().current('job_requests.*')}
                                    >
                                        Job Requests
                                    </NavLink>
                                )}

                                {user.role === 'super_admin' && (
                                    <NavLink
                                        href={route('profiling.index')}
                                        active={route().current('profiling.*')}
                                    >
                                        Profiling
                                    </NavLink>
                                )}
                            </div>
                        </div>

                        <div className="hidden sm:ms-6 sm:flex sm:items-center border-l-[2px] border-black pl-6">
                            <div className="relative">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <span className="inline-flex">
                                            <button
                                                type="button"
                                                className="inline-flex items-center bg-true-black px-4 py-2 text-sm font-black uppercase tracking-widest text-paper transition-all hover:bg-black/80 focus:outline-none"
                                            >
                                                [{user.name}]
                                                <svg
                                                    className="-me-0.5 ms-2 h-4 w-4"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                        </span>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content>
                                        <Dropdown.Link
                                            href={route('profile.edit')}
                                        >
                                            Profile
                                        </Dropdown.Link>
                                        <Dropdown.Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                        >
                                            Log Out
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                        {/* Hamburger */}
                        <div className="-me-2 flex items-center sm:hidden">
                            <button
                                onClick={() =>
                                    setShowingNavigationDropdown(
                                        (previousState) => !previousState,
                                    )
                                }
                                className="inline-flex items-center justify-center p-2 text-true-black transition duration-150 ease-in-out hover:bg-black hover:text-white focus:outline-none"
                            >
                                <svg
                                    className="h-6 w-6"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        className={
                                            !showingNavigationDropdown
                                                ? 'inline-flex'
                                                : 'hidden'
                                        }
                                        strokeLinecap="square"
                                        strokeLinejoin="miter"
                                        strokeWidth="3"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={
                                            showingNavigationDropdown
                                                ? 'inline-flex'
                                                : 'hidden'
                                        }
                                        strokeLinecap="square"
                                        strokeLinejoin="miter"
                                        strokeWidth="3"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div
                        className={
                            (showingNavigationDropdown ? 'block' : 'hidden') +
                            ' sm:hidden border-t-[2px] border-black bg-paper pb-4'
                        }
                    >
                        <div className="space-y-0">
                            <ResponsiveNavLink
                                href={route('dashboard')}
                                active={route().current('dashboard')}
                            >
                                Dashboard
                            </ResponsiveNavLink>
                            {user.role === 'super_admin' && (
                                <ResponsiveNavLink
                                    href={route('workers.index')}
                                    active={route().current('workers.*')}
                                >
                                    Workers
                                </ResponsiveNavLink>
                            )}
                            {(user.role === 'client' || user.role === 'worker') && (
                                <ResponsiveNavLink
                                    href={route('projects.index')}
                                    active={route().current('projects.*')}
                                >
                                    Projects
                                </ResponsiveNavLink>
                            )}
                            {(user.role === 'client' || user.role === 'worker') && (
                                <ResponsiveNavLink
                                    href={route('job_requests.index')}
                                    active={route().current('job_requests.*')}
                                >
                                    Job Requests
                                </ResponsiveNavLink>
                            )}
                            {user.role === 'super_admin' && (
                                <ResponsiveNavLink
                                    href={route('profiling.index')}
                                    active={route().current('profiling.*')}
                                >
                                    Profiling
                                </ResponsiveNavLink>
                            )}
                        </div>

                        <div className="border-t-[2px] border-black pb-1 pt-4">
                            <div className="px-4">
                                <div className="font-black uppercase tracking-widest text-true-black">
                                    {user.name}
                                </div>
                                <div className="font-mono text-xs font-bold text-gray-500">
                                    {user.email}
                                </div>
                            </div>

                            <div className="mt-3 space-y-0">
                                <ResponsiveNavLink href={route('profile.edit')}>
                                    Profile
                                </ResponsiveNavLink>
                                <ResponsiveNavLink
                                    method="post"
                                    href={route('logout')}
                                    as="button"
                                >
                                    Log Out
                                </ResponsiveNavLink>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {header && (
                <header className="border-b-[2px] border-black bg-acid-green">
                    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main className="py-8 bg-[#EAEAEA] min-h-screen border-t-[2px] border-black bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:40px_40px]">{children}</main>
        </div>
    );
}

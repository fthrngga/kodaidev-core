import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    return (
        <>
            <Head title="Welcome" />
            <div className="min-h-screen bg-paper text-true-black selection:bg-acid-green selection:text-true-black flex flex-col">
                
                {/* Header/Nav */}
                <header className="border-b-[1px] border-black bg-paper p-6">
                    <div className="mx-auto flex max-w-7xl items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="h-10 w-10 border-[1px] border-black bg-true-black"></div>
                            <h1 className="text-2xl font-black uppercase tracking-widest text-true-black">
                                Kodai.dev Core
                            </h1>
                        </div>
                        <nav className="font-mono text-sm font-bold uppercase tracking-widest">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="border-[1px] border-black bg-acid-green px-4 py-2 text-true-black shadow-harsh transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                >
                                    Enter Dashboard
                                </Link>
                            ) : (
                                <div className="space-x-4">
                                    <Link
                                        href={route('login')}
                                        className="border-[1px] border-black px-4 py-2 transition-all hover:bg-true-black hover:text-paper"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="border-[1px] border-black bg-acid-green px-4 py-2 text-true-black shadow-harsh transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                    >
                                        Register
                                    </Link>
                                </div>
                            )}
                        </nav>
                    </div>
                </header>

                {/* Hero Section */}
                <main className="mx-auto max-w-7xl flex-grow p-6 flex flex-col justify-center w-full lg:p-12">
                    <div className="border-[1px] border-black bg-electric-blue p-8 shadow-harsh lg:p-16 text-center lg:text-left">
                        <h2 className="mb-6 text-5xl font-black uppercase text-paper lg:text-7xl leading-none">
                            Agency & Project<br/>Management System
                        </h2>
                        <p className="max-w-3xl font-mono text-lg text-paper/90 mb-10">
                            Strict. Utilitarian. High Performance. A custom-built developer tool designed for internal digital agency management with advanced PostgreSQL architectures.
                        </p>
                        
                        {!auth.user && (
                            <Link
                                href={route('register')}
                                className="inline-block border-[1px] border-black bg-acid-green px-8 py-4 font-mono text-xl font-black uppercase tracking-widest text-true-black shadow-harsh transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            >
                                Get Started
                            </Link>
                        )}
                    </div>
                </main>

                <footer className="border-t-[1px] border-black bg-true-black py-8 text-center font-mono text-xs text-paper">
                    KODAI.DEV CORE V1.0 • LARAVEL {laravelVersion} • PHP {phpVersion} • STRICT POSTGRESQL ARCHITECTURE
                </footer>

            </div>
        </>
    );
}


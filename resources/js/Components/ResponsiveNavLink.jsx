import { Link } from '@inertiajs/react';

export default function ResponsiveNavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={`flex w-full items-start py-3 px-4 font-mono text-sm font-bold uppercase tracking-widest transition-colors ${
                active
                    ? 'bg-true-black text-paper'
                    : 'bg-paper text-true-black hover:bg-black hover:text-white'
            } ${className}`}
        >
            {children}
        </Link>
    );
}

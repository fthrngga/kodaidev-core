export default function InputLabel({
    value,
    className = '',
    children,
    ...props
}) {
    return (
        <label
            {...props}
            className={
                `block font-mono text-sm font-bold uppercase tracking-widest text-true-black ` +
                className
            }
        >
            {value ? value : children}
        </label>
    );
}

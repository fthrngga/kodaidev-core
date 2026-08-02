export default function ApplicationLogo(props) {
    return (
        <div {...props} className={`font-mono font-black uppercase tracking-widest ${props.className || ''}`}>
            [KODAI.DEV_CORE]
        </div>
    );
}

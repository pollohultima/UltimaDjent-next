export default function Loading() {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            background: 'var(--black)',
        }}>
            <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.7rem',
                letterSpacing: '0.3em',
                color: 'var(--grey)',
                textTransform: 'uppercase',
                animation: 'pulse 1.5s ease-in-out infinite',
            }}>
                Loading&hellip;
            </div>
        </div>
    );
}

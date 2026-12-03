import React from 'react';

const GlobalBackground = () => {
    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
            style={{ backgroundColor: 'var(--bg-main)' }}
        >
            {/* Subtle top accent atmospheric wash */}
            <div
                className="absolute inset-x-0 top-0 h-[520px]"
                style={{
                    background:
                        'radial-gradient(ellipse 75% 60% at 50% -15%, rgba(var(--accent-rgb), 0.11), transparent 75%)',
                }}
            />

            {/* Architectural hairline grid with soft edge fade */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgba(var(--text-main-rgb), 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(var(--text-main-rgb), 0.045) 1px, transparent 1px)',
                    backgroundSize: '64px 64px',
                    maskImage:
                        'radial-gradient(ellipse 90% 85% at 50% 35%, black 30%, transparent 100%)',
                    WebkitMaskImage:
                        'radial-gradient(ellipse 90% 85% at 50% 35%, black 30%, transparent 100%)',
                }}
            />

            {/* Fine dot matrix overlay */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage:
                        'radial-gradient(rgba(var(--text-main-rgb), 0.14) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                    opacity: 0.45,
                    maskImage:
                        'radial-gradient(ellipse 80% 70% at 50% 25%, black 20%, transparent 90%)',
                    WebkitMaskImage:
                        'radial-gradient(ellipse 80% 70% at 50% 25%, black 20%, transparent 90%)',
                }}
            />
        </div>
    );
};

export default GlobalBackground;

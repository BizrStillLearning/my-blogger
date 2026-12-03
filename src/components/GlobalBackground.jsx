import React from 'react';

const GlobalBackground = () => {
    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none z-0"
            style={{ backgroundColor: 'var(--bg-main)' }}
        />
    );
};

export default GlobalBackground;

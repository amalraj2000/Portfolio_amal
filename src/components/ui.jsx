import React from 'react';

// Splits text into masked words so each can slide up (data-reveal).
export function Reveal({ as: Tag = 'h2', children, className = '' }) {
    const words = String(children).split(/(\s+)/);
    return (
        <Tag className={className} data-reveal>
            {words.map((w, i) =>
                /^\s+$/.test(w) ? ' ' : (
                    <span className="wm" key={i}><span>{w}</span></span>
                )
            )}
        </Tag>
    );
}

// Per-character spans for the scroll-scrubbed colour sweep. `em` parts render serif/magenta.
export function Scrub({ parts }) {
    return (
        <p className="statement" data-words>
            {parts.map((part, pi) => {
                const em = typeof part === 'object';
                const text = em ? part.em : part;
                const chunks = text.split(/(\s+)/).map((w, wi) =>
                    /^\s+$/.test(w) ? w : (
                        <span className="sw" key={wi}>
                            {[...w].map((c, ci) => <span className="ch" key={ci}>{c}</span>)}
                        </span>
                    )
                );
                return em ? <em key={pi} className="serif">{chunks}</em> : <React.Fragment key={pi}>{chunks}</React.Fragment>;
            })}
        </p>
    );
}

export const Arrow = () => (
    <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
);

export function Loader() {
    return (
        <div className="loader" aria-hidden="true">
            <svg className="loader__mark" viewBox="0 0 110 70" width="150" fill="none" stroke="#dbff3b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                <path pathLength="1" d="M8 62 L28 8 L48 62" />
                <path pathLength="1" d="M16 42 H40" />
                <path pathLength="1" d="M66 62 V8 H84 Q100 8 100 25 Q100 41 84 41 H66 M84 41 L102 62" />
            </svg>
        </div>
    );
}

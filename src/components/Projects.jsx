import React from 'react';
import { projects } from '../data';

const tones = ['white', 'lime', 'raised', 'magenta'];

export default function Projects() {
    return (
        <section id="projects" className="drafts">
            <div className="wrap drafts__head">
                <span className="eyebrow"><i /> Selected work</span>
                <h2 className="display">Twelve products,<br /><em className="serif">one stack.</em></h2>
                <p className="lead">Scroll to browse the live projects I've delivered.</p>
            </div>
            <div className="drafts__track">
                {projects.map((p, i) => (
                    <article className={`shot shot--${tones[i % tones.length]}`} key={p.id}>
                        <div className="shot__top">
                            <span className="mono">{String(p.id).padStart(2, '0')}</span>
                            <span className="chip">{p.category}</span>
                        </div>
                        <div className="shot__art"><span>{p.title.trim().slice(0, 1)}</span></div>
                        <h3>{p.title}</h3>
                        <p>{p.description}</p>
                        <div className="chips">{p.tech.map(t => <span className="chip" key={t}>{t}</span>)}</div>
                    </article>
                ))}
            </div>
        </section>
    );
}

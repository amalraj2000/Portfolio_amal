import React from 'react';
import { projects, otherProjects } from '../data';

const tones = ['white', 'lime', 'magenta'];

export default function Projects() {
    return (
        <section id="projects" className="work">
            <div className="wrap">
                <div className="work__head">
                    <span className="eyebrow"><i /> Flagship projects</span>
                    <h2 className="display">Three products,<br /><em className="serif">built end to end.</em></h2>
                    <p className="lead">Production platforms for US and European clients, across Laravel and Next.js.</p>
                </div>
                <div className="work__grid">
                    {projects.map((p, i) => (
                        <article className={`shot shot--${tones[i % tones.length]}`} key={p.id} data-card>
                            <div className="shot__top">
                                <span className="mono">{String(p.id).padStart(2, '0')}</span>
                                <span className="chip">{p.region}</span>
                            </div>
                            <h3>{p.title}</h3>
                            <div className="shot__cat">{p.category}</div>
                            <p>{p.description}</p>
                            <ul className="shot__points">
                                {p.points.map(pt => <li key={pt}>{pt}</li>)}
                            </ul>
                            <div className="chips">{p.tech.map(t => <span className="chip" key={t}>{t}</span>)}</div>
                        </article>
                    ))}
                </div>

                <div className="more">
                    <div className="more__head">
                        <h3>More projects</h3>
                        <span className="mono dim">{otherProjects.length} more shipped</span>
                    </div>
                    <div className="more__grid">
                        {otherProjects.map((p, i) => (
                            <article className="mini" key={p.id} data-card>
                                <div className="mini__top">
                                    <span className="mono">{String(i + projects.length + 1).padStart(2, '0')}</span>
                                    <span className="mini__cat">{p.category}</span>
                                </div>
                                <h4>{p.title}</h4>
                                <p>{p.description}</p>
                                <div className="chips">{p.tech.map(t => <span className="chip" key={t}>{t}</span>)}</div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

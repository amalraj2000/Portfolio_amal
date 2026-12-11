import React from 'react';
import { Scrub, Reveal } from './ui';
import { stats, skills } from '../data';

const counts = [
    { n: 2, suffix: '+', label: 'Years of experience' },
    { n: 10, suffix: '+', label: 'Live projects' },
    { n: 12, suffix: '', label: 'Products shipped' },
];

export default function About() {
    return (
        <>
            <section id="about" className="section section--tint">
                <div className="wrap about">
                    <span className="eyebrow eyebrow--dark"><i /> About</span>
                    <Scrub parts={[
                        'I turn messy requirements into ', { em: 'clean, scalable' },
                        ' systems. Laravel on the backend, AWS underneath, and a habit of migrating legacy code to something you can actually maintain.',
                    ]} />
                    <span className="pop" data-pop>Laravel 12<br />migrations ✓</span>
                </div>
            </section>

            <section className="section section--plum stats">
                <div className="wrap">
                    <div className="stats__grid">
                        {counts.map(c => (
                            <div className="stat" key={c.label} data-card>
                                <div className="stat__n"><span data-count={c.n}>0</span>{c.suffix}</div>
                                <div className="stat__l">{c.label}</div>
                            </div>
                        ))}
                        {stats.filter(s => ['Framework', 'Cloud'].includes(s.label)).map(s => (
                            <div className="stat stat--txt" key={s.label} data-card>
                                <div className="stat__n">{s.value}</div>
                                <div className="stat__l">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="marquee" aria-hidden="true">
                    <div className="marquee__track">
                        {[0, 1].map(k => (
                            <div className="marquee__row" key={k}>
                                {skills.map(s => <span key={s + k}>{s}<b>✦</b></span>)}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

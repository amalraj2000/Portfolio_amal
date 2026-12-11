import React from 'react';
import { Scrub, Reveal } from './ui';
import { stats, skills } from '../data';

const counts = [
    { n: 3, suffix: '+', label: 'Years of experience' },
    { n: 20, suffix: '+', label: 'Production apps' },
    { n: 3, suffix: '', label: 'Flagship projects' },
];

export default function About() {
    return (
        <>
            <section id="about" className="section section--tint">
                <div className="wrap about">
                    <span className="eyebrow eyebrow--dark"><i /> About</span>
                    <Scrub parts={[
                        'I turn messy requirements into ', { em: 'clean, scalable' },
                        ' full-stack systems. Laravel and Next.js on top, PostgreSQL and AWS underneath, and a habit of modernising legacy code into something you can maintain.',
                    ]} />
                    <span className="pop" data-pop>Laravel →<br />Next.js ✓</span>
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
                        {stats.filter(s => ['Primary stack', 'Cloud'].includes(s.label)).map(s => (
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

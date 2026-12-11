import React from 'react';
import { Reveal } from './ui';
import { experiences, educationData } from '../data';

export default function Journey() {
    const steps = [
        ...experiences.map(e => ({
            kind: 'Work', title: e.role, org: e.company, meta: [e.period, e.location].filter(Boolean).join(' · '),
            text: e.description, tags: e.skills, link: e.link,
        })),
        ...educationData.map(e => ({
            kind: 'Education', title: e.degree, org: e.institution, meta: [e.location, e.period].filter(Boolean).join(' · '),
            text: e.desc, tags: [e.university || e.board].filter(Boolean),
        })),
    ];

    return (
        <section id="journey" className="section how">
            <div className="wrap">
                <div className="how__head">
                    <span className="eyebrow eyebrow--dark"><i /> Journey</span>
                    <Reveal>Where I've worked and what shaped me.</Reveal>
                </div>
                <div className="how__map">
                    <svg className="how__svg" preserveAspectRatio="none" aria-hidden="true">
                        <path className="how__path-bg" fill="none" />
                        <path className="how__path-fg" fill="none"
                            data-d="M 600 0 C 400 150, 800 250, 600 400 S 400 650, 600 800 S 800 1050, 600 1200" />
                    </svg>
                    <span className="how__dot" />
                    {steps.map((s, i) => (
                        <article className={`step step--${i + 1}`} key={i}>
                            <span className="step__num">{String(i + 1).padStart(2, '0')} · {s.kind}</span>
                            <h3>{s.title}</h3>
                            <div className="step__org">
                                {s.link ? <a href={s.link} target="_blank" rel="noopener noreferrer">{s.org} ↗</a> : s.org}
                                <span className="mono dim"> {s.meta}</span>
                            </div>
                            <span className="step__note">{s.text}</span>
                            <div className="chips chips--dark">{s.tags.map(t => <span className="chip" key={t}>{t}</span>)}</div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

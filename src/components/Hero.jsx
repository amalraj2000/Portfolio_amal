import React from 'react';
import profileImg from '../assets/candidate.jpg';
import { Arrow } from './ui';
import { skills } from '../data';

export default function Hero() {
    return (
        <section id="top" className="hero">
            <div className="wrap hero__copy">
                <span className="eyebrow" data-hero-fade><i /> Full-Stack Developer · Laravel &amp; Next.js</span>
                <h1 className="hero__title">
                    <span className="line"><span>I build <em className="serif">full-stack</em></span></span>
                    <span className="line"><span>products with Laravel,</span></span>
                    <span className="line"><span>Next.js &amp; Node.</span></span>
                </h1>
                <p className="lead" data-hero-fade>
                    Hi, I'm Amal Raj V. Nearly three years shipping Laravel and Next.js applications for US and European clients, from legacy migrations to production APIs.
                </p>
                <div className="hero__actions" data-hero-fade>
                    <a href="#projects" className="btn btn--lime">View my work <Arrow /></a>
                    <a href="#contact" className="btn btn--ghost">Get in touch</a>
                </div>
            </div>

            <div className="wrap">
                <div className="stage">
                    <span className="tag tag--lime" data-tag style={{ left: '4%', top: '-18px', '--r': '-8deg' }}>Laravel</span>
                    <span className="tag tag--magenta" data-tag style={{ right: '6%', top: '-14px', '--r': '6deg' }}>Next.js</span>
                    <span className="tag tag--white" data-tag style={{ left: '-10px', bottom: '28%', '--r': '5deg' }}>React</span>
                    <span className="tag tag--lime" data-tag style={{ right: '-6px', bottom: '18%', '--r': '-6deg' }}>Node.js</span>

                    <div className="card-mock">
                        <div className="card-mock__photo"><img src={profileImg} alt="Amal Raj V" /></div>
                        <div className="card-mock__body">
                            <div className="card-mock__top">
                                <span className="chip chip--ok"><i /> Open to work · 2 wk notice</span>
                                <span className="mono dim">Calicut, India</span>
                            </div>
                            <h3 className="card-mock__name">Amal Raj V</h3>
                            <p className="card-mock__role">Full-Stack Developer @ Limenzy Technologies</p>
                            <div className="chips">
                                {skills.slice(0, 9).map(s => <span className="chip" key={s}>{s}</span>)}
                            </div>
                            <div className="card-mock__actions">
                                <a className="btn btn--line-light btn--sm" href="https://github.com/amalraj2000" target="_blank" rel="noopener noreferrer">GitHub</a>
                                <a className="btn btn--lime btn--sm" href="https://www.linkedin.com/in/amal-raj-v-434737267" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

import React from 'react';
import profileImg from '../assets/candidate.jpg';
import { Arrow } from './ui';
import { skills } from '../data';

export default function Hero() {
    return (
        <section id="top" className="hero">
            <div className="wrap hero__copy">
                <span className="eyebrow" data-hero-fade><i /> Software Engineer · PHP &amp; Laravel</span>
                <h1 className="hero__title">
                    <span className="line"><span>I build the <em className="serif">backend</em></span></span>
                    <span className="line"><span>that keeps products</span></span>
                    <span className="line"><span>running.</span></span>
                </h1>
                <p className="lead" data-hero-fade>
                    Hi, I'm Amal Raj V. Two-plus years shipping scalable Laravel and AWS applications for teams across the UK, Germany and India.
                </p>
                <div className="hero__actions" data-hero-fade>
                    <a href="#projects" className="btn btn--lime">View my work <Arrow /></a>
                    <a href="#contact" className="btn btn--ghost">Get in touch</a>
                </div>
            </div>

            <div className="wrap">
                <div className="stage">
                    <span className="tag tag--lime" data-tag style={{ left: '4%', top: '-18px', '--r': '-8deg' }}>Laravel 12</span>
                    <span className="tag tag--magenta" data-tag style={{ right: '6%', top: '-14px', '--r': '6deg' }}>AWS</span>
                    <span className="tag tag--white" data-tag style={{ left: '-10px', bottom: '28%', '--r': '5deg' }}>MySQL</span>
                    <span className="tag tag--lime" data-tag style={{ right: '-6px', bottom: '18%', '--r': '-6deg' }}>Docker</span>

                    <div className="card-mock">
                        <div className="card-mock__photo"><img src={profileImg} alt="Amal Raj V" /></div>
                        <div className="card-mock__body">
                            <div className="card-mock__top">
                                <span className="chip chip--ok"><i /> Open to work</span>
                                <span className="mono dim">Calicut, India</span>
                            </div>
                            <h3 className="card-mock__name">Amal Raj V</h3>
                            <p className="card-mock__role">PHP Laravel Developer @ Limenzy Technologies</p>
                            <div className="chips">
                                {skills.slice(0, 8).map(s => <span className="chip" key={s}>{s}</span>)}
                            </div>
                            <div className="card-mock__actions">
                                <a className="btn btn--line-light btn--sm" href="https://github.com/amalraj-v" target="_blank" rel="noopener noreferrer">GitHub</a>
                                <a className="btn btn--lime btn--sm" href="https://www.linkedin.com/in/amal-raj-v-434737267" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

import React, { useState } from 'react';
import { Arrow } from './ui';

export default function Contact() {
    const [f, setF] = useState({ name: '', message: '' });
    const submit = (e) => {
        e.preventDefault();
        const text = `Hi, my name is ${f.name}. ${f.message}`;
        window.open(`https://wa.me/919544437950?text=${encodeURIComponent(text)}`, '_blank');
    };
    return (
        <>
            <section id="contact" className="cta">
                <div className="wrap cta__inner">
                    <h2 className="cta__title">
                        <span className="line"><span>Let's build</span></span>
                        <span className="line"><span>something <em className="serif">solid.</em></span></span>
                    </h2>
                    <div className="cta__grid">
                        <div className="cta__info">
                            <a className="cta__link" href="mailto:amalrajvelliyenchery1@gmail.com">amalrajvelliyenchery1@gmail.com</a>
                            <a className="cta__link" href="tel:+919544437950">+91 95444 37950</a>
                            <p className="dim">Calicut, Kerala, India · 2 weeks notice</p>
                        </div>
                        <form className="form" onSubmit={submit}>
                            <label>Your name
                                <input required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Jane Doe" />
                            </label>
                            <label>Message
                                <textarea required rows="4" value={f.message} onChange={e => setF({ ...f, message: e.target.value })} placeholder="Tell me about your project" />
                            </label>
                            <button className="btn btn--lime" type="submit">Message on WhatsApp <Arrow /></button>
                        </form>
                    </div>
                </div>
            </section>
            <footer className="footer">
                <div className="wrap footer__inner">
                    <div className="footer__links">
                        <a href="https://www.linkedin.com/in/amal-raj-v-434737267" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a href="https://github.com/amalraj2000" target="_blank" rel="noopener noreferrer">GitHub</a>
                        <a href="mailto:amalrajvelliyenchery1@gmail.com">Email</a>
                        <a href="#top">Back to top ↑</a>
                    </div>
                    <div className="footer__word" aria-hidden="true">AMAL RAJ</div>
                    <p className="mono dim">© {new Date().getFullYear()} Amal Raj V</p>
                </div>
            </footer>
        </>
    );
}

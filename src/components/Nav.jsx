import React, { useState } from 'react';
import { Arrow } from './ui';

const links = [['About', '#about'], ['Journey', '#journey'], ['Projects', '#projects'], ['Contact', '#contact']];

export default function Nav() {
    const [open, setOpen] = useState(false);
    return (
        <header className="nav" data-open={open ? '' : undefined}>
            <div className="nav__bar">
                <a href="#top" className="nav__logo" onClick={() => setOpen(false)}>Amal<span className="serif">Raj</span></a>
                <nav className="nav__links">
                    {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
                </nav>
                <a href="#contact" className="btn btn--lime btn--sm nav__cta" onClick={() => setOpen(false)}>Hire me <Arrow /></a>
                <button className="nav__toggle" aria-label="Menu" onClick={() => setOpen(o => !o)}><span /><span /></button>
            </div>
        </header>
    );
}

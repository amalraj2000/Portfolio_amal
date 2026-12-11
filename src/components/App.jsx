import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Nav from './Nav';
import Hero from './Hero';
import About from './About';
import Journey from './Journey';
import Projects from './Projects';
import Contact from './Contact';
import { Loader } from './ui';

gsap.registerPlugin(ScrollTrigger);

const EASE = 'expo.out';
const hex = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;

export default function App() {
    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const loader = document.querySelector('.loader');
        if (reduced) { loader && loader.remove(); return; }

        // ---- smooth scroll (Lenis driven by the GSAP ticker) ----
        const lenis = new Lenis({ lerp: 0.1 });
        lenis.on('scroll', ScrollTrigger.update);
        const tick = (t) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        lenis.stop();

        const onAnchor = (e) => {
            const a = e.target.closest('a[href^="#"]');
            if (!a) return;
            const id = a.getAttribute('href');
            const target = id === '#top' ? 0 : document.querySelector(id);
            if (target === null) return;
            e.preventDefault();
            lenis.scrollTo(target, { offset: id === '#top' ? 0 : -24, duration: 1.4 });
        };
        document.addEventListener('click', onAnchor);

        // ---- custom cursor ----
        const cleanups = [];
        const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        if (fine) {
            const cur = document.createElement('div');
            cur.className = 'cursor';
            document.body.appendChild(cur);
            gsap.set(cur, { xPercent: -50, yPercent: -50, scale: 0 });
            const qx = gsap.quickTo(cur, 'x', { duration: 0.45, ease: 'power3.out' });
            const qy = gsap.quickTo(cur, 'y', { duration: 0.45, ease: 'power3.out' });
            let shown = false, hov = false, down = false;
            const upd = () => {
                gsap.to(cur, { scale: shown ? (down ? 0.8 : 1) : 0, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
                cur.classList.toggle('cursor--hover', hov);
            };
            const move = (e) => {
                if (!shown) { gsap.set(cur, { x: e.clientX, y: e.clientY }); shown = true; upd(); }
                qx(e.clientX); qy(e.clientY);
                const h = !!e.target.closest('a, button, input, textarea, .btn');
                if (h !== hov) { hov = h; upd(); }
            };
            const leave = () => { shown = false; upd(); };
            const dn = () => { down = true; upd(); }, up = () => { down = false; upd(); };
            window.addEventListener('pointermove', move, { passive: true });
            document.documentElement.addEventListener('pointerleave', leave);
            window.addEventListener('pointerdown', dn); window.addEventListener('pointerup', up);
            cleanups.push(() => {
                window.removeEventListener('pointermove', move);
                document.documentElement.removeEventListener('pointerleave', leave);
                window.removeEventListener('pointerdown', dn); window.removeEventListener('pointerup', up);
                cur.remove();
            });
        }

        // ---- custom scrollbar ----
        const bar = document.createElement('div');
        bar.className = 'scrollbar';
        document.body.appendChild(bar);
        let barH = 40, travel = 0, max = 0;
        const place = () => bar.style.transform = `translateY(${4 + (max > 0 ? window.scrollY / max : 0) * travel}px)`;
        const size = () => {
            const vh = window.innerHeight;
            max = document.documentElement.scrollHeight - vh;
            barH = Math.max(40, (vh - 8) * (vh / (max + vh)));
            travel = vh - 8 - barH;
            bar.style.height = barH + 'px';
            bar.toggleAttribute('data-on', max > 1);
            place();
        };
        lenis.on('scroll', place);
        window.addEventListener('resize', size);
        const ro = new ResizeObserver(size); ro.observe(document.body); size();
        let sy = 0, ss = 0;
        bar.addEventListener('pointerdown', (e) => { sy = e.clientY; ss = window.scrollY; bar.setPointerCapture(e.pointerId); bar.setAttribute('data-drag', ''); e.preventDefault(); });
        bar.addEventListener('pointermove', (e) => { if (bar.hasAttribute('data-drag') && travel > 0) lenis.scrollTo(ss + (e.clientY - sy) / travel * max, { immediate: true, force: true }); });
        const end = () => bar.removeAttribute('data-drag');
        bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
        cleanups.push(() => { window.removeEventListener('resize', size); ro.disconnect(); bar.remove(); });

        const ctx = gsap.context(() => {
            // ---- nav: condense after scroll, hide on scroll down ----
            const nav = document.querySelector('.nav');
            let last = 0;
            ScrollTrigger.create({
                start: 0, end: 'max',
                onUpdate: (self) => {
                    const y = self.scroll();
                    nav.toggleAttribute('data-scrolled', y > 24);
                    if (!nav.hasAttribute('data-open')) {
                        if (y > 400 && y > last + 4) nav.setAttribute('data-hidden', '');
                        else if (y < last - 4 || y < 400) nav.removeAttribute('data-hidden');
                    }
                    last = y;
                },
            });

            // ---- intro timeline ----
            const tl = gsap.timeline({ defaults: { ease: EASE } });
            if (loader) {
                tl.to('.loader__mark path', { strokeDashoffset: 0, duration: 0.9, stagger: 0.12, ease: 'power2.inOut' })
                    .to('.loader__mark', { scale: 0.8, autoAlpha: 0, duration: 0.45, ease: 'power3.in' }, '+=0.15')
                    .to(loader, { yPercent: -100, duration: 0.9, ease: 'expo.inOut', onComplete: () => { loader.remove(); lenis.start(); } }, '-=0.15');
            } else lenis.start();
            tl.from('.hero__title .line > span', { yPercent: 110, duration: 1.1, stagger: 0.08 }, loader ? '-=0.45' : 0)
                .from('[data-tag]', { y: -40, scale: 0.6, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: 'back.out(1.7)' }, '-=0.6')
                .from('[data-hero-fade]', { y: 12, autoAlpha: 0, duration: 0.6, stagger: 0.06 }, '<0.05')
                .from('.stage', { y: 80, autoAlpha: 0, duration: 1.2 }, '<0.1');

            gsap.to('.hero__copy', { autoAlpha: 0.15, y: -60, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=520', scrub: true } });
            gsap.fromTo('.stage', { scale: 0.94 }, { scale: 1, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.stage', start: 'top bottom', end: 'top 30%', scrub: true } });

            // ---- masked word reveals ----
            gsap.utils.toArray('[data-reveal]').forEach(el => {
                gsap.from(el.querySelectorAll('.wm > span'), { yPercent: 105, duration: 1, stagger: 0.035, ease: EASE, scrollTrigger: { trigger: el, start: 'top 85%' } });
            });

            // ---- scroll-scrubbed colour sweep ----
            const words = document.querySelector('[data-words]');
            if (words) {
                const chars = [...words.querySelectorAll('.ch')];
                const base = hex('#2B1426'), em = hex('#8A2468'), hot = hex('#C93A98'), ghost = hex('#E6D8E1');
                const dest = chars.map(c => c.closest('em') ? em : base);
                const paint = (p) => {
                    const head = p * (chars.length + 11) - 4;
                    chars.forEach((c, i) => {
                        const r = head - i;
                        const col = r >= 7 ? mix(dest[i], dest[i], 0) : r >= 1.5 ? mix(hot, dest[i], (r - 1.5) / 5.5) : r >= 0 ? mix(hot, hot, 0) : r > -4 ? mix(ghost, hot, (r + 4) / 4) : mix(ghost, ghost, 0);
                        if (c._col !== col) { c.style.color = col; c._col = col; }
                    });
                };
                paint(0);
                const o = { p: 0 };
                gsap.to(o, { p: 1, ease: 'none', onUpdate: () => paint(o.p), scrollTrigger: { trigger: words, start: 'top 78%', end: 'bottom 42%', scrub: 0.5 } });
                gsap.fromTo('[data-pop]', { scale: 0.4, rotate: -24, autoAlpha: 0 }, { scale: 1, rotate: 8, autoAlpha: 1, duration: 0.7, ease: 'back.out(2)', scrollTrigger: { trigger: words, start: 'top 45%', toggleActions: 'play none none reverse' } });
            }

            // ---- count-ups + batched card reveals ----
            gsap.set('[data-card]', { y: 48, autoAlpha: 0 });
            ScrollTrigger.batch('[data-card]', { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08, ease: EASE, overwrite: true }) });
            document.querySelectorAll('[data-count]').forEach(el => {
                const o = { v: 0 };
                gsap.to(o, { v: 1, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 80%' }, onUpdate: () => { el.textContent = Math.round(o.v * +el.dataset.count); } });
            });

            // ---- marquee ----
            gsap.to('.marquee__track', { xPercent: -50, ease: 'none', duration: 28, repeat: -1 });

            const mm = gsap.matchMedia();
            // ---- journey: scroll-drawn path (desktop) ----
            mm.add('(min-width: 901px)', () => {
                const map = document.querySelector('.how__map');
                const fg = document.querySelector('.how__path-fg');
                const bg = document.querySelector('.how__path-bg');
                const dot = document.querySelector('.how__dot');
                const svg = fg.ownerSVGElement;
                const src = fg.dataset.d;
                const st = { p: 0 }; let len = 0;
                const build = () => {
                    const w = map.clientWidth, h = map.clientHeight; let k = 0;
                    const d = src.replace(/-?\d+(\.\d+)?/g, n => (k++ % 2 ? n / 1200 * h : n / 1200 * w).toFixed(1));
                    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
                    fg.setAttribute('d', d); bg.setAttribute('d', d);
                    len = fg.getTotalLength();
                    fg.style.strokeDasharray = `${len} ${len}`;
                    draw();
                };
                const draw = () => {
                    fg.style.strokeDashoffset = len * (1 - st.p);
                    const pt = fg.getPointAtLength(len * st.p);
                    gsap.set(dot, { x: pt.x, y: pt.y });
                };
                build();
                gsap.set(dot, { autoAlpha: 1 });
                ScrollTrigger.addEventListener('refreshInit', build);
                gsap.to(st, { p: 1, ease: 'none', onUpdate: draw, scrollTrigger: { trigger: map, start: 'top 65%', end: 'bottom 75%', scrub: 0.6 } });
                gsap.utils.toArray('.step').forEach(s => {
                    gsap.timeline({ scrollTrigger: { trigger: s, start: 'top 78%' } })
                        .from(s.querySelector('.step__num'), { autoAlpha: 0, y: 10, duration: 0.5, ease: EASE }, 0.1)
                        .from(s.querySelector('h3'), { yPercent: 40, autoAlpha: 0, duration: 0.9, ease: EASE }, 0.15)
                        .from(s.querySelectorAll('.step__org, .step__note, .chips'), { y: 16, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: EASE }, 0.3);
                });
                return () => ScrollTrigger.removeEventListener('refreshInit', build);
            });
            mm.add('(max-width: 900px)', () => {
                gsap.utils.toArray('.step').forEach(s => gsap.from(s, { y: 40, autoAlpha: 0, duration: 1, ease: EASE, scrollTrigger: { trigger: s, start: 'top 88%' } }));
            });

            // ---- projects: pinned horizontal track (desktop) ----
            mm.add('(min-width: 901px)', () => {
                const track = document.querySelector('.drafts__track');
                const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
                gsap.fromTo(track, { x: 0 }, {
                    x: () => -dist(), ease: 'none', immediateRender: true,
                    scrollTrigger: { trigger: '.drafts', start: 'top top', end: () => '+=' + dist(), pin: true, anticipatePin: 1, scrub: 0.5, invalidateOnRefresh: true },
                });
                gsap.utils.toArray('.shot').forEach((s, i) => {
                    gsap.fromTo(s, { y: i % 2 ? 40 : 0 }, { y: i % 2 ? -10 : 0, ease: 'none', scrollTrigger: { trigger: '.drafts', start: 'top bottom', end: 'bottom top', scrub: true } });
                    gsap.fromTo(s.querySelector('.shot__art span'), { scale: 1.4 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'center center', scrub: true } });
                });
            });

            // ---- contact + footer ----
            gsap.from('.cta__title .line > span', { yPercent: 110, duration: 1.2, stagger: 0.1, ease: EASE, scrollTrigger: { trigger: '.cta', start: 'top 70%' } });
            gsap.from('.cta__grid', { y: 30, autoAlpha: 0, duration: 0.9, delay: 0.3, ease: EASE, scrollTrigger: { trigger: '.cta', start: 'top 60%' } });
            gsap.from('.footer__word', { yPercent: 60, ease: 'none', scrollTrigger: { trigger: '.footer__inner', start: 'top bottom', end: 'bottom bottom', scrub: true } });
        });

        const onLoad = () => ScrollTrigger.refresh();
        window.addEventListener('load', onLoad);

        return () => {
            window.removeEventListener('load', onLoad);
            document.removeEventListener('click', onAnchor);
            cleanups.forEach(f => f());
            ctx.revert();
            gsap.ticker.remove(tick);
            lenis.destroy();
        };
    }, []);

    return (
        <>
            <Loader />
            <Nav />
            <main>
                <Hero />
                <About />
                <Journey />
                <Projects />
                <Contact />
            </main>
        </>
    );
}

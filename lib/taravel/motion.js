// GSAP + Lenis: smooth scroll, split hero, curtain reveals, craft steps, counters, proof map.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);

function splitWords(el) {
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const o = document.createElement('span'); o.className = 'w'; const i = document.createElement('span'); i.className = 'wi'; i.textContent = part; o.appendChild(i); frag.appendChild(o);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) walk(n);
  });
  walk(el); return el.querySelectorAll('.wi');
}

export function initMotion() {
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // loader
  const bar = document.getElementById('loadbar');
  if (bar) bar.style.width = '100%';
  const ready = () => html.classList.add('ready');
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(ready, reduce ? 0 : 500));
  setTimeout(ready, 2500);
  if (reduce) return () => {};

  const lenis = new Lenis({ lerp: 0.1 });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  const raf = t => lenis.raf(t * 1000);
  gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
  const onAnchor = e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href'); if (id.length < 2) return; const t = document.querySelector(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -70, duration: 1.4 }); };
  document.addEventListener('click', onAnchor);

  const ctx = gsap.context(() => {
    // hero
    const words = []; document.querySelectorAll('[data-split]').forEach(el => words.push(...splitWords(el)));
    const intro = gsap.timeline({ paused: true });
    intro.from(words, { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: 0.05 }, 0.5)
      .from('.hero .eyebrow, .hero .lead, .hero .row, .hero-meta', { y: 24, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.08 }, 0.9);
    const go = () => intro.play();
    if (html.classList.contains('ready')) go(); else new MutationObserver((m, o) => { if (html.classList.contains('ready')) { o.disconnect(); go(); } }).observe(html, { attributes: true, attributeFilter: ['class'] });
    gsap.to('.hero-copy', { yPercent: -18, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // headings
    gsap.utils.toArray('[data-reveal]').forEach(el => gsap.from(el, { y: 60, autoAlpha: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } }));
    gsap.utils.toArray('.lead:not(.light), .eyebrow:not(.light)').forEach(el => gsap.from(el, { y: 24, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));

    // craft steps progress (desktop pin)
    const steps = gsap.utils.toArray('#craftSteps li');
    if (innerWidth > 760) {
      ScrollTrigger.create({ trigger: '.craft', start: 'top top', end: 'bottom bottom', onUpdate: s => { const i = Math.min(steps.length - 1, Math.floor(s.progress * steps.length * 0.999)); steps.forEach((li, j) => li.classList.toggle('on', j <= i)); } });
      gsap.fromTo('.craft-photo', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', ease: 'none', scrollTrigger: { trigger: '.craft', start: 'top top', end: '40% bottom', scrub: true } });
      gsap.fromTo('.craft-photo img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.craft', start: 'top top', end: 'bottom bottom', scrub: true } });
    } else steps.forEach(li => li.classList.add('on'));

    // curtains on media
    gsap.utils.toArray('.tryon-stage, .look-media').forEach(el => gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 80%' } }));
    ScrollTrigger.batch('.card', { start: 'top 88%', onEnter: b => gsap.from(b, { y: 80, autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12 }) });
    gsap.from('.fit-result', { y: 60, autoAlpha: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.fit-result', start: 'top 85%' } });
    gsap.from('.tech-chip', { scale: 0.8, autoAlpha: 0, duration: 0.8, ease: 'back.out(2)', stagger: 0.2, scrollTrigger: { trigger: '.tryon-stage', start: 'top 60%' } });

    // counters
    gsap.utils.toArray('[data-count]').forEach(el => {
      const end = +el.dataset.count; const o = { v: 0 };
      gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' }, onUpdate: () => { el.textContent = Math.round(o.v); } });
    });
    gsap.utils.toArray('.map-row i').forEach(el => gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
    gsap.from('.ticks li', { x: -20, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.ticks', start: 'top 85%' } });

    // magnetic buttons
    if (matchMedia('(hover: hover)').matches) document.querySelectorAll('.btn').forEach(btn => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' }), yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' });
      btn.addEventListener('pointermove', e => { const r = btn.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.2); yTo((e.clientY - r.top - r.height / 2) * 0.3); });
      btn.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  });
  return () => { document.removeEventListener('click', onAnchor); gsap.ticker.remove(raf); lenis.destroy(); ctx.revert(); };
}

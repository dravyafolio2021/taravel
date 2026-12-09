// Virtual try-on: model picker, piece picker, signal scan sweep and clip reveal. Your-photo mode stays on device.
import gsap from 'gsap';
import { PRODUCTS, MODELS, money } from './data.js';
import { state, on, $, $$, emit } from './state.js';

export function initTryOn(openPdp) {
  const stage = $('#tryStage'); if (!stage) return () => {};
  const img = $('#tryImg'), next = $('#tryNext'), scan = $('#scan'), line = scan.querySelector('i');
  const pieceWrap = $('#piecePick');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  pieceWrap.innerHTML = PRODUCTS.map(p => `<button data-piece="${p.id}" aria-pressed="${p.id === state.piece}"><i style="background:${p.swatch}"></i><b>${p.name}</b><small>${p.colour} · ${p.fabric.split(',')[0]}</small></button>`).join('');
  let busy = false;
  function swap() {
    const p = PRODUCTS.find(x => x.id === state.piece);
    const src = p.img[state.model];
    const alt = `${MODELS[state.model].name} wearing the ${p.name}`;
    if (busy) { img.src = src; img.alt = alt; return; }
    if (reduce) { img.src = src; img.alt = alt; return; }
    busy = true;
    next.src = src;
    const tl = gsap.timeline({ onComplete: () => { img.src = src; img.alt = alt; gsap.set(next, { clipPath: 'inset(0 0 100% 0)' }); busy = false; } });
    tl.set(scan, { opacity: 1 }).fromTo(line, { top: '0%' }, { top: '100%', duration: 1.1, ease: 'power2.inOut' }, 0)
      .fromTo(next, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'power2.inOut' }, 0)
      .to(scan, { opacity: 0, duration: 0.3 }, 1.0);
    const chip = $('#chipDrape'); const target = 92 + Math.floor(Math.random() * 7);
    const o = { v: 70 }; gsap.to(o, { v: target, duration: 1.1, ease: 'power2.out', onUpdate: () => { chip.textContent = Math.round(o.v) + '%'; } });
  }
  function renderBuy() {
    const p = PRODUCTS.find(x => x.id === state.piece);
    $('#tryBuy').innerHTML = `<div><b>${p.name}</b><div class="note">${MODELS[state.model].name} · ${MODELS[state.model].note}</div></div><div style="display:flex;align-items:center;gap:16px"><span class="p">${money(p.price[state.region], state.region)}</span><button class="btn sm" data-open-pdp="${p.id}">Choose size</button></div>`;
    $('#tryBuy [data-open-pdp]').onclick = () => openPdp(p.id);
  }
  $$('#modelPick [data-model]').forEach(b => b.addEventListener('click', () => {
    state.model = b.dataset.model;
    $$('#modelPick [data-model]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#uploadView').hidden = true; swap(); renderBuy();
  }));
  $$('#piecePick [data-piece]').forEach(b => b.addEventListener('click', () => {
    state.piece = b.dataset.piece;
    $$('#piecePick [data-piece]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#uploadView').hidden = true; swap(); renderBuy(); emit();
  }));
  $('#uploadIn').addEventListener('change', e => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    const url = URL.createObjectURL(f);
    $('#uploadImg').src = url; $('#uploadView').hidden = false;
    if (!reduce) gsap.fromTo(line, { top: '0%' }, { top: '100%', duration: 1.4, ease: 'power2.inOut', onStart: () => gsap.set(scan, { opacity: 1 }), onComplete: () => gsap.to(scan, { opacity: 0 }) });
  });
  $('#uploadClose').addEventListener('click', () => { $('#uploadView').hidden = true; });
  renderBuy();
  return on(renderBuy);
}

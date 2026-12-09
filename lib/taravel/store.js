// Region, collection grid, product drawer (gallery, lens, sizes), bag, shop-the-look.
import { PRODUCTS, REGIONS, SIZES, SIZE_CHART, LOOK, MODELS, money } from './data.js';
import { state, on, emit, setRegion, $, $$, toast } from './state.js';

let lastFocus = null;
function openDrawer(id) { lastFocus = document.activeElement; const d = $('#' + id); d.hidden = false; const f = d.querySelector('.x'); f && f.focus(); window.__lenis?.stop(); }
function closeDrawer(d) { d.hidden = true; window.__lenis?.start(); lastFocus && lastFocus.focus(); }

export function initStore() {
  // region switch
  $$('.region button').forEach(b => b.addEventListener('click', () => setRegion(b.dataset.region)));
  // drawers close
  $$('.drawer').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('.x')) closeDrawer(d); });
    d.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(d); });
  });
  $('#bagBtn').addEventListener('click', () => { renderBag(); openDrawer('bag'); });

  function renderRegion() {
    const r = REGIONS[state.region];
    $$('.region button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.region === state.region)));
    $('#shipNote').textContent = `${r.ship} · ${r.duties}`;
    $('#dutyNote').textContent = r.duties;
  }

  // grid
  function renderGrid() {
    $('#grid').innerHTML = PRODUCTS.map(p => `
      <article class="card" tabindex="0" data-pdp="${p.id}" aria-label="${p.name}, ${money(p.price[state.region], state.region)}">
        <div class="media"><img src="${p.img.a}" alt="${MODELS.a.name} wearing the ${p.name}" loading="lazy" width="1024" height="1536"><img class="alt" src="${p.img.b}" alt="" loading="lazy" width="1024" height="1536">
          <div class="quick"><span>Quick view</span><span>${SIZES.filter(s => p.stock[s] > 0).length} sizes in stock</span></div></div>
        <div class="meta"><h3>${p.name}</h3><span class="pr">${money(p.price[state.region], state.region)}</span></div>
        <p class="sub">${p.piece} · ${p.colour}</p>
      </article>`).join('');
    $$('#grid [data-pdp]').forEach(c => { c.addEventListener('click', () => openPdp(c.dataset.pdp)); c.addEventListener('keydown', e => { if (e.key === 'Enter') openPdp(c.dataset.pdp); }); });
  }

  // product drawer
  let pdpSys = null;
  function openPdp(id) {
    const p = PRODUCTS.find(x => x.id === id);
    let size = state.fitSize[id] || 'S';
    if (!p.stock[size]) size = SIZES.find(s => p.stock[s] > 0);
    let img = state.model === 'b' ? 1 : 0;
    const gallery = [{ src: p.img.a, alt: `${MODELS.a.name} wearing the ${p.name}` }, { src: p.img.b, alt: `${MODELS.b.name} wearing the ${p.name}` }, { src: '/img/macro.jpg', alt: 'Close-up of the silk, chikankari and block-printed linen' }];
    const sysDefault = REGIONS[state.region].sizes;
    pdpSys = pdpSys || sysDefault;
    const draw = () => {
      const r = REGIONS[state.region];
      $('#pdpIn').innerHTML = `
        <div class="pdp-media"><div class="main" id="lensWrap"><img id="pdpImg" src="${gallery[img].src}" alt="${gallery[img].alt}"><div class="lens" id="lens"></div></div>
          <div class="thumbs">${gallery.map((g, i) => `<button data-g="${i}" aria-pressed="${i === img}" aria-label="Show image ${i + 1}"><img src="${g.src}" alt=""></button>`).join('')}</div></div>
        <div class="pdp-info">
          <div class="d-head"><p class="eyebrow" style="margin:0">${p.colour} · ${p.piece}</p><button class="x" aria-label="Close">×</button></div>
          <h3 id="pdp-h">${p.name}</h3>
          <p class="pr">${money(p.price[state.region], state.region)}</p>
          <p class="note">${r.duties}. ${r.ship}.</p>
          <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:14px">Size</b><div class="sys" role="group" aria-label="Size system">${['IN', 'US', 'UK', 'EU'].map(s => `<button data-sys="${s}" aria-pressed="${s === pdpSys}">${s}</button>`).join('')}</div></div>
          <div class="sizes" role="radiogroup" aria-label="Size">${SIZES.map((s, i) => `<button role="radio" data-size="${s}" aria-checked="${s === size}" aria-pressed="${s === size}" ${p.stock[s] ? '' : 'disabled aria-disabled="true"'} title="${s}">${SIZE_CHART[pdpSys][i].replace(/ \(.*\)/, '')}</button>`).join('')}</div>
          <div class="fitline"><b>FIT FINDER</b><span>${state.fitSize[id] ? `${state.fitSize[id]} recommended for you. ` : ''}${p.fit}. ${p.stock[size] <= 3 ? `Only ${p.stock[size]} left in ${size}.` : ''}</span></div>
          <button class="btn wide" id="addBag">Add to bag · ${money(p.price[state.region], state.region)}</button>
          <ul class="facts"><li><span>Fabric</span>${p.fabric}</li><li><span>Craft</span>${p.craft}</li><li><span>Models</span>${MODELS.a.name}, ${MODELS.a.note}. ${MODELS.b.name}, ${MODELS.b.note}.</li><li><span>Returns</span>Free within 30 days, in every region.</li></ul>
        </div>`;
      $$('#pdpIn [data-g]').forEach(b => b.onclick = () => { img = +b.dataset.g; draw(); });
      $$('#pdpIn [data-size]').forEach(b => b.onclick = () => { size = b.dataset.size; draw(); });
      $$('#pdpIn [data-sys]').forEach(b => b.onclick = () => { pdpSys = b.dataset.sys; draw(); });
      $('#addBag').onclick = () => {
        const ex = state.bag.find(x => x.id === id && x.size === size);
        if (ex) ex.qty++; else state.bag.push({ id, size, qty: 1 });
        emit(); closeDrawer($('#pdp')); toast(`${p.name} in ${size} added to your bag`); renderBag(); setTimeout(() => openDrawer('bag'), 200);
      };
      // lens
      const wrap = $('#lensWrap'), lens = $('#lens'), im = $('#pdpImg');
      wrap.addEventListener('pointermove', e => {
        const r2 = wrap.getBoundingClientRect(); const x = e.clientX - r2.left, y = e.clientY - r2.top;
        lens.style.opacity = 1; lens.style.left = (x - 90) + 'px'; lens.style.top = (y - 90) + 'px';
        lens.style.backgroundImage = `url(${im.src})`; lens.style.backgroundSize = `${r2.width * 2.6}px ${r2.height * 2.6}px`;
        lens.style.backgroundPosition = `${-(x * 2.6 - 90)}px ${-(y * 2.6 - 90)}px`;
      });
      wrap.addEventListener('pointerleave', () => { lens.style.opacity = 0; });
    };
    draw();
    openDrawer('pdp');
  }

  // bag
  function renderBag() {
    const r = REGIONS[state.region];
    const items = state.bag.map(it => ({ ...it, p: PRODUCTS.find(x => x.id === it.id) || LOOK.find(x => x.id === it.id) }));
    const sub = items.reduce((a, it) => a + it.p.price[state.region] * it.qty, 0);
    const left = Math.max(0, r.freeOver - sub);
    $('#bagIn').innerHTML = `<div class="d-head"><h3 id="bag-h">Your bag</h3><button class="x" aria-label="Close bag">×</button></div>` + (items.length ? `
      <div><p class="note">${left ? `Add ${money(left, state.region)} for free express delivery` : 'Free express delivery unlocked'}</p><div class="ship-bar"><i style="width:${Math.min(100, (sub / r.freeOver) * 100)}%"></i></div></div>
      ${items.map((it, i) => `<div class="line-item"><img src="${it.p.img ? it.p.img.a : '/img/lookbook.jpg'}" alt=""><div><b>${it.p.name || it.p.label}</b><small>${it.size ? `Size ${it.size} · ` : ''}Qty ${it.qty}</small><br><button class="note" data-rm="${i}">Remove</button></div><span>${money(it.p.price[state.region] * it.qty, state.region)}</span></div>`).join('')}
      <div class="total"><span>Total</span><span>${money(sub, state.region)}</span></div>
      <p class="note">${r.duties}. ${r.ship}.</p>
      <button class="btn wide" id="checkout">Checkout</button>` : `<p class="note">Your bag is empty.</p><a class="btn wide" href="#shop" id="toShop">Shop the collection</a>`);
    $$('#bagIn [data-rm]').forEach(b => b.onclick = () => { state.bag.splice(+b.dataset.rm, 1); emit(); renderBag(); });
    const co = $('#checkout'); if (co) co.onclick = () => toast('TARAVEL is a concept store, so nothing is charged.');
    const ts = $('#toShop'); if (ts) ts.onclick = () => closeDrawer($('#bag'));
  }

  // shop the look
  const lookMedia = $('#lookMedia');
  LOOK.forEach((h, i) => {
    const b = document.createElement('button');
    b.className = 'hot'; b.style.left = h.x + '%'; b.style.top = h.y + '%';
    b.setAttribute('aria-label', `Show ${h.label}`); b.setAttribute('aria-expanded', 'false'); b.dataset.i = i;
    b.onclick = () => { $$('.hot').forEach(x => x.setAttribute('aria-expanded', String(x === b))); $$('#lookList li').forEach((li, j) => li.classList.toggle('on', j === i)); };
    lookMedia.appendChild(b);
  });
  function renderLook() {
    const items = LOOK.map(h => h.price ? h : { ...h, price: PRODUCTS.find(p => p.id === h.id).price, piece: PRODUCTS.find(p => p.id === h.id).piece });
    const total = items.reduce((a, h) => a + h.price[state.region], 0);
    const bundle = Math.round(total * 0.9);
    $('#lookList').innerHTML = items.map(h => `<li><div><b>${h.label}</b><small>${h.piece}</small></div><span class="pr">${money(h.price[state.region], state.region)}</span></li>`).join('');
    $('#bundle').innerHTML = `<div><p class="note">Complete the look, 10% off together</p><span class="p"><s>${money(total, state.region)}</s>${money(bundle, state.region)}</span></div><button class="btn light" id="addLook">Add the look</button>`;
    $('#addLook').onclick = () => {
      items.forEach(h => { const size = h.id === 'neel' ? (state.fitSize.neel || 'M') : null; state.bag.push({ id: h.id, size, qty: 1 }); });
      emit(); renderBag(); openDrawer('bag'); toast('The look is in your bag');
    };
  }

  function renderCount() { $('#bagCount').textContent = state.bag.reduce((a, b) => a + b.qty, 0); }
  const all = () => { renderRegion(); renderGrid(); renderLook(); renderCount(); };
  all();
  on(all);
  return openPdp;
}

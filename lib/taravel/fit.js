// Fit finder: height, bust and fit preference against each garment's ease; converted across IN/US/UK/EU.
import { PRODUCTS, SIZES, SIZE_CHART, BUST } from './data.js';
import { state, on, $, $$, emit } from './state.js';

export function recommend(height, bust, pref, product) {
  // effective bust adjusted for garment ease and preference (each pref step = about half a size)
  const eff = bust - (product.ease - 6) * 0.35 + pref * 2.6;
  let best = 0, bd = 1e9;
  BUST.forEach((b, i) => { const d = Math.abs(b - eff); if (d < bd) { bd = d; best = i; } });
  // tall shoppers in long pieces nudge up when between sizes
  const between = bd > 1.8;
  if (between && height > 176 && best < SIZES.length - 1 && eff > BUST[best]) best++;
  const conf = Math.max(71, Math.min(98, Math.round(97 - bd * 4.2 - (height < 150 || height > 185 ? 6 : 0))));
  const diff = eff - BUST[best];
  const zone = v => (v > 1.6 ? 'snug' : v < -1.6 ? 'easy' : 'ideal');
  const zones = { bust: zone(diff), waist: zone(diff - (product.id === 'kesar' ? 3 : 0.5)), hip: zone(diff - (product.id === 'noor' ? -1 : 2)) };
  return { size: SIZES[best], index: best, conf, zones };
}

export function initFit() {
  const hIn = $('#hIn'), bIn = $('#bIn'); if (!hIn) return () => {};
  let pref = 0, pid = 'noor';
  $('#fitPiece').innerHTML = PRODUCTS.map(p => `<button data-fp="${p.id}" aria-pressed="${p.id === pid}">${p.name.split(' ')[0]}</button>`).join('');
  const LABEL = { snug: 'Close', ideal: 'Just right', easy: 'Relaxed' };
  function render() {
    const h = +hIn.value, b = +bIn.value;
    $('#hOut').textContent = `${h} cm`; $('#bOut').textContent = `${b} cm`;
    const p = PRODUCTS.find(x => x.id === pid);
    const r = recommend(h, b, pref, p);
    state.fitSize[pid] = r.size;
    $('#fitSize').textContent = r.size;
    $('#fitConf').textContent = `${r.conf}% confidence`;
    $('#ringBar').style.strokeDashoffset = String(327 * (1 - r.conf / 100));
    const sys = ['IN', 'US', 'UK', 'EU'];
    $('#fitConv tbody').innerHTML = sys.map(s => `<tr><th scope="row">${s}${s === { IN: 'IN', US: 'US', EU: 'EU' }[state.region] ? ' · yours' : ''}</th><td>${SIZE_CHART[s][r.index]}</td></tr>`).join('');
    for (const [k, id] of [['bust', 'zBust'], ['waist', 'zWaist'], ['hip', 'zHip']]) { const el = document.getElementById(id); el.setAttribute('class', 'zone ' + r.zones[k]); }
    $('#fitZones').innerHTML = [['Bust', r.zones.bust], ['Waist', r.zones.waist], ['Hip', r.zones.hip]].map(([n, z]) => `<li><span>${n}</span><b>${LABEL[z]}</b></li>`).join('');
    $('#fitNote').textContent = `${p.name}: ${p.fit.toLowerCase()}. We'll pre-select ${r.size} when you open it.`;
  }
  hIn.addEventListener('input', render); bIn.addEventListener('input', render);
  $$('#fitPref button').forEach(b => b.addEventListener('click', () => { pref = +b.dataset.pref; $$('#fitPref button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); render(); }));
  $$('#fitPiece button').forEach(b => b.addEventListener('click', () => { pid = b.dataset.fp; $$('#fitPiece button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); render(); }));
  render();
  return on(render);
}

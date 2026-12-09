// Shared store state + tiny event bus.
import { REGIONS } from './data.js';
const listeners = new Set();
export const state = {
  region: 'IN',
  bag: [],
  model: 'a',
  piece: 'noor',
  fitSize: { noor: 'S', kesar: 'S', neel: 'S' },
};
try {
  const r = localStorage.getItem('taravel-region');
  if (r && REGIONS[r]) state.region = r;
} catch {}
export function emit() { listeners.forEach(f => f(state)); }
export function on(f) { listeners.add(f); return () => listeners.delete(f); }
export function setRegion(r) { state.region = r; try { localStorage.setItem('taravel-region', r); } catch {} emit(); }
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export function toast(t) { const el = $('#toast'); if (!el) return; el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2600); }

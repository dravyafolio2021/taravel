// Renders public/og.png (1200x630) and public/favicon.svg. Run after public/img/hero.jpg exists.
import fs from 'node:fs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const f = p => fs.readFileSync(new URL('./node_modules/' + p, import.meta.url));
const h = (type, style, children = '', extra = {}) => ({ type, props: { style: { display: 'flex', ...style }, children, ...extra } });
const hero = 'data:image/jpeg;base64,' + fs.readFileSync(new URL('./public/img/hero.jpg', import.meta.url)).toString('base64');

const tree = h('div', { width: 1200, height: 630, background: '#F6F1E9', color: '#181512' }, [
  h('div', { flexDirection: 'column', justifyContent: 'space-between', width: 660, padding: '60px 64px' }, [
    h('div', { fontFamily: 'Bodoni', fontSize: 30, letterSpacing: 10 }, 'TARAVEL'),
    h('div', { flexDirection: 'column', gap: 22 }, [
      h('div', { fontFamily: 'Bodoni', fontSize: 74, lineHeight: 1.02, letterSpacing: -1.5, flexWrap: 'wrap' }, 'Indian craft, cut for everywhere.'),
      h('div', { fontFamily: 'Mono', fontSize: 17, letterSpacing: 2, color: '#5E554B', flexWrap: 'wrap' }, 'VIRTUAL TRY-ON · FIT FINDER · WEBGL FABRIC · SHOP THE LOOK'),
    ]),
    h('div', { fontFamily: 'Mono', fontSize: 15, letterSpacing: 3, color: '#4B3DF5' }, 'A FASHION-TECH CONCEPT BY CLARAVERSE'),
  ]),
  h('img', { width: 540, height: 630, objectFit: 'cover' }, '', { src: hero, width: 540, height: 630 }),
]);

const svg = await satori(tree, { width: 1200, height: 630, fonts: [
  { name: 'Bodoni', data: f('@fontsource/bodoni-moda/files/bodoni-moda-latin-400-normal.woff'), weight: 400, style: 'normal' },
  { name: 'Mono', data: f('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff'), weight: 500, style: 'normal' },
] });
fs.writeFileSync(new URL('./public/og.png', import.meta.url), new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng());
fs.writeFileSync(new URL('./public/favicon.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#181512"/><path d="M18 20h28v5H35v22h-6V25H18z" fill="#F6F1E9"/><rect x="18" y="50" width="28" height="3" fill="#A9864D"/></svg>\n`);
console.log('og.png and favicon.svg written');

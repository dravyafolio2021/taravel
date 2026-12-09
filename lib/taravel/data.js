// TARAVEL concept store data: products, local prices, sizes, regions.
export const REGIONS = {
  IN: { label: 'India', cur: 'INR', sym: '₹', locale: 'en-IN', sizes: 'IN', ship: 'Free delivery across India in 2 to 4 days', duties: 'Inclusive of all taxes', freeOver: 9999 },
  US: { label: 'United States', cur: 'USD', sym: '$', locale: 'en-US', sizes: 'US', ship: 'Express to the US in 4 to 6 days', duties: 'Duties and taxes included, nothing to pay on delivery', freeOver: 150 },
  EU: { label: 'Europe', cur: 'EUR', sym: '€', locale: 'en-IE', sizes: 'EU', ship: 'Express to the EU in 4 to 7 days', duties: 'VAT and duties included, nothing to pay on delivery', freeOver: 140 },
};

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const SIZE_CHART = {
  IN: ['XS (32)', 'S (34)', 'M (36)', 'L (38)', 'XL (40)', 'XXL (42)'],
  US: ['2', '4', '6', '8', '10', '12'],
  UK: ['6', '8', '10', '12', '14', '16'],
  EU: ['34', '36', '38', '40', '42', '44'],
};
// body bust in cm at the middle of each size
export const BUST = [80, 85, 90, 95, 101, 107];

export const PRODUCTS = [
  {
    id: 'noor', name: 'Noor Slip Dress', piece: 'Bias-cut slip dress', colour: 'Madder', swatch: '#8E2F25',
    fabric: 'Mulberry silk satin, woven in Varanasi', craft: '22 momme silk, cut on the bias so it falls with the body, hand-rolled hem.',
    price: { IN: 14900, US: 189, EU: 179 }, ease: 4, fit: 'Close at the bust, skims the hip',
    img: { a: '/img/a-noor.jpg', b: '/img/b-noor.jpg' }, stock: { XS: 3, S: 6, M: 2, L: 5, XL: 4, XXL: 0 },
  },
  {
    id: 'kesar', name: 'Kesar Wrap Kurta', piece: 'Chikankari wrap kurta', colour: 'Ivory', swatch: '#EDE4D6',
    fabric: 'Cotton mul with hand chikankari, embroidered in Lucknow', craft: 'Around 60 hours of shadow-work embroidery by hand on every kurta.',
    price: { IN: 8900, US: 119, EU: 109 }, ease: 10, fit: 'Relaxed through the body, ties at the waist',
    img: { a: '/img/a-kesar.jpg', b: '/img/b-kesar.jpg' }, stock: { XS: 4, S: 8, M: 7, L: 6, XL: 5, XXL: 3 },
  },
  {
    id: 'neel', name: 'Neel Co-ord', piece: 'Block-printed shirt and trouser set', colour: 'Indigo', swatch: '#22304F',
    fabric: 'Hand-block-printed linen, printed in Bagru', craft: 'Printed with 14 hand-carved teak blocks and natural indigo, one metre at a time.',
    price: { IN: 11900, US: 149, EU: 139 }, ease: 8, fit: 'Easy shirt, straight trouser with an elastic back',
    img: { a: '/img/a-neel.jpg', b: '/img/b-neel.jpg' }, stock: { XS: 2, S: 5, M: 9, L: 4, XL: 0, XXL: 2 },
  },
];

export const LOOK = [
  { id: 'neel', x: 56, y: 33, label: 'Neel Co-ord' },
  { id: 'hoops', x: 45.5, y: 14.5, label: 'Zari Hoops', price: { IN: 3400, US: 45, EU: 42 }, piece: 'Gold-plated silver hoops' },
  { id: 'tote', x: 34, y: 44, label: 'Bagru Tote', price: { IN: 2900, US: 39, EU: 36 }, piece: 'Block-printed canvas tote' },
];

export const MODELS = {
  a: { name: 'Anaya', note: '165 cm · wears S (IN 34) · slim build' },
  b: { name: 'Zara', note: '172 cm · wears XL (IN 40) · curvy build' },
};

export function money(n, region) {
  const r = REGIONS[region];
  return new Intl.NumberFormat(r.locale, { style: 'currency', currency: r.cur, maximumFractionDigits: 0 }).format(n);
}

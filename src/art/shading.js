// Ortak ışıklandırma: sahnelerdeki düz renkli şekilleri, soldan üstten gelen ışığa göre
// hacimli renk geçişlerine çevirir ve siyah konturları şeklin kendi renginin koyusuna yaklaştırır.
import { INK, shade } from './avatar.js';

let store = [];
// Karakter çizimleri kendi gölgelerini taşır; bu adımdan geçmesin diye saklanır.
export function protect(svg) { store.push(svg); return `\u0001${store.length - 1}\u0002`; }
export function release(svg) {
  const out = svg.replace(/\u0001(\d+)\u0002/g, (_, i) => store[i]);
  store = [];
  return out;
}

const mix = (a, b, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
};

const lum = (h) => [1, 3, 5].reduce((t, i) => t + parseInt(h.slice(i, i + 2), 16), 0);

export function volume(svg, n) {
  const grads = new Map(), smoke = new Set();
  const softInk = '#2b1b16';
  const out = svg.replace(/<(path|rect|ellipse|circle)\b[^>]*>/g, (tag) => {
    if (tag.includes('data-flat')) return tag;
    const m = tag.match(/ fill="(#[0-9a-fA-F]{6})"/);
    if (!m) return tag;
    const c = m[1].toLowerCase();
    if (c === INK) return tag;
    // Güneş ve ay ışık kaynağıdır: gölge almaz, konturu olmaz.
    if (/^<circle/.test(tag) && lum(c) > 690 && Number((tag.match(/ r="([\d.]+)"/) || [])[1]) >= 30) return tag.replace(/ stroke="[^"]*"/, '');
    if (tag.includes('a-smoke')) { smoke.add(c); return tag.replace(m[0], ` fill="url(#s${n}_${c.slice(1)})"`).replace(/ stroke="[^"]*"/, '').replace('/>', ' stroke="none"/>'); }
    if (!grads.has(c)) grads.set(c, `v${n}_${grads.size}`);
    return tag.replace(m[0], ` fill="url(#${grads.get(c)})"`).replace(`stroke="${INK}"`, `stroke="${mix(c, INK, 0.74)}"`);
  }).replaceAll(`stroke="${INK}"`, `stroke="${softInk}"`);
  let defs = '';
  for (const [c, id] of grads) {
    defs += `<linearGradient id="${id}" x1=".15" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${mix(c, '#fff1d6', 0.2)}"/><stop offset=".42" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, '#1a1026', 0.3)}"/></linearGradient>`;
  }
  for (const c of smoke) defs += `<radialGradient id="s${n}_${c.slice(1)}"><stop offset="0" stop-color="${c}" stop-opacity=".8"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  return `<defs>${defs}</defs>${out}`;
}

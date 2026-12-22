// Sonsuz Yol sahneleri. Anahtar sayı taşır: 'catal-7-12' = Bizans ve Kalkınma yılları kapıları.
import { SCENES, FOCUS, light, haze, rnd, stars, vignette, texture, rock, shadow, fire, shade } from './scenes.js';
import { ridge, shelf, lamp, moon, person } from './scenes3.js';
import { kisi, room, masa } from './scenes4.js';

const F = 'data-flat="1"', f = (n) => n.toFixed(1);
const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
// Her çağın kapıdan görünen göğü [üst, alt, güneş] ve silueti (200x150 kutu, taban y=0, orta x=0)
const GOK = [0, ['#5a2a4a', '#f09a4a'], ['#c8783a', '#fbdc92'], ['#3a5a8a', '#f2c884'], ['#1f6a78', '#c8e6c0'], ['#4a3078', '#e88a7a'], ['#3a78b8', '#dff0ea'], ['#50205a', '#f0b04a'], ['#1c6a72', '#f2dc9a'], ['#8a3a5a', '#ffc8a0'], ['#4a4a52', '#d8a070'], ['#a8342a', '#fbe4b8'], ['#a8582a', '#ffe09a'], ['#1c3a78', '#7ad0f0'], ['#1a5a6a', '#b0ffe0']];
const T = (x, h, w) => `M${x - w / 2} 0 V${-h} H${x - w * 1.15} V${-h - w * 0.5} H${x + w * 1.15} V${-h} H${x + w / 2} V0Z `;
const SIL = [0,
  T(-48, 62, 17) + T(0, 92, 21) + T(46, 66, 17) + 'M-90 0 v-14 q90 -10 180 0 v14Z',
  'M-92 0 V-40 H-56 V-58 H-22 V-42 H-6 V-74 H34 V-52 H58 V-36 H92 V0Z M-46 -58 l8 -26 h4 l-8 26Z M12 -74 l8 -26 h4 l-8 26Z',
  'M-92 0 V-46 H-40 V-66 H-22 V-46 H22 V-66 H40 V-46 H92 V0Z M-18 0 V-26 Q0 -44 18 -26 V0Z M-86 -46 v-9 h10 v9Z M-66 -46 v-9 h10 v9Z M56 -46 v-9 h10 v9Z M76 -46 v-9 h10 v9Z',
  'M-92 0 V-60 H-50 V-88 H-22 V-52 Q0 -84 22 -52 V-88 H50 V-60 H92 V0Z M-50 -88 v-9 h9 v9Z M-31 -88 v-9 h9 v9Z M22 -88 v-9 h9 v9Z M41 -88 v-9 h9 v9Z',
  'M-92 0 L-70 -44 L-30 -58 L-10 -82 H46 L62 -50 L92 -26 V0Z M-8 -82 v-16 h12 v8 h10 v-8 h12 v8 h10 v-8 h10 v16Z',
  'M-82 0 V-10 H82 V0Z M-72 -10 V-60 H-62 V-10Z M-46 -10 V-60 H-36 V-10Z M-20 -10 V-60 H-10 V-10Z M10 -10 V-60 H20 V-10Z M36 -10 V-60 H46 V-10Z M62 -10 V-60 H72 V-10Z M-80 -60 H80 V-68 L0 -100 L-80 -68Z',
  'M-90 0 V-40 H-66 Q-62 -62 -42 -62 Q-34 -102 0 -104 Q34 -102 42 -62 Q62 -62 66 -40 H90 V0Z M-2 -102 v-20 h4 v20Z M-7 -116 h14 v4 h-14Z',
  'M-86 0 V-46 H-34 V0Z M-20 0 V-62 L6 -106 L32 -62 V0Z M48 0 V-86 L54 -96 L60 -86 V0Z M-78 -46 L-60 -64 L-42 -46Z',
  'M-60 0 V-40 H-40 Q-36 -84 0 -88 Q36 -84 40 -40 H60 V0Z M-78 0 V-112 L-73 -128 L-68 -112 V0Z M68 0 V-112 L73 -128 L78 -112 V0Z',
  'M-90 0 V-44 L-64 -58 V-44 L-38 -58 V-44 L-12 -58 V-44 H10 V0Z M22 0 L28 -104 H44 L50 0Z M60 0 L65 -84 H77 L82 0Z',
  'M-92 0 V-34 H-60 V-50 H-24 V-34 H-14 V-92 L0 -112 L14 -92 V-34 H26 V-54 H58 V-34 H92 V0Z',
  'M-96 -22 H96 V-14 H-96Z M-58 0 V-100 H-50 V0Z M50 0 V-100 H58 V0Z M-96 -30 Q-70 -50 -54 -98 Q0 -6 54 -98 Q70 -50 96 -30 V-26 Q68 -44 54 -88 Q0 4 -54 -88 Q-68 -44 -96 -26Z',
  'M-88 0 V-70 H-60 V0Z M-54 0 V-104 H-30 V0Z M-24 0 V-60 H4 V0Z M10 0 V-120 L22 -132 L34 -120 V0Z M40 0 V-82 H64 V0Z M70 0 V-50 H92 V0Z',
  'M-84 0 V-92 Q-68 -120 -52 -92 V0Z M-40 0 V-60 H-16 V0Z M-6 0 Q-14 -90 12 -138 Q38 -90 30 0Z M42 0 V-74 Q58 -96 74 -74 V0Z',
];
// Zaman kapısı: iki dikili taş, bir lento, içinde başka bir çağın göğü
function kapi(x, y, s, era, i = 0) {
  const [a, b] = GOK[era], id = `kp${era}_${i}_${Math.round(x)}`, r = rnd(era * 7 + i), tas = '#6a6078';
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><clipPath id="${id}c"><path d="M-64 0 V-196 H64 V0Z"/></clipPath></defs>
    <g transform="translate(${x} ${y}) scale(${s})">${light(0, -90, 190, b, 0.55)}
    <g clip-path="url(#${id}c)"><rect x="-70" y="-200" width="140" height="204" fill="url(#${id})" ${F}/><circle cx="${era % 2 ? 24 : -22}" cy="-112" r="19" fill="#fffbe6" opacity=".92" ${F}/><g transform="translate(0 -14) scale(.72 .95)"><path d="${SIL[era]}" fill="${shade(a, -0.55)}" ${F}/></g>${era >= 9 ? many(9, (k) => `<rect x="${f(-52 + r() * 100)}" y="${f(-22 - r() * 34)}" width="3.4" height="4.6" fill="#ffdf8a" ${F}/>`) : ''}<path d="M-70 -16 Q0 -26 70 -16 V4 H-70Z" fill="${shade(a, -0.62)}" ${F}/><path class="a-shimmer" d="M-64 -196 L-20 -196 L-58 0 H-64Z M10 -196 H26 L-10 0 H-26Z" fill="#fff" opacity=".1" ${F}/></g>
    <path d="M-92 4 L-86 -204 L-60 -208 L-58 4Z M92 4 L87 -206 L60 -202 L58 4Z" fill="${tas}"/><path d="M-106 -200 L-100 -238 L98 -244 L108 -204 L60 -197 L-58 -199Z" fill="${shade(tas, 0.1)}"/>
    <path d="M-80 -150 l12 -4 M-78 -96 l14 3 M76 -160 l-12 5 M80 -70 l-15 -3 M-40 -214 l6 -14 M34 -212 l-5 -16" stroke="${shade(tas, -0.45)}" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="${b}" ${F} opacity=".9">${many(Math.min(era, 14), (k) => `<rect x="${f(-era * 5 / 2 * 1.6 + k * 8 + 2)}" y="-226" width="3.4" height="12"/>`)}</g></g>`;
}
const GECE = (ust, orta, alt) => `<defs><linearGradient id="yg${ust.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ust}"/><stop offset=".28" stop-color="${orta}"/><stop offset=".46" stop-color="${alt}"/></linearGradient></defs><rect width="1000" height="1000" fill="url(#yg${ust.slice(1)})" ${F}/>`;
const zemin = (y, c) => `<path d="M-10 ${y} Q300 ${y - 14} 520 ${y} T1010 ${y - 6} V1000 H-10Z" fill="${c}"/>${texture(120, y + 20, 880, 990, 46, shade(c, -0.3), 9)}`;
// Daralan yol: tabandan (x0,1000,w0) kapıya (x1,y1,w1)
const serit = (x0, w0, x1, y1, w1, c) => `<path d="M${x0 - w0} 1000 C${x0 - w0 * 0.7} 760 ${x1 - w1 * 1.6} 640 ${x1 - w1} ${y1} H${x1 + w1} C${x1 + w1 * 1.6} 640 ${x0 + w0 * 0.7} 760 ${x0 + w0} 1000Z" fill="${c}"/>`;
const yildizli = (n, s) => `<g fill="#fff4dc">${stars(n, s, 300)}</g>`;

Object.assign(FOCUS, { catal: [500, 368, 1000], yolcu: [500, 400, 1000], ucates: [500, 400, 1000], menzil: [500, 400, 1000], catlak: [500, 400, 1000], konak: [500, 400, 1000], bekci: [500, 400, 1000] });
Object.assign(SCENES, {
  catal(av, a) {
    const e = a.length ? a : [1, 14], X = e.length > 2 ? [342, 500, 658] : [376, 624], s = e.length > 2 ? 0.64 : 0.96, y = e.length > 2 ? [452, 424, 452] : [456, 456];
    return `${GECE('#120e30', '#3a2a66', '#8a5a86')}${yildizli(60, 3)}${ridge(352, 34, 5, '#3f3266')}${haze(300, 400, '#c890a8', 0.45)}${ridge(392, 16, 9, '#33284f')}${zemin(424, '#3d3150')}
      ${e.map((k, i) => serit(500 + (i - (e.length - 1) / 2) * 60, 120, X[i], y[i], 34 * s, '#8a7488')).join('')}${rock(500, 566, 0.5, '#5a4e6a')}<path d="M494 560 V470" stroke="#4a3426" stroke-width="11"/>${e.length === 2 ? `<path d="M494 476 L436 484 L424 472 L436 460 L494 456Z M500 500 L556 506 L568 494 L556 482 L500 480Z" fill="#a87a4a"/>` : ''}
      ${e.map((k, i) => kapi(X[i], y[i], s, k, i)).join('')}${haze(440, 560, '#a88ac0', 0.22)}${vignette(0.4)}`;
  },
  // Başka çağdan gelen yolcu: ardında henüz kapanmamış kapısı
  yolcu(av, [d = 3, seed = 5, satici = 0]) {
    return `${GECE('#1b1638', '#4a3a72', '#c08a86')}${yildizli(40, 6)}${ridge(360, 30, 8, '#4c3c68')}${haze(310, 410, '#e8b0a0', 0.5)}${ridge(398, 14, 3, '#3d3052')}${zemin(430, '#4a3c52')}${serit(480, 210, 398, 442, 30, '#957e86')}
      ${kapi(392, 448, 0.92, d)}
      ${kisi(588, 566, 1.02, seed, d, true)}${satici ? masa(478, 548, 226, 78, '#7a5030', '#8a3a4a') : many(8, (i) => rock(470 + i * 36, 596 + (i % 2) * 10, 0.5 + (i % 3) * 0.1, ['#7a6c80', '#6a5e74', '#847688'][i % 3]))}${vignette(0.36)}`;
  },
  // Üç çağ, tek ateş
  ucates(av, [a = 1, b = 7, c = 13, seed = 4]) {
    return `${GECE('#0c0a22', '#261c48', '#4a2f58')}${yildizli(90, 2)}${moon(640, 214, 26)}${ridge(380, 26, 6, '#2a2142')}${zemin(420, '#33263c')}${kapi(342, 420, 0.4, a)}${kapi(500, 408, 0.4, b, 1)}${kapi(658, 420, 0.4, c, 2)}${light(500, 540, 330, '#ff9a4a', 0.6)}
      ${kisi(366, 552, 0.86, seed, a)}${kisi(500, 520, 0.8, seed + 11, b)}${kisi(634, 552, 0.86, seed + 23, c, true)}${[366, 500, 634].map((x, i) => many(4, (j) => rock(x - 54 + j * 36, (i === 1 ? 534 : 566) + (j % 2) * 6, 0.5, ['#5e4a5a', '#6e5866', '#52404e'][(i + j) % 3]))).join('')}<ellipse cx="500" cy="602" rx="230" ry="42" fill="#2a1e30"/>${many(9, (i) => rock(392 + i * 27, 598 + Math.abs(i - 4) * -4 + 14, 0.32, '#6a5a68'))}${fire(500, 616, 0.56)}${vignette(0.45)}`;
  },
  menzil() {
    return `${GECE('#2a2450', '#a8607a', '#f8c890')}${light(500, 372, 260, '#fff0c0', 0.8)}<circle cx="500" cy="372" r="42" fill="#fff6da" ${F}/>${ridge(374, 26, 4, '#7a4f6e')}${haze(320, 420, '#ffd8a8', 0.6)}${ridge(404, 12, 7, '#5f4258')}${zemin(430, '#6b4a4e')}${serit(500, 230, 500, 436, 18, '#b08a7e')}
      ${shadow(500, 566, 150, 0.4)}<path d="M428 566 L438 214 Q498 176 560 210 L574 566Z" fill="#8d8294"/><path d="M560 210 L574 566 H536 L530 196Z" fill="#6a6074"/><g stroke="#4a4256" stroke-width="5" stroke-linecap="round" fill="none"><path d="M470 270 v26 M484 270 v26 M498 270 v26 M512 270 v26 M464 298 l54 -30 M470 322 v26 M484 322 v26 M498 322 v26"/><path d="M466 392 q32 -34 62 0 q-30 34 -62 0Z M470 440 l12 -14 12 14 12 -14 12 14"/></g>
      <g transform="translate(404 570)"><path d="M-30 6 q-6 -44 18 -48 h20 q24 6 18 48Z" fill="#a86a3a"/><path d="M-14 -40 q12 -12 24 0" stroke="#5a3420" stroke-width="6" fill="none"/></g><g transform="translate(604 574)"><path d="M-34 2 h58 q16 0 14 -14 l-26 -8 -6 -22 h-34Z" fill="#7a4a2c"/><path d="M-30 -30 h32 M-30 -20 h34" stroke="#d8b080" stroke-width="3"/></g><path d="M330 580 q26 -30 60 -4 q-28 24 -60 4Z" fill="#c8a03a"/><path d="M640 596 l54 -10" stroke="#c8a878" stroke-width="10" stroke-linecap="round"/>${vignette(0.32)}`;
  },
  catlak() {
    const y = 'M520 420 L486 452 L528 484 L470 524 L520 566 L446 626 L512 690 L420 790 L470 1000 H600 L540 800 L590 690 L548 628 L588 566 L544 520 L574 482 L540 448 L556 420Z';
    const nes = [['M-26 10 L-8 -34 L14 -42 L30 -26 L18 -4 L-14 16Z M-2 4 l10 60 h-12 l-10 -56Z', '#9a94a4', 372, 500, 1.1], ['M-36 -26 h72 q6 0 6 6 v40 q0 6 -6 6 h-72 q-6 0 -6 -6 v-40 q0 -6 6 -6Z', '#a8583a', 652, 470, 1], ['M-12 -50 h24 v10 q26 12 22 46 q-6 34 -34 40 q-28 -6 -34 -40 q-4 -34 22 -46Z', '#c8803a', 640, 584, 0.9]];
    return `${GECE('#101a38', '#3a3a78', '#a06a9a')}${yildizli(60, 5)}${ridge(370, 30, 12, '#3a2f5e')}${haze(320, 420, '#c898c8', 0.4)}${zemin(418, '#4a3a58')}${light(520, 560, 300, '#7ae8ff', 0.55)}<path d="${y}" fill="#1e5a8a" stroke="#241a34" stroke-width="12" stroke-linejoin="round" ${F}/><path d="${y}" fill="#9af0ff" transform="translate(262 0) scale(.5 1)" ${F}/>
      ${nes.map(([d, c, x, yy, s], i) => `<ellipse cx="${x}" cy="${yy + 66 * s}" rx="${44 * s}" ry="8" fill="#000" opacity=".3" ${F}/><g class="a-bob" style="animation-delay:-${i * 0.7}s"><g transform="translate(${x} ${yy}) scale(${s})"><path d="${d}" fill="${c}"/>${i === 1 ? `<circle cx="-18" cy="0" r="15" fill="#3a2420"/><path d="M6 -14 h26 M6 -4 h26 M6 6 h26" stroke="#f2d8a0" stroke-width="4"/><path d="M26 -28 l16 -26" stroke="#c8c8d0" stroke-width="3"/>` : ''}</g></g>`).join('')}<g class="a-bob"><g transform="translate(410 616)"><circle r="26" fill="#c89a3a"/><circle r="17" fill="#e8c468"/></g></g>${vignette(0.38)}`;
  },
  konak(av, [era = 8, seed = 3]) {
    return `${room('#b08458', '#7a5234')}${shelf(352, 226, 118, 3, 4)}${shelf(530, 226, 118, 6, 4)}<path d="M452 470 V286 Q500 232 548 286 V470Z" fill="#6a4a38"/><path d="M468 470 V300 Q500 262 532 300 V470Z" fill="#1c1210"/>${light(500, 430, 250, '#ff9a48', 0.6)}${fire(500, 466, 0.42)}<path d="M486 384 h28 l6 24 q-20 14 -40 0Z" fill="#3a3236"/><path d="M500 300 V384" stroke="#2a2226" stroke-width="4"/>${lamp(398, 176, 0.8)}${lamp(602, 176, 0.8)}
      ${kisi(402, 548, 0.9, seed, 8, false, 'e')}${kisi(610, 552, 0.86, seed + 5, era, true)}${masa(328, 540, 344, 84, '#8a5a36')}<g transform="translate(470 520)"><path d="M-34 0 q0 26 34 26 q34 0 34 -26Z" fill="#c8b8a0"/><ellipse rx="34" ry="8" fill="#e09a4a"/></g><path d="M536 540 q-4 -34 22 -38 h18 q24 6 18 38Z" fill="#8a3a4a"/><path d="M548 502 q12 -12 22 0" stroke="#e8c468" stroke-width="5" fill="none"/>${many(3, (i) => `<path class="a-smoke" style="animation-delay:-${i}s" d="M${460 + i * 10} 506 q8 -14 0 -26" stroke="#fff" stroke-opacity=".4" stroke-width="4" fill="none"/>`)}${vignette(0.4)}`;
  },
  bekci(av, [a = 5, b = 9]) {
    return `${GECE('#0e1530', '#2c4a72', '#c89a7a')}${yildizli(50, 7)}${ridge(356, 34, 3, '#34466a')}${haze(310, 410, '#f0c0a0', 0.4)}${zemin(424, '#3c4458')}${serit(500, 240, 500, 430, 26, '#8a8a94')}${kapi(500, 442, 1.1, b)}${kapi(312, 436, 0.5, a, 1)}
      ${person(500, 574, 1.55, { tarz: 'uzun', cloth: '#2c3a5a', sac: 'sakal', hair: '#e8e4dc', staff: true })}${vignette(0.4)}`;
  },
});

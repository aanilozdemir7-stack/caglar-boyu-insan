// Yeniden çizilen sahneler: 1. çağ (Göbeklitepe) ve açılış panoraması.
// Kompozisyon kuralı: önemli her şey x 280-720, y 120-520 arasında durur;
// altı yazıya, ellere ve seçimlere kalır.
import { SCENES, FOCUS, sky, light, haze, rnd, stars, vignette, texture, rock, shadow, fire, pillar, shade, gazelle, wheat, cloud, avatarParts, viewBand } from './scenes.js';
import { protect } from './shading.js';
import { DEFAULT_AVATAR } from './avatar.js';

const f = (n) => n.toFixed(1);
let cid = 0;

// ---------- Yapı taşları ----------
// Gürültüyle üretilen sırt çizgisi; rough arttıkça kayalıklaşır.
export function ridge(y, amp, seed, fill, { rough = 0.25, x0 = -10, x1 = 1010, bottom = 1000, rim = 0.35, scrub = 0 } = {}) {
  const r = rnd(seed), p1 = r() * 6, p2 = r() * 6, p3 = r() * 6;
  const at = (x) => y + amp * (Math.sin(x / 170 + p1) * 0.55 + Math.sin(x / 71 + p2) * 0.28 + Math.sin(x / 31 + p3) * rough * 0.5);
  let d = `M${x0} ${bottom} L${x0} ${f(at(x0))}`, top = `M${x0} ${f(at(x0) + 4)}`, bushes = '';
  for (let x = x0; x <= x1; x += 14) {
    const v = at(x) + (r() - 0.5) * amp * rough * 0.5;
    d += ` L${x} ${f(v)}`; top += ` L${x} ${f(v + 4)}`;
    if (scrub && r() < scrub) { const k = 3 + r() * 6; bushes += `<path d="M${f(x - k * 1.6)} ${f(v + 2)} q${f(k * 0.4)} ${f(-k * 1.5)} ${f(k * 1.6)} ${f(-k * 1.4)} q${f(k * 1.3)} 0 ${f(k * 1.6)} ${f(k * 1.4)}Z"/>`; }
  }
  return `${bushes ? `<g fill="${shade(fill, -0.3)}">${bushes}</g>` : ''}<path d="${d} L${x1} ${bottom}Z" fill="${fill}"/><path d="${top}" fill="none" stroke="${shade(fill, 0.45)}" stroke-width="3.5" opacity="${rim}"/>`;
}

// Kuru taş duvar (sütunların arasındaki çevre duvarı)
export function drywall(x0, x1, y, h, seed, c, lit = '#ffb464', litOp = 0) {
  const r = rnd(seed); let s = `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${h}" fill="${shade(c, -0.55)}" data-flat="1"/>`;
  const rows = Math.max(2, Math.round(h / 17));
  for (let j = 0; j < rows; j++) {
    let x = x0 - r() * 16; const rh = h / rows, yy = y + j * rh;
    while (x < x1) {
      const w = 20 + r() * 32, X = Math.max(x0, x), W = Math.min(x1, x + w) - X;
      if (W > 5) s += `<rect x="${f(X + 1)}" y="${f(yy + 1 + r() * 2)}" width="${f(W - 2)}" height="${f(rh - 2.5)}" rx="4" fill="${shade(c, (Math.floor(r() * 5) - 2) * 0.07)}"/>`;
      x += w;
    }
  }
  if (litOp) s += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${h}" fill="${lit}" opacity="${litOp}" data-flat="1"/>`;
  return s;
}

// Yapraklı ağaç: ışık alan öbekler
export function tree(x, y, s, c, trunk = '#3a2a1e', seed = 1) {
  const r = rnd(seed); let a = '', b = '';
  for (let i = 0; i < 15; i++) {
    const t = r() * 6.28, k = Math.sqrt(r()), cx = Math.cos(t) * 62 * k, cy = -150 + Math.sin(t) * 46 * k, R = 24 + r() * 18;
    a += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}"/>`;
    if (cy < -146) b += `<circle cx="${f(cx - 6)}" cy="${f(cy - 8)}" r="${f(R * 0.62)}"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="a-sway"><path d="M-9 4 Q-4 -50 -12 -100 L-44 -140 L-36 -144 L-6 -112 L-2 -160 L8 -160 L8 -108 L36 -146 L44 -140 L12 -92 Q6 -40 12 4Z" fill="${trunk}"/><g fill="${shade(c, -0.25)}">${a}</g><g fill="${shade(c, 0.12)}" opacity=".9">${b}</g></g></g>`;
}

// Tam boy insan. poz: 'otur' | 'ayakta' | 'yuru' | 'nisan' (yay) | 'vur' (alet kaldırmış)
export function person(x, y, s, { poz = 'ayakta', cloth = '#7a5636', skin = '#b07548', hair = '#1d1512', flip = false, rim = '', rimOp = 0.8, sac = 'kisa', staff = false, spear = false, tarz = 'tunik' } = {}) {
  const dk = shade(cloth, -0.3), sk = shade(skin, -0.25), o = shade(cloth, -0.65);
  const head = (hx, hy) => `<path d="M${hx - 5} ${hy + 8} h11 v12 h-11Z" fill="${sk}"/><ellipse cx="${hx + 1}" cy="${hy}" rx="13" ry="15.5" fill="${skin}"/>
    <path d="M${hx + 13} ${hy - 1} q5 4 1 6" fill="${skin}"/>
    ${sac === 'uzun' ? `<path d="M${hx + 9} ${hy - 11} Q${hx + 2} ${hy - 23} ${hx - 9} ${hy - 15} Q${hx - 19} ${hy - 4} ${hx - 17} ${hy + 26} Q${hx - 8} ${hy + 30} ${hx - 4} ${hy + 20} Q${hx - 8} ${hy + 4} ${hx - 1} ${hy - 6}Z" fill="${hair}"/>`
      : sac === 'sakal' ? `<path d="M${hx + 11} ${hy - 9} Q${hx + 2} ${hy - 22} ${hx - 10} ${hy - 13} Q${hx - 16} ${hy - 2} ${hx - 11} ${hy + 8} L${hx - 4} ${hy + 5} L${hx - 1} ${hy - 6}Z M${hx - 4} ${hy + 6} Q${hx + 5} ${hy + 8} ${hx + 13} ${hy + 5} Q${hx + 13} ${hy + 20} ${hx + 5} ${hy + 25} Q${hx - 4} ${hy + 18} ${hx - 4} ${hy + 6}Z" fill="${hair}"/>`
      : `<path d="M${hx + 12} ${hy - 9} Q${hx + 4} ${hy - 23} ${hx - 9} ${hy - 15} Q${hx - 17} ${hy - 5} ${hx - 12} ${hy + 8} L${hx - 5} ${hy + 4} L${hx - 1} ${hy - 6}Z" fill="${hair}"/>`}
    <circle cx="${hx + 7}" cy="${hy - 1}" r="1.7" fill="#17100c" data-flat="1"/>`;
  let g = '';
  if (poz === 'otur') {
    g = `<path d="M-40 0 Q-46 -46 -26 -72 Q-14 -86 4 -82 Q22 -76 24 -50 L30 -34 Q54 -44 60 -30 L56 0Z" fill="${cloth}" stroke="${o}" stroke-width="2.5"/>
      <path d="M8 -4 Q14 -38 40 -40 Q58 -38 58 -22 L56 0Z" fill="${dk}"/><path d="M-26 -62 Q-34 -30 -30 -4 M-10 -40 Q-14 -20 -8 -4" fill="none" stroke="${dk}" stroke-width="3"/>
      <path d="M2 -64 Q20 -44 48 -46" fill="none" stroke="${o}" stroke-width="13" stroke-linecap="round"/><path d="M2 -64 Q20 -44 48 -46" fill="none" stroke="${skin}" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="-46" r="5.5" fill="${skin}"/>
      ${head(2, -100)}${rim ? `<path d="M15 -108 Q17 -98 14 -90 M24 -60 L30 -36 Q52 -46 59 -30" fill="none" stroke="${rim}" stroke-width="3.4" stroke-linecap="round" opacity="${rimOp}"/>` : ''}`;
  } else {
    const legs = poz === 'yuru' ? `<path d="M-6 -62 Q-14 -34 -28 -4" /><path d="M8 -62 Q20 -36 18 -2"/>` : poz === 'nisan' ? `<path d="M-8 -62 L-26 -2"/><path d="M8 -62 L24 -34 L22 -2"/>` : `<path d="M-9 -62 L-11 -2"/><path d="M9 -62 L11 -2"/>`;
    const arms = poz === 'nisan' ? `<path d="M2 -118 L44 -122"/><path d="M-4 -116 L-26 -124 L-4 -124"/>` : poz === 'vur' ? `<path d="M6 -116 L30 -134 L42 -112"/><path d="M-6 -114 L20 -108 L40 -104"/>` : staff || spear ? `<path d="M10 -114 Q26 -94 32 -92"/><path d="M-14 -114 Q-24 -92 -20 -68"/>` : `<path d="M14 -114 Q24 -92 18 -68"/><path d="M-14 -114 Q-24 -92 -18 -68"/>`;
    const modern = tarz === 'modern', uzun = tarz === 'uzun', kol = modern || uzun ? cloth : skin;
    const pant = shade(cloth, -0.5);
    g = `<g fill="none" stroke="${modern ? pant : uzun ? dk : sk}" stroke-width="${modern ? 14 : 10}" stroke-linecap="round">${legs}</g>${modern || uzun ? `<path d="M-19 0 q0 -9 11 -9 h6 v11 h-17Z M3 0 q0 -9 11 -9 q12 2 13 9 v2 h-24Z" fill="#1e1614"/>` : ''}
      ${uzun ? `<path d="M-24 -66 Q-30 -30 -32 -8 Q0 2 32 -8 Q30 -36 25 -66Z" fill="${cloth}" stroke="${o}" stroke-width="2.5"/><path d="M-10 -60 Q-14 -30 -13 -6 M8 -60 Q14 -30 14 -6" stroke="${dk}" stroke-width="3" fill="none"/>` : ''}
      <path d="M-18 -122 Q0 -130 18 -122 Q24 -84 26 -44 Q12 -36 0 -42 Q-14 -34 -27 -46 Q-24 -88 -18 -122Z" fill="${cloth}" stroke="${o}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-18 -122 L20 -76 M-22 -78 H23" fill="none" stroke="${dk}" stroke-width="4"/><path d="M8 -124 L18 -122 Q24 -84 26 -44 L12 -40Z" fill="${dk}" opacity=".6"/>
      <g fill="none" stroke="${o}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">${arms}</g><g fill="none" stroke="${kol}" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round">${arms}</g>${kol === skin || poz !== 'ayakta' ? '' : `<circle cx="-18" cy="-66" r="5" fill="${skin}"/>${staff || spear ? `<circle cx="33" cy="-92" r="5" fill="${skin}"/>` : `<circle cx="18" cy="-66" r="5" fill="${skin}"/>`}`}${modern ? `<path d="M-6 -124 L1 -108 L8 -124Z" fill="#f2ece0"/><path d="M1 -108 V-46" stroke="${dk}" stroke-width="2.5"/>` : ''}
      ${head(1, -146)}
      ${poz === 'nisan' ? `<path d="M44 -164 Q66 -122 44 -80 M44 -164 L-4 -124 L44 -80" fill="none" stroke="#3a2415" stroke-width="3.4"/><path d="M-6 -124 L62 -122" stroke="#d8c8a0" stroke-width="2.6"/>` : ''}
      ${poz === 'vur' ? `<path d="M34 -104 L54 -108" stroke="#2a2622" stroke-width="7" stroke-linecap="round"/><path d="M40 -112 L52 -138" stroke="#5a3a22" stroke-width="5"/><path d="M42 -146 l22 8 l-5 12 l-22 -8Z" fill="#6f665c"/>` : ''}
      ${staff ? `<path d="M34 6 Q30 -80 36 -160 q8 -14 14 -2" fill="none" stroke="#4a301c" stroke-width="5.5" stroke-linecap="round"/>` : ''}${spear ? `<path d="M32 6 L40 -190" stroke="#4a301c" stroke-width="4.5"/><path d="M34 -186 L41 -216 L47 -186Z" fill="#23202a"/>` : ''}
      ${rim ? `<path d="M14 -154 Q17 -144 13 -134 M19 -120 Q25 -84 27 -46" fill="none" stroke="${rim}" stroke-width="3.2" stroke-linecap="round" opacity="${rimOp}"/>` : ''}`;
  }
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${g}</g>`;
}

// Yüzü görünen, adı olan karakterler (hep aynı görünürler)
export const KISI = {
  ana: { ...DEFAULT_AVATAR, skin: 5, face: 'uzun', hair: 'orgu', hairColor: 9, eyes: 'cekik', mouth: 'duz', mark: 'ben', paint: 'alin', jewel: 'kemik' },
  kaya: { ...DEFAULT_AVATAR, skin: 6, face: 'koseli', hair: 'daginik', hairColor: 8, beard: 'uzun', brows: 'kalin', nose: 'genis', mouth: 'duz' },
  kartal: { ...DEFAULT_AVATAR, skin: 5, face: 'koseli', hair: 'uzun', hairColor: 0, brows: 'catik', nose: 'kemerli', mouth: 'ciddi', paint: 'okra', jewel: 'tuy', mark: 'yara' },
};
export function bust(x, y, s, av, flip = false, era = 1) {
  return `<g class="a-breath"><g transform="translate(${x - 100 * s * (flip ? -1 : 1)} ${y - 222 * s}) scale(${flip ? -s : s} ${s})">${protect(avatarParts({ ...DEFAULT_AVATAR, ...av }, era))}</g></g>`;
}

export const crackle = (x, y, w, h, n, seed, c) => { const r = rnd(seed); let d = ''; for (let i = 0; i < n; i++) { let X = x + r() * w, Y = y + r() * h; d += `M${f(X)} ${f(Y)}`; for (let k = 0; k < 3; k++) { X += (r() - 0.5) * 22; Y += 6 + r() * 14; d += ` L${f(X)} ${f(Y)}`; } } return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" opacity=".6"/>`; };

export const moon = (x, y, r) => `${light(x, y, r * 5, '#cfd8ff', 0.3)}<circle cx="${x}" cy="${y}" r="${r}" fill="#f4edd2"/><g fill="#d8cfae" opacity=".7"><circle cx="${x - r * 0.3}" cy="${y - r * 0.2}" r="${r * 0.2}"/><circle cx="${x + r * 0.34}" cy="${y + r * 0.3}" r="${r * 0.14}"/><circle cx="${x + r * 0.1}" cy="${y - r * 0.5}" r="${r * 0.1}"/></g>`;

export function galaxy(seed = 4) {
  const r = rnd(seed); let s = '';
  for (let i = 0; i < 150; i++) { const t = r(), x = 200 + t * 640 + (r() - 0.5) * 120, y = 330 - t * 330 + (r() - 0.5) * 110; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(0.5 + r() * 1.3)}"/>`; }
  return `<path d="M120 420 Q420 250 760 -40 L920 -40 Q600 260 220 470Z" fill="#8f86d8" opacity=".12" data-flat="1"/><path d="M200 400 Q460 230 790 -40 L850 -40 Q560 230 260 420Z" fill="#d8c8f0" opacity=".1" data-flat="1"/><g fill="#efe8ff" opacity=".75" data-flat="1">${s}</g>`;
}

// ---------- ÇAĞ 1 ----------
const enclosureNight = () => `
  ${drywall(150, 850, 372, 66, 31, '#6b5a4c', '#ff9a45', 0.16)}
  ${pillar(205, 452, 170, 50, '#83705a', { relief: 'yilan', side: 'left' })}${pillar(795, 452, 170, 50, '#83705a', { relief: 'akbaba' })}
  ${pillar(345, 462, 232, 62, '#a58a68', { relief: 'tilki', side: 'left' })}${pillar(655, 462, 236, 62, '#a58a68', { relief: 'domuz' })}`;

SCENES.gece_ates = () => `
  ${sky('#070b26', '#1b1a48', '#4a2c58')}${galaxy()}${stars(46, 3, 330)}${moon(610, 128, 30)}
  ${ridge(352, 26, 12, '#2c2850', { rim: 0.2 })}${haze(300, 420, '#6a4a7a', 0.5)}
  <g fill="#ffb45a" data-flat="1">${[[300, 384], [392, 372], [470, 380], [548, 371], [702, 382]].map(([x, y], i) => `<circle class="a-glint" style="animation-delay:${i * 0.4}s" cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>
  ${enclosureNight()}
  ${ridge(446, 5, 5, '#4b3126', { rough: 0.1, rim: 0.5 })}${texture(0, 470, 1000, 1000, 46, '#2f1e18', 5)}
  <ellipse cx="500" cy="530" rx="330" ry="84" fill="#ff9340" opacity=".24" data-flat="1"/>
  ${person(424, 492, 0.62, { poz: 'otur', cloth: '#5e4330', sac: 'uzun', rim: '#ffb060' })}${person(582, 494, 0.6, { poz: 'otur', flip: true, cloth: '#6b4a34', rim: '#ffb060' })}
  ${fire(500, 506, 0.86)}
  ${person(352, 548, 0.94, { poz: 'otur', cloth: '#4d3a44', hair: '#e8e2d6', skin: '#a56b42', sac: 'uzun', rim: '#ffc27a' })}
  <path d="M338 556 L322 392 q3 -16 14 -8" fill="none" stroke="#5a3a22" stroke-width="6" stroke-linecap="round"/><path d="M322 396 l-16 14 l6 10 M324 402 l-8 24" fill="none" stroke="#e8dcc0" stroke-width="3"/>
  ${person(652, 550, 0.9, { poz: 'otur', flip: true, cloth: '#6a4128', skin: '#97603a', rim: '#ffc27a', sac: 'sakal' })}${person(706, 520, 0.52, { poz: 'otur', flip: true, cloth: '#7d5a3c', rim: '#ffc27a' })}
  ${vignette(0.75)}`;

const trunk = (x, w, c, seed, y0 = -20, y1 = 700) => { const r = rnd(seed); const b = (r() - 0.5) * 30; return `<path d="M${x - w / 2} ${y0} Q${x - w / 2 + b} 300 ${x - w * 0.8} ${y1} L${x + w * 0.8} ${y1} Q${x + w / 2 + b} 320 ${x + w / 2} ${y0}Z" fill="${c}"/><path d="M${x} ${150 + r() * 80} q${r() < 0.5 ? -70 : 70} -50 ${r() < 0.5 ? -110 : 110} -130" stroke="${c}" stroke-width="${w * 0.32}" fill="none" stroke-linecap="round"/><path d="M${x - w * 0.36} 60 Q${x - w * 0.36 + b} 320 ${x - w * 0.55} ${y1 - 40}" stroke="#7a8cb8" stroke-width="2.4" fill="none" opacity=".35"/>`; };

function wolf(x, y, s, flip, d) {
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${shadow(20, 6, 90, 0.5)}
    <path d="M-20 -62 Q30 -96 84 -78 Q116 -70 120 -34 L132 4 L116 4 L104 -28 Q92 -20 84 -22 L84 4 L70 4 L66 -24 Q40 -16 18 -22 L14 4 L-2 4 L-6 -30Z" fill="#1c1e2a"/><path d="M116 -58 Q148 -40 144 0 Q128 -14 118 -36Z" fill="#171923"/>
    <path d="M-20 -62 Q30 -96 84 -78 Q116 -70 120 -44" fill="none" stroke="#8ea2d8" stroke-width="3" opacity=".6"/>
    <path d="M-34 -98 L-42 -126 L-20 -112 Q-10 -115 0 -112 L20 -128 L16 -98 Q22 -80 8 -64 L-2 -40 Q-10 -32 -18 -40 L-26 -64 Q-42 -78 -34 -98Z" fill="#242736"/><path d="M-34 -98 L-42 -126 L-20 -112 M0 -112 L20 -128 L16 -98" fill="none" stroke="#8ea2d8" stroke-width="2.6" opacity=".7"/>
    <path d="M-16 -44 Q-10 -48 -4 -44 L-10 -36Z" fill="#0a0a10" data-flat="1"/><path d="M-24 -62 Q-10 -50 6 -62" fill="none" stroke="#3b4056" stroke-width="2"/>
    ${light(-10, -84, 60, '#ffd23a', 0.35)}<g class="a-blink" style="animation-delay:${d}s" data-flat="1"><path d="M-30 -88 q8 -7 14 2 q-8 5 -14 -2Z" fill="#ffd84a" data-flat="1"/><path d="M12 -88 q-8 -7 -14 2 q8 5 14 -2Z" fill="#ffd84a" data-flat="1"/><circle cx="-22" cy="-86" r="1.7" fill="#201000" data-flat="1"/><circle cx="4" cy="-86" r="1.7" fill="#201000" data-flat="1"/></g></g>`;
}

SCENES.karanlik = () => `
  ${sky('#04070f', '#0f1a30', '#22365a')}${stars(26, 11, 240)}${moon(470, 120, 34)}
  ${[290, 372, 452, 548, 618, 700, 150, 60, 820, 920].map((x, i) => trunk(x, 16 + (i % 3) * 5, '#1b2a48', i + 2, -20, 470)).join('')}
  ${haze(260, 520, '#6f8ac0', 0.5)}
  <g fill="#b8c8ff" opacity=".08" data-flat="1"><path d="M440 60 L300 520 L400 520 L470 80Z"/><path d="M490 80 L560 520 L690 520 L510 70Z"/></g>
  ${ridge(452, 12, 8, '#131b30', { rim: 0.3, scrub: 0.3 })}
  ${[322, 668, 210, 790].map((x, i) => trunk(x, 34, '#0d1424', i + 20, -20, 540)).join('')}
  ${wolf(424, 505, 1.02, false, 0)}${wolf(604, 482, 0.78, true, 1.3)}
  ${haze(420, 600, '#4a62a0', 0.32)}
  ${ridge(556, 14, 19, '#0a0f1b', { rim: 0.22, scrub: 0.45, rough: 0.6 })}${texture(0, 580, 1000, 1000, 34, '#141c30', 4)}
  ${trunk(262, 62, '#060910', 40, -20, 1000)}${trunk(752, 70, '#060910', 41, -20, 1000)}
  ${vignette(0.85)}`;

SCENES.sutun_gunduz = () => `
  ${sky('#6fa9c4', '#c9d9cf', '#f7dfae')}${light(730, 170, 330, '#fff0b8', 0.75)}<circle cx="730" cy="170" r="34" fill="#fffbe6"/>
  ${cloud(330, 150, 0.8, '#fdf4e2')}${cloud(600, 90, 0.55, '#fdf4e2', 0.9)}
  ${ridge(352, 26, 3, '#a9a58e', { rim: 0.3 })}${ridge(385, 16, 9, '#c6a670', { scrub: 0.12 })}${haze(320, 420, '#fbeccb', 0.6)}
  ${drywall(120, 880, 396, 62, 7, '#c8b08a')}
  ${pillar(222, 470, 190, 52, '#cdb68e', { relief: 'akbaba', side: 'left' })}${pillar(752, 468, 176, 48, '#cdb68e', { relief: 'yilan' })}
  ${ridge(462, 6, 5, '#b98f5f', { rough: 0.15 })}${texture(0, 480, 1000, 1000, 60, '#8f6a42', 8)}
  <path d="M470 560 L820 600 L1000 700 L640 640Z" fill="#6b4a34" opacity=".28" data-flat="1"/>
  ${pillar(430, 560, 372, 104, '#e2cda4', { relief: 'tilki', side: 'right' })}${crackle(384, 240, 90, 260, 7, 12, '#a08a64')}
  <g stroke="#5a3a22" stroke-width="9" stroke-linecap="round"><path d="M314 574 L346 150 M300 440 H380 M304 330 H372"/></g><path d="M340 210 q-34 90 -20 210" fill="none" stroke="#b08a58" stroke-width="4"/>
  ${bust(618, 566, 0.86, KISI.kaya, true)}
  <path d="M566 540 Q540 500 522 452" stroke="#1a1410" stroke-width="31" fill="none" stroke-linecap="round"/><path d="M566 540 Q540 500 522 452" stroke="#8c5834" stroke-width="24" fill="none" stroke-linecap="round" data-flat="1"/><circle cx="520" cy="446" r="16" fill="#97603a" stroke="#1a1410" stroke-width="4"/><path d="M526 438 L492 418" stroke="#22201f" stroke-width="10" stroke-linecap="round"/><path d="M524 435 L496 419" stroke="#76706e" stroke-width="3"/>
  <g fill="#fff3d0"><circle class="a-dust" cx="486" cy="420" r="4"/><circle class="a-dust" style="animation-delay:.7s" cx="478" cy="430" r="3"/><circle class="a-dust" style="animation-delay:1.4s" cx="494" cy="428" r="3.4"/></g>
  ${rock(628, 604, 1.45, '#cdb68e')}${rock(716, 622, 0.6, '#b8a27c')}${rock(318, 606, 0.5, '#b8a27c')}
  ${vignette(0.35)}`;

SCENES.ocak = () => `
  ${sky('#e59a56', '#f6c988', '#fdeac0')}${light(360, 210, 340, '#fff0c0', 0.7)}<circle cx="360" cy="210" r="40" fill="#fff9e0"/>${cloud(620, 130, 0.8, '#ffe6bc')}
  ${ridge(318, 24, 15, '#c79a72', { rim: 0.4 })}${haze(280, 390, '#fde6b8', 0.6)}
  ${ridge(358, 12, 4, '#dccba6', { rough: 0.5, scrub: 0.1 })}
  <path d="M-10 420 L300 392 L330 408 L700 386 L1010 410 V470 H-10Z" fill="#efe2c2"/><path d="M-10 470 L1010 452 V520 H-10Z" fill="#d2bf98"/>${crackle(0, 420, 1000, 60, 26, 3, '#a48e68')}
  <path d="M-10 505 L1010 492 V1000 H-10Z" fill="#eadbb8"/>${texture(0, 530, 1000, 1000, 54, '#b8a27c', 13)}
  <!-- kayadan ayrılmamış dev T sütun -->
  <path d="M276 560 L560 446 L566 420 L704 404 L742 500 L620 540 L606 522 L322 640Z" fill="#6f5c44"/>
  <path d="M300 556 L566 450 L572 430 L692 416 L722 490 L628 520 L612 506 L336 616Z" fill="#f7ecd2" stroke="#8a7452" stroke-width="3"/>
  <path d="M300 556 L336 616 L340 634 L302 574Z M336 616 L612 506 L614 524 L340 634Z M628 520 L722 490 L724 506 L630 538Z" fill="#b8a27c"/>
  <path d="M340 566 L560 478" stroke="#fffaf0" stroke-width="5" opacity=".8"/>${crackle(420, 480, 140, 60, 5, 8, '#a48e68')}
  ${person(402, 470, 0.72, { poz: 'vur', cloth: '#8a5a38', sac: 'sakal' })}${person(650, 404, 0.62, { poz: 'vur', flip: true, cloth: '#6b4a34', sac: 'uzun' })}${person(300, 440, 0.5, { cloth: '#7a5636', spear: false, staff: true })}
  <g fill="#fff8e4"><circle class="a-dust" cx="446" cy="466" r="4"/><circle class="a-dust" style="animation-delay:.9s" cx="608" cy="400" r="3.4"/></g>
  ${rock(712, 604, 0.7, '#d8c6a0')}${rock(268, 690, 0.9, '#cdb990')}
  ${vignette(0.35)}`;

SCENES.karacadag = () => `
  ${sky('#5c9cc2', '#bcd8d6', '#fbe9b8')}${light(420, 250, 420, '#fff2c0', 0.55)}${cloud(620, 130, 0.9, '#fffaf0')}${cloud(330, 90, 0.55, '#fffaf0', 0.9)}
  <path d="M60 400 Q250 330 400 232 Q470 190 540 200 Q600 214 700 300 Q820 372 1000 400Z" fill="#6d6f84"/><path d="M400 232 Q470 190 540 200 L520 260 L484 238 L452 284Z" fill="#8b8ea4"/>
  ${haze(300, 430, '#f6ecca', 0.75)}${ridge(376, 20, 6, '#a8a55c', { scrub: 0.3 })}${ridge(418, 18, 16, '#c4a850', { scrub: 0.12 })}
  ${[[318, 424], [676, 430], [560, 418]].map(([x, y], i) => rock(x, y, 0.5 + i * 0.05, '#3f3b42')).join('')}
  ${person(604, 462, 0.7, { cloth: '#8a5636', sac: 'uzun', flip: true })}${person(670, 474, 0.62, { cloth: '#6f5038', flip: true })}
  <ellipse cx="634" cy="470" rx="22" ry="12" fill="#a87a44"/>
  ${ridge(478, 14, 26, '#cba545', { rough: 0.3 })}
  ${(() => { let s = ''; const r = rnd(5); for (let i = 0; i < 70; i++) { const t = i / 70; s += wheat(180 + r() * 640, 520 + t * 130, 0.34 + t * 0.34, r() * 2); } return s; })()}
  ${rock(330, 604, 1, '#37333a')}${rock(726, 640, 1.2, '#332f36')}
  <path d="M-10 690 Q500 640 1010 690 V1000 H-10Z" fill="#a98436"/>${texture(0, 690, 1000, 1000, 40, '#7f6026', 6)}
  ${(() => { let s = ''; const r = rnd(29); for (let i = 0; i < 26; i++) s += wheat(180 + r() * 640, 760 + r() * 260, 0.9 + r() * 0.5, r() * 2); return s; })()}
  ${vignette(0.35)}`;

SCENES.firtina = () => `
  ${sky('#10141f', '#2a3346', '#56637a')}
  <g>${[[240, 90, 1.7], [520, 60, 2], [780, 110, 1.7], [380, 170, 1.3], [660, 180, 1.4]].map(([x, y, s], i) => cloud(x, y, s, ['#232a39', '#2d3547', '#343d50'][i % 3])).join('')}</g>
  <rect class="a-flash" width="1000" height="1000" fill="#cfe0ff" data-flat="1"/>
  <g class="a-bolt"><path d="M560 190 L520 290 L552 286 L498 400 L516 330 L486 336 L530 196Z" fill="#fff6d8" data-flat="1"/><path d="M520 290 L590 340 L602 392" fill="none" stroke="#e8f0ff" stroke-width="4"/>${light(530, 290, 260, '#cfe0ff', 0.6)}</g>
  ${ridge(396, 26, 21, '#2c3442', { rim: 0.3 })}${haze(330, 470, '#7a8aa8', 0.4)}${ridge(446, 16, 31, '#20262e', { scrub: 0.4 })}
  ${tree(420, 478, 0.62, '#25332e', '#14110f', 6)}${tree(620, 470, 0.5, '#25332e', '#14110f', 9)}
  <path d="M-10 500 Q500 470 1010 500 V1000 H-10Z" fill="#1d2126"/>${texture(0, 510, 1000, 1000, 40, '#343c46', 7)}
  <g opacity=".6">${(() => { let s = ''; const r = rnd(9); for (let i = 0; i < 90; i++) { const x = 230 + r() * 560, y = r() * 640; s += `<path class="a-rain" style="animation-delay:-${(r() * 0.6).toFixed(2)}s" d="M${f(x)} ${f(y)} l-11 38" stroke="#c4d2e8" stroke-width="2" stroke-linecap="round"/>`; } return s; })()}</g>
  <!-- sığınılan kaya kovuğunun ağzı -->
  <path d="M0 0 H1000 V1000 H0Z M286 1000 L300 640 L282 480 L312 300 L372 176 L470 120 L560 128 L648 190 L700 320 L724 500 L700 660 L722 1000Z" fill="#17110f" fill-rule="evenodd"/>
  <path d="M286 1000 L300 640 L282 480 L312 300 L372 176 L470 120 L560 128 L648 190 L700 320 L724 500 L700 660 L722 1000" fill="none" stroke="#6b584c" stroke-width="7" opacity=".7"/>
  ${light(500, 1010, 480, '#ff8a3a', 0.4, 'a-glow')}${vignette(0.5)}`;

SCENES.dere = (av) => `
  ${sky('#d8705a', '#f3a36e', '#fbdca6')}${light(560, 190, 380, '#ffe6b0', 0.8)}<circle cx="560" cy="190" r="38" fill="#fff6da"/>
  ${ridge(236, 26, 17, '#8a7a6a', { rim: 0.4 })}${haze(190, 300, '#fbd8a0', 0.6)}${ridge(262, 14, 7, '#7d8a4e', { scrub: 0.5 })}
  ${[[300, 292, 0.62, 3], [382, 284, 0.46, 5], [690, 294, 0.7, 8], [620, 284, 0.42, 11]].map(([x, y, s, q]) => tree(x, y, s, '#6a8a44', '#4a3220', q)).join('')}
  <path d="M-10 296 Q500 280 1010 296 V1000 H-10Z" fill="#2f7580"/>
  <path d="M-10 296 Q500 280 1010 296 V420 Q500 360 -10 420Z" fill="#f0b078" opacity=".45" data-flat="1"/>
  <g class="a-water"><g opacity=".9" transform="translate(385 306) scale(1.15)">${protect(avatarParts(av, 1))}</g></g>
  <path d="M-10 296 Q500 280 1010 296 V1000 H-10Z" fill="#2f7580" opacity=".34" data-flat="1"/>
  ${(() => { let s = ''; const r = rnd(8); for (let i = 0; i < 26; i++) { const t = i / 26, y = 312 + t * t * 620, w = 26 + t * 90, x = 230 + r() * 540; s += `<path class="a-ripple" style="animation-delay:-${(r() * 2.4).toFixed(1)}s" d="M${f(x - w)} ${f(y)} Q${f(x)} ${f(y - 5 - t * 6)} ${f(x + w)} ${f(y)} Q${f(x)} ${f(y + 3)} ${f(x - w)} ${f(y)}Z" fill="${i % 3 ? '#bfe6e4' : '#ffe0b0'}" opacity=".45" data-flat="1"/>`; } return s; })()}
  <g fill="none" stroke="#4a5e2a" stroke-width="6" stroke-linecap="round">${[276, 292, 306, 700, 716, 730].map((x, i) => `<path class="a-sway" style="animation-delay:-${i * 0.5}s" d="M${x} ${560 + (i % 3) * 14} q${i < 3 ? 14 : -14} -90 ${i < 3 ? 4 : -6} ${-170 - (i % 3) * 30}"/>`).join('')}</g>
  <path d="M-10 560 Q240 540 330 640 Q360 760 300 1000 H-10Z" fill="#5d5a3a"/><path d="M1010 560 Q760 540 676 650 Q640 780 700 1000 H1010Z" fill="#54523a"/>
  ${rock(334, 650, 0.8, '#8a8074')}${rock(668, 676, 0.9, '#7d7468')}${vignette(0.45)}`;

SCENES.kaya_oda = () => `
  <rect width="1000" height="1000" fill="#5a4634"/>
  <path d="M180 1000 V260 Q190 40 500 24 Q810 40 820 260 V1000Z" fill="#b99c74"/><path d="M180 260 Q190 40 500 24 Q810 40 820 260 L760 280 Q740 110 500 92 Q260 110 240 280Z" fill="#6f573f"/>
  <path d="M400 -10 H610 L590 70 Q500 60 420 72Z" fill="#fff6da" data-flat="1"/><path d="M420 60 L250 700 L640 700 L590 60Z" fill="#fff0c4" opacity=".26" data-flat="1"/>${light(500, 60, 420, '#fff2c8', 0.5)}
  ${crackle(230, 160, 540, 260, 22, 6, '#6f573f')}${texture(230, 150, 770, 500, 20, '#8f7450', 3)}
  <!-- duvardan uzanan insan başı -->
  <ellipse cx="540" cy="300" rx="112" ry="150" fill="#5e4833" opacity=".55" data-flat="1"/>
  <path d="M430 400 Q470 380 474 348 L534 356 Q540 400 580 430 L560 470 H440Z" fill="#a98b63"/>
  <path d="M418 236 Q416 150 500 142 Q584 150 584 240 Q582 316 548 356 Q520 384 494 382 Q458 376 440 336 Q420 296 418 236Z" fill="#dcc296" stroke="#5e4833" stroke-width="4"/>
  <path d="M540 160 Q584 176 584 240 Q582 316 548 356 Q528 376 510 381 Q552 300 540 160Z" fill="#8f7450" opacity=".75"/>
  <path d="M430 238 Q458 214 488 232 L486 246 Q458 232 434 250Z M516 232 Q546 214 572 236 L570 248 Q546 232 518 246Z" fill="#8f7450"/><path d="M440 262 Q460 250 482 262 Q460 276 440 262Z M520 262 Q542 250 562 262 Q542 276 520 262Z" fill="#4a3826"/>
  <path d="M496 236 L484 300 Q500 314 518 300 L508 236Z" fill="#e8d0a6"/><path d="M518 300 L508 236 L514 298Z M484 300 Q500 314 518 300 L514 308 Q500 318 488 308Z" fill="#7d6444"/><path d="M462 336 Q498 322 536 336 Q498 352 462 336Z" fill="#6f563a"/><path d="M462 336 Q498 330 536 336" stroke="#4a3826" stroke-width="3" fill="none"/>
  ${[300, 356, 640, 700].map((x, i) => `${shadow(x, 520, 34, 0.4)}<path d="M${x - 24} 522 L${x - 19} ${330 + (i % 2) * 40} Q${x} ${300 + (i % 2) * 40} ${x + 19} ${330 + (i % 2) * 40} L${x + 24} 522Z" fill="#cbb084" stroke="#5e4833" stroke-width="3"/>${crackle(x - 12, 380, 24, 90, 2, i + 3, '#7d6444')}`).join('')}
  <path d="M180 516 H820 V1000 H180Z" fill="#94784f"/><ellipse cx="500" cy="600" rx="230" ry="54" fill="#5e4833"/><ellipse cx="500" cy="606" rx="214" ry="44" fill="#3f7f88"/><path class="a-ripple" d="M400 600 q40 -10 80 0 M500 616 q40 -10 90 0" stroke="#d8f0ea" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${texture(180, 670, 820, 1000, 34, '#6b5438', 5)}${vignette(0.7)}`;

SCENES.av_safak = () => `
  ${sky('#5a4a86', '#e8735e', '#ffd27e')}<circle cx="500" cy="318" r="74" fill="#fff0b4"/>${light(500, 318, 430, '#ffd98a', 0.8)}
  ${cloud(330, 150, 0.8, '#f59a86')}${cloud(660, 110, 1, '#e88a88')}
  <g fill="none" stroke="#5a3044" stroke-width="3" stroke-linecap="round">${[[600, 200], [630, 184], [656, 206]].map(([x, y]) => `<path d="M${x - 11} ${y - 5} q7 -4 11 4 q5 -8 12 -4"/>`).join('')}</g>
  ${ridge(330, 24, 10, '#a8607a', { rim: 0.5 })}${haze(280, 400, '#ffc88a', 0.7)}${ridge(362, 16, 14, '#a86a52', { scrub: 0.25 })}
  <g class="a-herd">${[[330, 402, 0.5], [386, 410, 0.6], [446, 400, 0.52], [500, 414, 0.66], [566, 404, 0.55], [622, 412, 0.6], [676, 402, 0.5]].map(([x, y, s], i) => gazelle(x, y, s, i % 2 ? '#7a4430' : '#6a3a2c', -i * 0.37)).join('')}</g>
  <ellipse cx="500" cy="424" rx="280" ry="12" fill="#ffdca0" opacity=".45" data-flat="1"/>
  ${ridge(442, 14, 24, '#7d4c38', { scrub: 0.35, rim: 0.5 })}
  ${person(352, 520, 0.95, { poz: 'nisan', cloth: '#4a2c26', skin: '#7d4c2e', rim: '#ffcf8a', sac: 'uzun' })}${person(664, 516, 0.92, { cloth: '#533028', skin: '#8a5434', flip: true, spear: true, rim: '#ffcf8a' })}
  ${ridge(526, 10, 34, '#54332a', { rough: 0.5, scrub: 0.5, rim: 0.4 })}${texture(0, 560, 1000, 1000, 50, '#3a221e', 13)}${vignette(0.55)}`;

SCENES.toplanma = () => `
  ${sky('#5b9ac4', '#b4d6dc', '#f8e8c0')}${light(340, 170, 330, '#fff4c8', 0.6)}${cloud(620, 120, 1, '#fffaf0')}${cloud(360, 80, 0.6, '#fffaf0')}
  ${ridge(320, 28, 11, '#b7a585', { rim: 0.3 })}${haze(280, 390, '#fbf0d0', 0.6)}${ridge(350, 14, 22, '#c8a468', { scrub: 0.15 })}
  ${drywall(120, 880, 376, 58, 17, '#cbb48c')}${pillar(300, 448, 214, 58, '#dcc69c', { relief: 'akbaba', side: 'left' })}${pillar(700, 448, 214, 58, '#dcc69c', { relief: 'yilan' })}
  ${ridge(440, 6, 6, '#bf9562', { rough: 0.15 })}${texture(0, 460, 1000, 1000, 56, '#8f6a42', 17)}
  ${[[372, 456, 0.6, '#8a5a38', 'uzun'], [410, 450, 0.58, '#6b4a34', 'kisa'], [590, 452, 0.6, '#7a5636', 'sakal'], [632, 458, 0.6, '#94633e', 'uzun']].map(([x, y, s, c, h], i) => person(x, y, s, { cloth: c, sac: h, flip: i > 1, skin: ['#97603a', '#b07548', '#a56b42', '#c68b5c'][i] })).join('')}
  ${bust(414, 566, 0.72, KISI.ana)}${bust(586, 566, 0.74, KISI.kartal, true)}
  <path d="M250 562 Q500 536 750 562 L764 610 Q500 580 236 610Z" fill="#c9ae80"/><path d="M236 610 Q500 580 764 610 V640 Q500 610 236 640Z" fill="#94754c"/>
  <g transform="translate(500 566)"><path d="M-34 6 L-10 -30 L16 -36 L36 2Z" fill="#17141d"/><path d="M-10 -30 L16 -36 L4 0Z" fill="#4a4660"/><path class="a-glint" d="M-4 -26 l12 -4" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
  ${vignette(0.35)}`;

SCENES.ziyafet = () => `
  ${sky('#0a0924', '#2a1a48', '#6a3050')}${galaxy(9)}${stars(34, 21, 300)}
  ${ridge(346, 24, 12, '#33254a', { rim: 0.25 })}${haze(300, 410, '#8a4a6a', 0.45)}${enclosureNight()}
  ${ridge(446, 5, 5, '#543524', { rough: 0.1, rim: 0.5 })}${texture(0, 470, 1000, 1000, 40, '#331f16', 9)}
  <ellipse cx="500" cy="530" rx="360" ry="90" fill="#ff9340" opacity=".3" data-flat="1"/>
  ${fire(312, 470, 0.36)}${fire(690, 470, 0.36)}
  <g class="a-bob">${person(394, 472, 0.6, { poz: 'yuru', cloth: '#7a4a2c', sac: 'uzun', rim: '#ffb868' })}</g><g class="a-bob" style="animation-delay:-1.4s">${person(608, 472, 0.6, { poz: 'yuru', flip: true, cloth: '#8a5a34', rim: '#ffb868' })}</g><g class="a-bob" style="animation-delay:-.7s">${person(452, 462, 0.52, { cloth: '#5e4330', rim: '#ffb868', sac: 'sakal' })}</g><g class="a-bob" style="animation-delay:-2.1s">${person(552, 462, 0.52, { flip: true, cloth: '#6b4a34', sac: 'uzun', rim: '#ffb868' })}</g>
  <path d="M408 536 V424 M592 536 V424" stroke="#3f2818" stroke-width="8" stroke-linecap="round"/><path d="M396 432 H604" stroke="#5a3a22" stroke-width="7" stroke-linecap="round"/>
  ${fire(500, 524, 0.62)}<path d="M436 432 Q446 404 500 404 Q556 404 566 430 Q556 456 500 456 Q446 456 436 432Z" fill="#8f4a22"/><path d="M452 422 Q500 406 548 422 M470 440 q30 8 62 0" fill="none" stroke="#e08a48" stroke-width="4" stroke-linecap="round"/>
  ${person(334, 566, 0.98, { poz: 'otur', cloth: '#5c3c2c', rim: '#ffc27a', sac: 'sakal' })}${person(672, 566, 0.98, { poz: 'otur', flip: true, cloth: '#4d3a44', rim: '#ffc27a', sac: 'uzun' })}
  <path d="M440 588 q60 -20 124 0 l-14 26 h-96Z" fill="#b8a27c"/><ellipse cx="502" cy="588" rx="62" ry="12" fill="#6b4a2c"/><ellipse cx="502" cy="586" rx="48" ry="7" fill="#e0b868"/>
  ${vignette(0.75)}`;

for (const k of ['gece_ates', 'karanlik', 'sutun_gunduz', 'ocak', 'karacadag', 'firtina', 'toplanma', 'ziyafet']) FOCUS[k] = [500, 400, 1000];
FOCUS.dere = [500, 340, 1000]; FOCUS.kaya_oda = [500, 330, 1000]; FOCUS.av_safak = [500, 390, 1000];
FOCUS.sutun_gunduz = FOCUS.toplanma = [500, 470, 1000];
void viewBand;

// ---------- Boş kalan sahnelere eşya ve ışık ----------
export const add = (k, extra) => { const old = SCENES[k]; if (old) SCENES[k] = (av) => old(av) + extra(); };
const O = '#2b1b16';
export const beam = (x, y, w, h, dx, op = 0.16) => `<path d="M${x} ${y} h${w} l${dx + w * 0.7} ${h} h${-w * 2.2}Z" fill="#fff0c8" opacity="${op}" data-flat="1"/>`;
export function shelf(x, y, w, kind, seed = 1) {
  const r = rnd(seed); let s = '', X = x + 8;
  while (X < x + w - 22) {
    const t = r(), c = kind === 'kitap' ? ['#8a3a2e', '#2f5a6a', '#6a7a3a', '#a8803a', '#5a3a5a'][Math.floor(r() * 5)] : ['#b5753a', '#a8583a', '#8a7a5a', '#c89a4a'][Math.floor(r() * 4)];
    if (kind === 'kitap') { const W = 9 + t * 9, H = 40 + r() * 20; s += `<rect x="${f(X)}" y="${f(y - H)}" width="${f(W)}" height="${f(H)}" rx="2" fill="${c}" stroke="${O}" stroke-width="2"/><path d="M${f(X + 2)} ${f(y - H + 9)} h${f(W - 4)}" stroke="#f0d890" stroke-width="2"/>`; X += W + 1; }
    else { const W = 22 + t * 14, H = 26 + r() * 22; s += `<path d="M${f(X + W * 0.3)} ${f(y - H)} h${f(W * 0.4)} v${f(H * 0.18)} q${f(W * 0.34)} ${f(H * 0.3)} ${f(W * 0.12)} ${f(H * 0.82)} h${f(-W * 0.64)} q${f(-W * 0.22)} ${f(-H * 0.52)} ${f(W * 0.12)} ${f(-H * 0.82)}Z" fill="${c}" stroke="${O}" stroke-width="2.5"/>`; X += W + 7; }
  }
  return `<path d="M${x} ${y + 12} h${w} v10 h${-w}Z" fill="#000" opacity=".22" data-flat="1"/>${s}<rect x="${x}" y="${y}" width="${w}" height="12" fill="#6b4529" stroke="${O}" stroke-width="2.5"/>`;
}
export const lamp = (x, y, len, c = '#c79a3e') => `<path d="M${x} ${y} v${len}" stroke="${O}" stroke-width="3"/>${light(x, y + len + 24, 170, '#ffc46a', 0.5, 'a-glow')}<path d="M${x - 24} ${y + len + 20} Q${x} ${y + len - 22} ${x + 24} ${y + len + 20}Z" fill="${c}" stroke="${O}" stroke-width="3"/><ellipse cx="${x}" cy="${y + len + 24}" rx="13" ry="9" fill="#fff2b8" data-flat="1"/>`;
export const frame = (x, y, w, h, inner, c = '#7a5030') => `<rect x="${x + 5}" y="${y + 8}" width="${w}" height="${h}" fill="#000" opacity=".22" data-flat="1"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${O}" stroke-width="3"/><rect x="${x + 9}" y="${y + 9}" width="${w - 18}" height="${h - 18}" fill="#f6ecd2"/><g transform="translate(${x + w / 2} ${y + h / 2})">${inner}</g>`;
export const clock = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#7a5030" stroke="${O}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r * 0.8}" fill="#f8f0dc" data-flat="1"/><path d="M${x} ${y} v${-r * 0.55} M${x} ${y} l${r * 0.4} ${r * 0.2}" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`;

add('arsiv', () => `${beam(470, 170, 110, 520, -60)}${lamp(640, 160, 190)}${person(640, 800, 1.35, { tarz: 'uzun', cloth: '#3f6f8a', skin: '#b07548', flip: true })}<path d="M610 684 h34 v26 h-34Z" fill="#c9a878" stroke="${O}" stroke-width="3"/>`);
add('kahvehane', () => `${beam(310, 200, 90, 440, 60)}${shelf(330, 400, 230, 'kap', 12)}${shelf(330, 500, 230, 'kap', 17)}${lamp(610, 190, 90)}${lamp(440, 190, 50)}<g fill="none" stroke="#efe8dc" stroke-width="5" opacity=".5" stroke-linecap="round">${[440, 560].map((x, i) => `<path class="a-smoke" style="animation-delay:-${i * 1.7}s" d="M${x} 610 q-10 -14 0 -26 q10 -12 0 -26"/>`).join('')}</g>`);
add('hattat', () => `${beam(330, 200, 90, 460, 70)}${lamp(480, 190, 70)}${shelf(350, 500, 220, 'kitap', 5)}${frame(390, 330, 150, 80, `<path d="M-50 10 q14 -30 26 0 q10 20 22 -6 q10 -28 24 4 q10 18 28 -12 M-20 -20 l6 6 M18 -20 l6 6" fill="none" stroke="#1f2a3a" stroke-width="5" stroke-linecap="round"/>`)}`);
add('muhendis_oda', () => `${beam(320, 190, 100, 420, 70)}${frame(330, 240, 170, 130, `<path d="M-60 30 h120 M-44 30 v-50 h40 v50 M8 30 v-34 l22 -14 l22 14 v34" fill="none" stroke="#35598c" stroke-width="3.5"/><circle cx="-24" cy="6" r="10" fill="none" stroke="#35598c" stroke-width="3"/>`)}${shelf(330, 470, 210, 'kitap', 9)}${lamp(600, 130, 170, '#3f6a4a')}${person(610, 850, 1.55, { tarz: 'modern', cloth: '#2e3a4c', skin: '#c68b5c', flip: true })}`);
add('telgraf', () => `${beam(320, 190, 100, 420, 70)}${frame(400, 250, 210, 140, `<path d="M-84 6 q20 -30 60 -26 q30 -14 60 -4 q36 -8 50 16 q-6 26 -50 24 q-30 12 -66 4 q-40 6 -54 -14Z" fill="#c9b078" stroke="#7a6238" stroke-width="3"/><path d="M-60 0 L-10 -8 L46 4" stroke="#b03a2e" stroke-width="3" stroke-dasharray="7 6"/><circle cx="-60" cy="0" r="5" fill="#b03a2e"/><circle cx="46" cy="4" r="5" fill="#b03a2e"/>`)}${clock(340, 300, 34)}${lamp(660, 130, 180, '#3f6a4a')}`);
add('cacabey', () => `<g fill="none" stroke="#e8d49a" stroke-width="2.5" opacity=".7">${[[430, 236, 470, 262], [470, 262, 520, 240], [520, 240, 566, 268]].map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}"/>`).join('')}</g><path d="M430 300 L350 860 H650 L570 300Z" fill="#b8c8ff" opacity=".17" data-flat="1"/>${shelf(330, 470, 130, 'kitap', 3)}${shelf(545, 470, 130, 'kitap', 8)}${person(400, 700, 1.25, { tarz: 'uzun', cloth: '#2f6a6a', skin: '#b07548', sac: 'sakal', staff: true })}${person(604, 700, 1.15, { tarz: 'uzun', cloth: '#7a3a3a', skin: '#c68b5c', flip: true })}<g transform="translate(500 560)"><circle r="44" fill="none" stroke="#c79a3e" stroke-width="7"/><circle r="30" fill="none" stroke="#e0bd62" stroke-width="4"/><path d="M0 -44 V44 M-44 0 H44 M-30 -30 L30 30" stroke="#c79a3e" stroke-width="4"/><path d="M0 44 V130 M-30 134 H30" stroke="#8a6428" stroke-width="8" stroke-linecap="round"/></g>`);
add('ev2008', () => `${beam(400, 200, 70, 420, -40)}${frame(376, 290, 110, 90, `<circle cx="-14" cy="-4" r="11" fill="#b07548"/><circle cx="14" cy="-2" r="10" fill="#c68b5c"/><path d="M-32 30 q18 -28 32 -6 q14 -22 32 6Z" fill="#4a7a9a"/>`)}${shelf(376, 480, 120, 'kitap', 2)}`);
add('ofis2000', () => `${beam(320, 190, 90, 440, 60)}${clock(380, 290, 32)}${frame(450, 240, 130, 100, `<path d="M-46 28 L-20 4 L0 14 L42 -26" fill="none" stroke="#3a9a5a" stroke-width="5"/><path d="M-50 32 H50" stroke="#777" stroke-width="3"/>`, '#4a5058')}${shelf(330, 440, 200, 'kitap', 14)}`);
add('bilgisayar_odasi', () => `${frame(330, 230, 120, 84, `<path d="M-40 -14 h80 M-40 2 h60 M-40 18 h70" stroke="#4a6a9a" stroke-width="4"/>`, '#4a5058')}${clock(560, 270, 30)}${light(490, 450, 260, '#5affa0', 0.22, 'a-glow')}`);
add('saray_hitit', () => `${beam(560, 160, 90, 460, 0, 0.13)}${person(530, 590, 1.35, { tarz: 'uzun', cloth: '#8a2f2a', skin: '#b07548', sac: 'sakal', staff: true })}${person(712, 590, 1.1, { tarz: 'uzun', cloth: '#c9b890', skin: '#97603a', flip: true, sac: 'uzun' })}`);
add('gordion_tumulus', () => `${person(420, 640, 0.95, { tarz: 'uzun', poz: 'yuru', cloth: '#7a3f5a', sac: 'uzun' })}${person(480, 648, 1, { tarz: 'uzun', poz: 'yuru', cloth: '#35597a', sac: 'sakal', spear: true })}${person(560, 642, 0.95, { tarz: 'uzun', poz: 'yuru', cloth: '#8a6a3a' })}${tree(660, 600, 0.6, '#5f7a3a', '#3a2a1e', 3)}`);
add('telgraf_direk', () => `${ridge(560, 10, 8, '#9aa05a', { bottom: 640, scrub: 0.3 })}${person(470, 690, 0.95, { tarz: 'modern', cloth: '#4a4f6a', hair: '#8a2a2a' })}${person(620, 730, 1.15, { tarz: 'modern', poz: 'vur', cloth: '#6a5a44', skin: '#b07548', flip: true })}<g fill="#2a2430">${[[450, 548], [470, 552], [540, 566]].map(([x, y]) => `<path d="M${x} ${y} q8 -10 14 0 l8 -3 l-7 7 h-11Z"/>`).join('')}</g>`);
add('kervansaray_ic', () => `${person(400, 800, 1.2, { tarz: 'uzun', cloth: '#2f6a6a', sac: 'sakal' })}${person(616, 806, 1.2, { tarz: 'uzun', cloth: '#8a4a2a', flip: true, staff: true })}`);
add('bergama_akropol', () => `${tree(560, 600, 0.7, '#6a7f42', '#3a2a1e', 5)}${tree(650, 640, 0.85, '#5f7a3a', '#3a2a1e', 7)}${person(600, 800, 1.1, { tarz: 'uzun', cloth: '#e8dfc8', sac: 'uzun', poz: 'yuru' })}`);
add('cep_dukkan', () => `${person(400, 860, 1.5, { tarz: 'modern', cloth: '#b03a3a', skin: '#c68b5c' })}${person(610, 866, 1.5, { tarz: 'modern', cloth: '#3a5a8a', skin: '#b07548', flip: true, sac: 'uzun' })}`);
add('fabrika70', () => `${person(380, 800, 1.4, { tarz: 'modern', poz: 'vur', cloth: '#2f5a8a', skin: '#c68b5c' })}${person(620, 806, 1.4, { tarz: 'modern', cloth: '#2f5a8a', skin: '#b07548', flip: true, sac: 'sakal' })}`);
add('arena', () => '');
add('kervansaray', () => `${person(420, 760, 1.1, { tarz: 'uzun', cloth: '#8a4a2a', sac: 'sakal', staff: true, poz: 'yuru' })}${person(500, 770, 1.05, { tarz: 'uzun', cloth: '#2f6a6a', poz: 'yuru' })}`);
add('sifahane', () => `${person(420, 800, 1.2, { tarz: 'uzun', cloth: '#2f6a6a', sac: 'sakal' })}${person(590, 806, 1.15, { tarz: 'uzun', cloth: '#e0d6c0', flip: true, sac: 'uzun' })}`);
add('parsomen', () => `${person(620, 650, 1.15, { tarz: 'uzun', cloth: '#e0d6c0', skin: '#b07548', flip: true, sac: 'sakal' })}`);
add('maden_ocak', () => `${person(452, 800, 1.2, { tarz: 'modern', cloth: '#4a4540', skin: '#97603a', spear: false, flip: true })}${person(520, 812, 1.2, { tarz: 'modern', cloth: '#55504a', skin: '#b07548', flip: true })}`);

// ---------- Açılış panoraması: bütün çağların silueti, sonsuz döner ----------
export function panorama() {
  const B = 660, c = '#1d1430', d = '#140d22', win = '#ffcf7a';
  const T = (x, h, w) => `<path d="M${x - w / 2} ${B} V${B - h} H${x - w * 1.15} V${B - h - w * 0.5} H${x + w * 1.15} V${B - h} H${x + w / 2} V${B}Z"/>`;
  const dot = (x, y, w = 6, h = 9) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${win}" data-flat="1"/>`;
  const r = rnd(5);
  const crenel = (x, w, y) => Array.from({ length: Math.floor(w / 18) }, (_, i) => `<rect x="${x + i * 18}" y="${y - 12}" width="11" height="13"/>`).join('');
  const mon = `
    ${T(70, 110, 30)}${T(150, 170, 40)}${T(236, 120, 32)}<path d="M20 ${B} v-34 q110 -16 270 0 v34Z"/>
    <path d="M340 ${B} V540 H420 V590 Q470 530 520 590 V540 H600 V${B}Z"/>${crenel(340, 80, 540)}${crenel(520, 80, 540)}
    <path d="M660 ${B} v-14 h300 v14Z M676 646 V548 H944 V646 H928 V562 H900 V646 H880 V562 H852 V646 H832 V562 H804 V646 H784 V562 H756 V646 H736 V562 H708 V646Z M664 548 L810 486 L956 548Z"/>
    <path d="M1010 ${B} V590 H1050 Q1050 560 1078 556 Q1100 480 1170 478 Q1240 480 1262 556 Q1290 560 1290 590 H1330 V${B}Z"/><path d="M1168 480 v-26 h6 v26Z"/>
    <path d="M1384 ${B} V566 L1436 490 L1488 566 V${B}Z"/><path d="M1433 494 v-20 h6 v20Z"/>
    <path d="M1540 ${B} V600 H1576 Q1580 540 1650 532 Q1720 540 1724 600 H1760 V${B}Z M1520 ${B} V470 L1528 440 L1536 470 V${B}Z M1764 ${B} V470 L1772 440 L1780 470 V${B}Z"/>
    <path d="M1830 ${B} V600 L1866 580 V600 L1902 580 V600 L1938 580 V600 H2000 V${B}Z M1950 600 L1956 470 H1976 L1982 600Z M1994 600 L1999 500 H2015 L2020 ${B}Z"/>
    <path d="M2050 ${B} V612 H2560 V622 H2060Z M2120 ${B} V470 H2132 V${B}Z M2440 ${B} V470 H2452 V${B}Z"/><path d="M2050 610 Q2100 540 2126 472 Q2286 680 2446 472 Q2480 560 2560 610" fill="none" stroke="${c}" stroke-width="5"/>
    ${Array.from({ length: 15 }, (_, i) => { const x = 2146 + i * 20, t = (x - 2286) / 160; return `<path d="M${x} ${f(575 - (1 - t * t) * 0 - (t * t) * -0 - 103 * t * t)} V612" stroke="${c}" stroke-width="2"/>`; }).join('')}
    <path d="M2620 ${B} V430 Q2650 390 2680 430 V${B}Z M2700 ${B} V360 L2750 330 V${B}Z M2770 ${B} V470 H2830 V${B}Z M2846 ${B} V400 Q2880 350 2910 400 V${B}Z"/>`;
  let w = '';
  for (const [x0, y0, nx, ny, g] of [[2632, 450, 3, 11, 16], [2708, 380, 3, 15, 14], [2780, 490, 3, 9, 16], [2856, 420, 3, 13, 16], [1840, 612, 6, 2, 20], [1048, 604, 11, 1, 22], [1590, 612, 7, 1, 22]]) for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if (r() < 0.55) w += dot(x0 + i * g, y0 + j * 16);
  const smoke = [1966, 2007].map((x, i) => `<circle class="a-smoke" style="animation-delay:-${i * 1.6}s" cx="${x}" cy="${i ? 494 : 462}" r="20" fill="#3a2a4a"/><circle class="a-smoke" style="animation-delay:-${i * 1.6 + 2}s" cx="${x}" cy="${i ? 494 : 462}" r="24" fill="#3a2a4a"/>`).join('');
  const tile = `<g fill="${c}">${mon}</g>${w}${smoke}${fire(196, 652, 0.2)}`;
  return `<svg class="pano-sky" viewBox="0 0 462 1000" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0a24"/><stop offset=".3" stop-color="#3a1f55"/><stop offset=".5" stop-color="#b4475a"/><stop offset=".64" stop-color="#ffb866"/></linearGradient></defs><rect width="462" height="1000" fill="url(#psky)"/><g transform="translate(-270 0)">${stars(34, 8, 125)}</g>${light(231, 610, 330, '#ffe2a0', 0.8)}<circle cx="231" cy="600" r="64" fill="#fff0c0"/></svg>
  <div class="pano-far">${[0, 1].map(() => `<svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d="M0 640 Q90 590 170 610 T340 570 Q420 520 500 560 T690 600 Q800 560 880 610 T1000 640 V1000 H0Z" fill="#5a2c52" opacity=".75"/></svg>`).join('')}</div>
  <div class="pano-mon">${[0, 1].map(() => `<svg viewBox="0 0 2960 1000" preserveAspectRatio="none">${tile}</svg>`).join('')}</div>
  <div class="pano-ground">${[0, 1].map((k) => { const q = rnd(12); let t = `M0 660 `; for (let x = 0; x <= 1480; x += 20) t += `L${x} ${f(656 + Math.sin(x / 1480 * 6.283 * 3) * 4 + Math.sin(x / 1480 * 6.283 * 11) * 2)} `; let gr = ''; for (let i = 0; i < 70; i++) { const x = q() * 1480; gr += `M${f(x)} 662 q-2 -10 -5 -${f(8 + q() * 12)} M${f(x)} 662 q2 -8 6 -${f(6 + q() * 10)} `; } void k; return `<svg viewBox="0 0 1480 1000" preserveAspectRatio="none"><path d="${t} V1000 H0Z" fill="${d}"/><path d="${gr}" stroke="${d}" stroke-width="3" fill="none"/></svg>`; }).join('')}</div>`;
}

// Yürüyen yolcu (açılış ekranı ve çağ geçişleri)
export function walker() {
  return `<svg class="walker" viewBox="0 0 120 200"><g fill="#0d0816" stroke="none">
    <g class="w-leg w-a"><path d="M54 112 L66 112 L64 152 L70 188 L82 192 L82 196 H60 L54 154Z"/></g><g class="w-leg w-b"><path d="M54 112 L66 112 L64 152 L70 188 L82 192 L82 196 H60 L54 154Z"/></g>
    <g class="w-body"><path d="M44 60 Q60 48 74 60 Q82 90 80 126 Q58 138 34 126 Q36 88 44 60Z"/><path class="w-cape" d="M46 58 Q28 90 14 134 Q30 140 46 130 Q54 90 58 58Z"/><circle cx="62" cy="36" r="17"/><path d="M45 34 Q44 16 62 16 Q78 16 79 30 Q70 24 60 30 Q54 44 48 50Z"/><path d="M76 34 l6 5 l-6 3Z"/>
    <g class="w-arm"><path d="M66 64 Q86 82 96 84 L96 91 Q78 92 62 76Z"/><path d="M92 40 h5 l-2 158 h-5Z"/></g>
    <path d="M78 26 Q83 36 78 47 M75 62 Q83 92 81 124" fill="none" stroke="#ffc27a" stroke-width="2.6" stroke-linecap="round" opacity=".9"/></g></g></svg>`;
}

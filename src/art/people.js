// Arka plandaki insanların çağına uygun görünmesi: saç/sakal tutarlılığı ve başlıklar.
import { INK, shade } from './avatar.js';

const LONG = ['uzun', 'orgu', 'atkuyrugu', 'topuz'];
const SHORT = ['kisa', 'yan', 'daginik', 'kivircik', 'kisa', 'yan', 'kel'];

export function castFor(a, era, seed) {
  const k = (n) => Math.abs((seed * 2654435761 + n * 40503) >>> 7) % 100;
  const kadin = k(1) < 42;
  a.kadin = kadin;
  a.skin = 1 + (k(2) % 6);
  a.hairColor = k(3) < 82 ? k(3) % 5 : 8;
  if (kadin) { a.beard = 'yok'; a.hair = LONG[k(4) % LONG.length]; if (a.brows === 'kalin' || a.brows === 'catik') a.brows = 'kavisli'; }
  else {
    a.hair = era <= 5 && k(5) < 40 ? 'uzun' : SHORT[k(4) % SHORT.length];
    if (era >= 11) a.beard = ['yok', 'biyik', 'yok', 'biyik', 'kirli'][k(6) % 5];
    if (era === 13 || era === 14) a.beard = ['yok', 'kirli', 'kisa', 'yok'][k(6) % 4];
  }
  if (kadin && era >= 7 && era <= 12 && (a.hair === 'topuz' || a.hair === 'atkuyrugu')) a.hair = 'uzun';
  if (era > 2) a.paint = 'yok';
  if (era > 2 && (a.jewel === 'tuy' || a.jewel === 'kemik')) a.jewel = kadin ? 'boncuk' : 'yok';
  if (era > 6 && !kadin) a.jewel = 'yok';
  if (era > 9 && a.jewel === 'boncuk') a.jewel = 'yok';
  return a;
}

const st = `stroke="${INK}" stroke-width="4" stroke-linejoin="round"`;
const PAL = ['#a8463a', '#3d6f86', '#c79a3e', '#5f7a46', '#7a4a78', '#d8cdb4'];

export function headgear(a, era, seed) {
  const c = PAL[seed % PAL.length], d = shade(c, -0.3), l = shade(c, 0.3);
  // Kadınlar: yazma / örtü (çağ 7-10 hep, 11-12 bazen)
  const yazma = `<path d="M46 104 C36 40 66 22 100 22 C134 22 164 40 154 104 C156 128 166 150 160 172 Q130 186 100 178 Q70 186 40 172 C34 150 44 128 46 104Z M62 92 C60 128 76 150 100 152 C124 150 140 128 138 92 C134 62 118 54 100 54 C82 54 66 62 62 92Z" fill="${c}" fill-rule="evenodd" ${st}/>
    <path d="M58 60 Q100 26 142 60" fill="none" stroke="${l}" stroke-width="5" opacity=".7"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${60 + i * 16}" cy="${50 - Math.sin((i + 0.5) / 6 * 3.14) * 14}" r="3" fill="${l}"/>`).join('')}
    <path d="M52 158 Q100 176 148 158" fill="none" stroke="${d}" stroke-width="3"/>`;
  const bant = `<path d="M51 74 Q100 54 149 74 L150 86 Q100 66 50 86Z" fill="${c}" ${st}/><path d="M62 76 l8 -4 M84 70 l10 -2 M108 68 l10 2 M130 74 l8 3" stroke="${l}" stroke-width="4" stroke-linecap="round"/>`;
  const kulah = `<path d="M52 76 Q58 26 98 4 Q142 26 148 76 Q100 58 52 76Z" fill="${c}" ${st}/><path d="M50 78 Q100 58 150 78 L150 64 Q100 46 50 64Z" fill="${d}" ${st}/>`;
  const sarik = `<path d="M66 44 Q100 0 134 44Z" fill="${c}" ${st}/><path d="M42 74 Q38 34 100 32 Q162 34 158 74 Q100 54 42 74Z" fill="#ece4d2" ${st}/><path d="M46 62 Q90 30 136 40 M56 70 Q104 38 154 58 M44 50 Q70 34 100 34" fill="none" stroke="#b9ab8e" stroke-width="4"/>`;
  const fes = `<path d="M62 66 L70 14 Q100 6 130 14 L138 66 Q100 52 62 66Z" fill="#a3262b" ${st}/><ellipse cx="100" cy="14" rx="30" ry="6" fill="#bd3a3c" ${st}/><path d="M100 12 Q136 12 140 44" fill="none" stroke="#17121a" stroke-width="4"/><path d="M136 42 h9 l1 22 h-11Z" fill="#17121a"/>`;
  const kasket = `<path d="M46 66 Q42 26 100 24 Q158 26 154 66 Q100 48 46 66Z" fill="#5a5450" ${st}/><path d="M56 66 Q100 46 144 66 Q148 80 138 82 Q100 62 62 82 Q52 80 56 66Z" fill="#3c3836" ${st}/><path d="M74 32 Q82 44 78 54 M126 32 Q118 44 122 54" fill="none" stroke="#3c3836" stroke-width="3"/>`;
  const k = Math.abs((seed * 7919) >>> 3) % 100;
  if (a.kadin) {
    if (era >= 7 && era <= 10) return yazma;
    if (era === 11 || era === 12) return k < 50 ? yazma : '';
    if (era >= 3 && era <= 6) return k < 60 ? bant : '';
    return '';
  }
  switch (era) {
    case 2: return k < 40 ? bant : '';
    case 3: case 4: return k < 50 ? kulah : bant;
    case 5: return k < 50 ? kulah : bant;
    case 6: return k < 35 ? bant : '';
    case 8: return k < 55 ? sarik : kulah;
    case 9: return sarik;
    case 10: return fes;
    case 11: return k < 75 ? kasket : '';
    case 12: return k < 40 ? kasket : '';
    default: return '';
  }
}

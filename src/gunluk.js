// Günlük: oyundaki tek menü. Yolculuk, Yarım Taş, heybe, tarih notları, nişanlar ve ayarlar burada.
import { avatarSVG } from './art/avatar.js';
import { TAS } from './story/yarimtas.js';
import { esyaBul, esyaSVG, tasSVG, esyaDeger } from './story/heybe.js';
import { GERCEKLER, NISANLAR } from './story/gercekler.js';
import { sfx, sesAcik, titreAcik, ayarla } from './audio/sfx.js';
import { musicEnabled, setMusicEnabled } from './audio/music.js';

const vurgu = (s) => s.replace(/\*(.+?)\*/g, '<em>$1</em>');
export const tasPortre = (era) => avatarSVG(TAS[era].av, { era }).replace('</svg>', '<path d="M93 41 Q84 56 77 76 Q91 71 101 56 Q106 47 105 41Z" fill="#fbf7ec" stroke="#1a1410" stroke-width="2.5" stroke-linejoin="round"/></svg>');

export function yaziBoyu(v) {
  try { if (v) localStorage.setItem('ayar_yazi', v); v = v || localStorage.getItem('ayar_yazi') || 'orta'; } catch { v = v || 'orta'; }
  document.documentElement.dataset.yazi = v;
  return v;
}
export function nisanlar(st) { return NISANLAR.map(([ad, ac, k]) => ({ ad, ac, var: (st.nisan || []).includes(ad) || k(st) })); }

const SEKME = [['yol', 'Yolculuk'], ['heybe', 'Heybe'], ['tarih', 'Tarih'], ['nisan', 'Nişanlar'], ['ayar', 'Ayarlar']];

export function gunlukAc(host, st, eras, { bastan, ayarDegisti }) {
  let sek = 'yol';
  const p = document.createElement('div');
  p.className = 'gunluk'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Günlük');
  const govde = {
    yol() {
      const soy = st.soy || { bag: 0, sec: {} }, kar = Object.keys(soy.sec).map(Number);
      const top = st.akil + st.beden, oran = top ? (st.akil / top) * 100 : 50;
      return `<div class="g-denge"><span>Akıl <b>${st.akil}</b></span><i><u style="width:${oran}%"></u></i><span>Beden <b>${st.beden}</b></span></div>
        <h3>Yarım Taş</h3>${kar.length ? kar.map((n) => `<div class="g-kisi"><div class="g-yuz">${tasPortre(n)}</div><p><b>${TAS[n].ad}</b> <small>${eras[n].name}</small><br>${TAS[n].ozet || 'Taşın iki yarısı ilk ateşin yandığı yerde buluştu.'}</p></div>`).join('') : '<p class="g-bos">Bu hikâye henüz başlamadı. Taş Devri\'nde bir çocuk seni izliyor.</p>'}`;
    },
    heybe() {
      const h = (st.heybe || []).map(esyaBul);
      return `<p class="g-acik">Her çağın sonunda yanına bir eşya alırsın. Eskidikçe değerlenir. Akşamları heybeni açabilirsin.</p>${kart(tasSVG(), 'Yarım çakmaktaşı', st.soy?.sec?.[1] === undefined ? 'Henüz bölünmedi.' : st.soy.sec[14] !== undefined ? 'Eşini buldu.' : 'Eşi başka birinde. Satılmaz.')}${h.map((x) => kart(esyaSVG(x), x.ad, vurgu(x.not), `${eras[x.era].name} · değeri ${esyaDeger(x, st.era)}`)).join('')}${h.length ? '' : '<p class="g-bos">Heyben boş. İlk eşyanı bu çağın sonunda seçeceksin.</p>'}`;
    },
    tarih() {
      const son = st.finished ? st.era : st.era - 1;
      let o = '<p class="g-acik">Hikâye kurmaca, bu notlar gerçek. Bir çağı bitirince notları açılır.</p>';
      for (let n = Math.min(son, 14); n >= 1; n--) o += `<h3>${eras[n].name}</h3><ul>${GERCEKLER[n].map((x) => `<li>${x}</li>`).join('')}</ul>`;
      return son < 1 ? o + '<p class="g-bos">İlk notlar Taş Devri bitince burada olacak.</p>' : o;
    },
    nisan() {
      const l = nisanlar(st);
      return `<p class="g-acik">${l.filter((x) => x.var).length} / ${l.length} nişan</p><div class="g-nisan">${l.map((x) => `<div class="${x.var ? 'var' : ''}"><b>${x.ad}</b><span>${x.ac}</span></div>`).join('')}</div>`;
    },
    ayar() {
      const an = (k, t, v) => `<button class="g-anahtar" role="switch" aria-checked="${v}" data-k="${k}"><span>${t}</span><i></i></button>`;
      const y = yaziBoyu();
      return `${an('muzik', 'Müzik', musicEnabled())}${an('ses', 'Sesler ve ortam', sesAcik())}${an('titre', 'Titreşim', titreAcik())}
        <div class="g-yazi"><span>Yazı boyu</span><div>${[['kucuk', 'Küçük'], ['orta', 'Orta'], ['buyuk', 'Büyük']].map(([v, t]) => `<button data-y="${v}" class="${y === v ? 'on' : ''}">${t}</button>`).join('')}</div></div>
        <button class="btn ghost g-bastan">${st.sandbox ? 'Denemeden çık' : 'En baştan başla'}</button>`;
    },
  };
  const kart = (svg, ad, not, alt = '') => `<div class="g-esya"><div class="g-simge">${svg}</div><p><b>${ad}</b><br>${not}${alt ? `<small>${alt}</small>` : ''}</p></div>`;
  const ciz = () => { p.innerHTML = `<div class="g-ust"><h2>Günlük</h2><button class="g-kapat" aria-label="Kapat">✕</button></div><div class="g-sekme" role="tablist">${SEKME.map(([k, t]) => `<button role="tab" data-s="${k}" aria-selected="${k === sek}">${t}</button>`).join('')}</div><div class="g-govde">${govde[sek]()}</div>`; };
  const kapat = () => { p.classList.add('cik'); setTimeout(() => p.remove(), 220); };
  p.addEventListener('click', (e) => {
    e.stopPropagation();
    const t = e.target.closest('button'); if (!t) return;
    if (t.matches('.g-kapat')) { sfx('dokun'); return kapat(); }
    if (t.dataset.s) { sek = t.dataset.s; ciz(); p.querySelector('[aria-selected=true]').scrollIntoView({ inline: 'center', block: 'nearest' }); return sfx('dokun'); }
    if (t.dataset.y) { yaziBoyu(t.dataset.y); ciz(); return sfx('dokun'); }
    if (t.dataset.k) {
      const k = t.dataset.k, v = t.getAttribute('aria-checked') !== 'true';
      if (k === 'muzik') setMusicEnabled(v); else ayarla(k, v);
      ayarDegisti(); ciz(); return sfx('dokun');
    }
    if (t.matches('.g-bastan')) { p.remove(); bastan(); }
  });
  ciz(); host.appendChild(p); sfx('dokun');
}

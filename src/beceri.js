// Beceri anları: 10-20 saniyelik, tek parmakla oynanan küçük işler. Her zaman geçilebilir.
import { sfx, nota, titre } from './audio/sfx.js';

const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const R = (a, b) => a + Math.random() * (b - a);
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const IPUCU = { vur: 'İbre altın bölgedeyken dokun', denge: 'Basılı tut: yükselir. Bırak: iner', hafiza: 'İzle, sonra aynı sırayla dokun', ayna: 'Aynadaki görüntüsünü bul', mors: 'Nokta: kısa dokun. Çizgi: basılı tut', dizgi: 'Harflere doğru sırayla dokun' };

// Sözün sonucu: true (başardı), false (olmadı), null (geçildi)
export function beceriOyna(host, [tur, baslik, iyi, kotu, opt = {}]) {
  return new Promise((resolve) => {
    const w = el(`<div class="beceri" role="dialog" aria-label="${baslik}"><div class="b-kart"><h2>${baslik}</h2><p class="b-ipucu">${IPUCU[tur]}</p><div class="b-alan"></div><div class="b-puan"></div><button class="b-gec">Geç</button></div></div>`);
    const alan = w.querySelector('.b-alan'), puan = w.querySelector('.b-puan');
    let bitti = false, temiz = () => {};
    const son = (ok) => {
      if (bitti) return; bitti = true; temiz();
      if (ok === null) { w.remove(); return resolve(null); }
      w.querySelector('.b-gec').remove();
      alan.classList.add('dondu');
      puan.innerHTML = ''; puan.appendChild(el(`<p class="b-son ${ok ? 'iyi' : ''}">${ok ? iyi : kotu}</p>`));
      sfx(ok ? 'basari' : 'olmadi'); titre(ok ? [20, 60, 30] : 25);
      setTimeout(() => { w.classList.add('cik'); setTimeout(() => { w.remove(); resolve(ok); }, 260); }, 1700);
    };
    w.addEventListener('click', (e) => { e.stopPropagation(); if (e.target.closest('.b-gec')) son(null); });
    host.appendChild(w);
    const noktalar = (n, d) => { puan.innerHTML = Array.from({ length: n }, (_, i) => `<i class="${d[i] === undefined ? '' : d[i] ? 'ok' : 'no'}"></i>`).join(''); };
    temiz = OYUN[tur]({ alan, son, noktalar, opt }) || temiz;
  });
}

const OYUN = {
  // İbre yayda gidip gelir; altın dilimdeyken dokun. Üç vuruş, dilim her seferinde daralır.
  vur({ alan, son, noktalar }) {
    const s = el('<svg viewBox="0 0 300 190" class="b-svg"><path d="M30 165 A120 120 0 0 1 270 165" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="26" stroke-linecap="round"/><path class="dilim" fill="none" stroke="var(--vurgu)" stroke-width="26"/><g class="ibre"><path d="M150 165 L145 40 L150 28 L155 40Z" fill="#fff6e4"/><circle cx="150" cy="165" r="12" fill="#fff6e4"/></g><g class="kiv"></g></svg>');
    alan.appendChild(s);
    const d = []; let c = 0, g = 0, a = 0, t0 = performance.now(), raf = 0, bekle = false;
    const P = (deg, r) => [150 + Math.sin(deg * Math.PI / 180) * r, 165 - Math.cos(deg * Math.PI / 180) * r];
    const kur = () => { g = [15, 12, 9.5][d.length]; c = R(-55, 55); const [x1, y1] = P(c - g, 120), [x2, y2] = P(c + g, 120); s.querySelector('.dilim').setAttribute('d', `M${x1} ${y1} A120 120 0 0 1 ${x2} ${y2}`); noktalar(3, d); bekle = false; t0 = performance.now() - R(0, 900); };
    const dongu = (n) => { raf = requestAnimationFrame(dongu); if (bekle) return; a = Math.sin((n - t0) / [520, 440, 370][Math.min(2, d.length)]) * 78; s.querySelector('.ibre').setAttribute('transform', `rotate(${a} 150 165)`); };
    const vur = (e) => {
      e.preventDefault(); if (bekle || d.length >= 3) return; bekle = true;
      const ok = Math.abs(a - c) <= g + 2; d.push(ok); noktalar(3, d); sfx(ok ? 'cekic' : 'kilit'); titre(ok ? 25 : 8);
      if (ok) { const [x, y] = P(a, 120); s.querySelector('.kiv').innerHTML = Array.from({ length: 9 }, (_, i) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#ffd98a" style="--dx:${Math.cos(i * 0.7) * R(22, 50)}px;--dy:${Math.sin(i * 0.7) * R(22, 50)}px"/>`).join(''); }
      if (d.length === 3) setTimeout(() => son(d.filter(Boolean).length >= 2), 420); else setTimeout(kur, 520);
    };
    kur(); raf = requestAnimationFrame(dongu); alan.addEventListener('pointerdown', vur);
    return () => cancelAnimationFrame(raf);
  },
  // Basılı tutunca yükselen top, gezinen bölgenin içinde kalmalı. 8 saniye.
  denge({ alan, son, noktalar }) {
    const s = el('<svg viewBox="0 0 300 210" class="b-svg"><rect x="118" y="8" width="64" height="194" rx="32" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.2)" stroke-width="2"/><rect class="bolge" x="118" width="64" height="66" rx="22" fill="var(--vurgu)" opacity=".5"/><circle class="top" cx="150" r="16" fill="#fff6e4"/><circle cx="240" cy="105" r="28" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="8"/><circle class="sure" cx="240" cy="105" r="28" fill="none" stroke="var(--vurgu)" stroke-width="8" stroke-dasharray="176" transform="rotate(-90 240 105)"/></svg>');
    alan.appendChild(s); noktalar(0, []);
    const top = s.querySelector('.top'), bolge = s.querySelector('.bolge'), sure = s.querySelector('.sure');
    let y = 130, v = 0, bas = false, t = 0, ic = 0, basladi = false, last = performance.now(), raf = 0; const f1 = R(0, 6), f2 = R(0, 6);
    const dongu = (n) => {
      raf = requestAnimationFrame(dongu);
      const dt = Math.min(0.04, (n - last) / 1000); last = n;
      const b = 72 + Math.sin(t * 0.9 + f1) * 42 + Math.sin(t * 2.1 + f2) * 16;
      bolge.setAttribute('y', b);
      if (basladi) {
        t += dt; v += (bas ? -330 : 300) * dt; v *= 0.985; y += v * dt;
        if (y < 26) { y = 26; v = 0; } if (y > 184) { y = 184; v = 0; }
        const icerde = y > b - 4 && y < b + 70; if (icerde) ic += dt;
        bolge.setAttribute('opacity', icerde ? 0.85 : 0.35);
        sure.setAttribute('stroke-dashoffset', 176 * Math.min(1, t / 8));
        if (t >= 8) { cancelAnimationFrame(raf); son(ic / 8 >= 0.55); }
      }
      top.setAttribute('cy', y);
    };
    const as = (e) => { e.preventDefault(); basladi = true; bas = true; }, bi = () => { bas = false; };
    alan.addEventListener('pointerdown', as); addEventListener('pointerup', bi); addEventListener('pointercancel', bi);
    raf = requestAnimationFrame(dongu);
    return () => { cancelAnimationFrame(raf); removeEventListener('pointerup', bi); removeEventListener('pointercancel', bi); };
  },
  // Parlayan simgeleri aynı sırayla tekrarla: 3, 4, 5 adım.
  hafiza({ alan, son, noktalar, opt }) {
    const SET = {
      hayvan: ['M8 34 Q10 18 26 18 L38 8 L40 20 Q46 30 36 36 L14 38Z', 'M25 6 L4 22 L18 24 L25 44 L32 24 L46 22Z', 'M10 26 q8 -16 16 0 t16 0 M10 38 q8 -16 16 0 t16 0', 'M10 34 V22 H36 L42 12 M16 34 V44 M32 34 V44 M10 34 H36 V22'],
      civi: ['M10 12 L22 18 L10 24Z M22 18 H42', 'M12 10 L25 22 L38 10Z M25 22 V44', 'M10 10 l10 5 l-10 5Z M26 10 l10 5 l-10 5Z M10 30 l10 5 l-10 5Z M26 30 l10 5 l-10 5Z', 'M8 40 L22 10 L28 24 L42 18'],
      yildiz: ['M25 6 L30 20 L45 20 L33 29 L38 44 L25 35 L12 44 L17 29 L5 20 L20 20Z', 'M34 8 A19 19 0 1 0 42 34 A15 15 0 1 1 34 8Z', 'M25 6 L28 22 L44 25 L28 28 L25 44 L22 28 L6 25 L22 22Z', 'M8 38 L18 14 L32 26 L44 10'],
      renk: ['M25 7 L43 25 L25 43 L7 25Z', 'M25 8 A17 17 0 1 1 24.9 8Z', 'M9 9 H41 V41 H9Z', 'M25 8 L44 41 H6Z'],
    }[opt.set || 'renk'];
    const RENK = ['#e8835a', '#5fc3c9', '#f2c230', '#b58bff'];
    const iz = el(`<div class="b-dort">${SET.map((d, i) => `<button style="--c:${RENK[i]}" data-i="${i}" aria-label="${i + 1}"><svg viewBox="0 0 50 50"><path d="${d}" fill="${RENK[i]}" fill-opacity=".35" stroke="${RENK[i]}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/></svg></button>`).join('')}</div>`);
    alan.appendChild(iz);
    const b = [...iz.children]; let dizi = [], adim = 0, dinle = false, tur = 0, dur = false; const d = [];
    const yak = (i, ms = 330) => { b[i].classList.add('yan'); nota(i); setTimeout(() => b[i].classList.remove('yan'), ms); };
    const oynat = async () => {
      dinle = false; iz.classList.add('izle'); noktalar(3, d);
      dizi = []; while (dizi.length < 3 + tur) { const n = Math.floor(R(0, 4)); if (n !== dizi[dizi.length - 1]) dizi.push(n); }
      await new Promise((r) => setTimeout(r, 650));
      for (const i of dizi) { if (dur) return; yak(i); await new Promise((r) => setTimeout(r, 520 - tur * 50)); }
      adim = 0; dinle = true; iz.classList.remove('izle');
    };
    iz.addEventListener('pointerdown', (e) => {
      const t = e.target.closest('button'); if (!t || !dinle) return; e.preventDefault();
      const i = Number(t.dataset.i); yak(i, 200); titre(8);
      if (i !== dizi[adim]) { dinle = false; d.push(false); sfx('kilit'); }
      else if (++adim === dizi.length) { dinle = false; d.push(true); } else return;
      noktalar(3, d); tur++;
      if (d.filter(Boolean).length >= 2 || d.length === 3 || d.filter((x) => !x).length >= 2) setTimeout(() => son(d.filter(Boolean).length >= 2), 500); else setTimeout(oynat, 450);
    });
    oynat();
    return () => { dur = true; };
  },
  // Mühür ve kurşun harf ters kazılır: verilen izin aynadaki halini bul.
  ayna({ alan, son, noktalar }) {
    const SEKIL = ['M12 8 V42 H34 V34 H22 V8Z', 'M10 40 L20 10 H40 V20 H28 L22 40Z', 'M10 10 H38 V20 H22 V26 H32 V34 H22 V42 H10Z', 'M12 42 V18 Q12 8 24 8 H40 V18 H26 V26 H36 V34 H26 V42Z', 'M8 30 Q8 12 26 12 L40 8 L38 20 Q44 32 34 38 L30 28 L20 40Z', 'M10 12 L30 8 L26 20 L42 24 L20 44 L22 30 L10 28Z', 'M14 8 H24 V24 L40 36 L32 44 L14 30Z'];
    const d = []; let sec = shuffle(SEKIL);
    const g = (p, tr) => `<svg viewBox="0 0 50 50"><path d="${p}" fill="currentColor" transform="${tr}"/></svg>`;
    const kur = () => {
      noktalar(3, d); const p = sec[d.length];
      const sik = shuffle([['translate(50 0) scale(-1 1)', true], ['', false], ['translate(0 50) scale(1 -1)', false]]);
      alan.innerHTML = `<div class="b-ayna"><div class="b-hedef">${g(p, '')}</div><div class="b-uc">${sik.map(([t, ok]) => `<button data-ok="${ok ? 1 : 0}" aria-label="Seçenek">${g(p, t)}</button>`).join('')}</div></div>`;
    };
    kur();
    let bekle = false;
    alan.addEventListener('pointerdown', (e) => {
      const t = e.target.closest('button'); if (!t || bekle || d.length >= 3) return; e.preventDefault(); bekle = true;
      const ok = t.dataset.ok === '1'; d.push(ok); t.classList.add(ok ? 'ok' : 'no'); if (!ok) alan.querySelector('[data-ok="1"]').classList.add('ok');
      sfx(ok ? 'cekic' : 'kilit'); noktalar(3, d);
      setTimeout(() => { bekle = false; if (d.length === 3) son(d.filter(Boolean).length >= 2); else kur(); }, 620);
    });
  },
  mors({ alan, son, noktalar, opt }) {
    const M = { A: '.-', B: '-...', E: '.', I: '..', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', R: '.-.', S: '...', T: '-', U: '..-' };
    const k = [...(opt.kelime || 'NAR')]; let h = 0, s = 0, hata = 0, t0 = 0; noktalar(0, []);
    alan.innerHTML = `<div class="b-mors"><div class="b-harfler">${k.map((c) => `<div><b>${c}</b><span>${[...M[c]].map((x) => `<i class="${x === '.' ? 'n' : 'c'}"></i>`).join('')}</span></div>`).join('')}</div><button class="b-tus" aria-label="Maniple"></button></div>`;
    const tus = alan.querySelector('.b-tus'), H = [...alan.querySelectorAll('.b-harfler > div')];
    const isaret = () => H.forEach((x, i) => { x.classList.toggle('sira', i === h); [...x.querySelectorAll('i')].forEach((y, j) => y.classList.toggle('dolu', i < h || (i === h && j < s))); });
    const as = (e) => { e.preventDefault(); if (h >= k.length) return; t0 = performance.now(); tus.classList.add('bas'); nota('mors'); };
    const bi = () => {
      if (!t0) return; const ms = performance.now() - t0; t0 = 0; tus.classList.remove('bas'); nota('dur');
      const x = ms < 230 ? '.' : '-';
      if (x === M[k[h]][s]) { if (++s === M[k[h]].length) { s = 0; h++; } } else { hata++; s = 0; sfx('kilit'); H[h].classList.remove('shake'); void H[h].offsetWidth; H[h].classList.add('shake'); }
      isaret(); if (h === k.length) setTimeout(() => son(hata <= 3), 350); else if (hata > 6) son(false);
    };
    tus.addEventListener('pointerdown', as); addEventListener('pointerup', bi); addEventListener('pointercancel', bi); isaret();
    return () => { nota('dur'); removeEventListener('pointerup', bi); removeEventListener('pointercancel', bi); };
  },
  dizgi({ alan, son, noktalar, opt }) {
    const k = [...opt.kelime]; let i = 0, hata = 0; noktalar(3, []);
    let tas = shuffle(k); while (tas.join('') === opt.kelime) tas = shuffle(k);
    alan.innerHTML = `<div class="b-dizgi"><div class="b-satir">${k.map(() => '<i></i>').join('')}</div><div class="b-taslar">${tas.map((c) => `<button data-c="${c}">${c}</button>`).join('')}</div><p class="b-kelime">${opt.kelime}</p></div>`;
    const kel = alan.querySelector('.b-kelime'); setTimeout(() => kel.classList.add('sol'), 1500); // kelimeyi bir an göster, sonra sil
    alan.addEventListener('pointerdown', (e) => {
      const t = e.target.closest('button'); if (!t || t.disabled) return; e.preventDefault();
      if (t.dataset.c === k[i]) { alan.querySelectorAll('.b-satir i')[i].textContent = k[i]; t.disabled = true; i++; sfx('dokun'); if (i === k.length) setTimeout(() => son(hata < 3), 350); }
      else { hata++; sfx('kilit'); t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake'); noktalar(3, Array(Math.min(3, hata)).fill(false)); if (hata >= 3) son(false); }
    });
  },
};

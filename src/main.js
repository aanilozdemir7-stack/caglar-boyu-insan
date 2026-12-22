import '@fontsource/alegreya/latin-800.css';
import '@fontsource/alegreya/latin-ext-800.css';
import '@fontsource/alegreya-sans/latin-500.css';
import '@fontsource/alegreya-sans/latin-ext-500.css';
import '@fontsource/alegreya-sans/latin-800.css';
import '@fontsource/alegreya-sans/latin-ext-800.css';
import './style.css';
import { App as CapApp } from '@capacitor/app';
import { Capacitor, SystemBars } from '@capacitor/core';
import { avatarSVG, avatarThumb, CATEGORIES, DEFAULT_AVATAR, normalizeAvatar, randomAvatar } from './art/avatar.js';
import { sceneSVG, hands, viewBoxFor } from './art/scenes.js';
import './art/scenes2.js';
import { panorama, walker } from './art/scenes3.js';
import './art/scenes4.js';
import './art/scenes5.js';
import { yankiSec, hatiralar } from './story/yankilar.js';
import { attachOlaylar } from './story/olaylar2.js';
import { attachYan } from './story/yanhikaye.js';
import { TAS, SONLAR } from './story/yarimtas.js';
import { cagEsyalari, esyaBul, esyaSVG, tasSVG } from './story/heybe.js';
import { beceriBul } from './story/beceriler.js';
import { beceriOyna, BEDEN_ISI } from './beceri.js';
import { gunlukAc, nisanlar, tasPortre, yaziBoyu } from './gunluk.js';
import { setFx, stopFx } from './fx.js';
import { sfx, titre, setAmbience, stopAmbience } from './audio/sfx.js';
import { ERA1 } from './story/cag1.js';
import { attachNights } from './story/geceler.js';
import { ERA2 } from './story/cag2.js';
import { ERA3 } from './story/cag3.js';
import { ERA4 } from './story/cag4.js';
import { ERA5 } from './story/cag5.js';
import { ERA6 } from './story/cag6.js';
import { ERA7 } from './story/cag7.js';
import { ERA8 } from './story/cag8.js';
import { ERA9 } from './story/cag9.js';
import { ERA10 } from './story/cag10.js';
import { ERA11 } from './story/cag11.js';
import { ERA12 } from './story/cag12.js';
import { ERA13 } from './story/cag13.js';
import { ERA14 } from './story/cag14.js';
import { newGame, load, save, wipe, yolYukle, yolYaz, canAfford, applyEffect, snapshot } from './state.js';
import { getScene, applyChoice } from './engine.js';
import { caglariBagla, sonsuzBaslat, gunTohumu, uyariAl, NIMET } from './sonsuz.js';
import { initMusic, setEra as musicEra, setMood, musicEnabled, setMusicEnabled, pauseMusic, resumeMusic } from './audio/music.js';

// Yangın, deprem, salgın gibi ağır sahnelerde müzik çekilir (ezgi seyrekleşir, ritim susar).
const DARK_BG = new Set(['firtina', 'firtina_deniz', 'nehir_tasma', 'karanlik', 'yangin_sehir', 'ahsap_yangin', 'veba', 'kosedag', 'deprem_gece', 'cadir_kent', 'tutulma', 'maden_ic']);

const muzikBtn = () => `<button class="muzik${musicEnabled() ? '' : ' off'}" aria-label="Müzik">♪</button>`;
function toggleMusic(btn) {
  const on = setMusicEnabled(!musicEnabled());
  btn.classList.toggle('off', !on);

}

const ERAS = { 1: ERA1, 2: ERA2, 3: ERA3, 4: ERA4, 5: ERA5, 6: ERA6, 7: ERA7, 8: ERA8, 9: ERA9, 10: ERA10, 11: ERA11, 12: ERA12, 13: ERA13, 14: ERA14 };
attachOlaylar(Object.values(ERAS));
attachYan(Object.values(ERAS));
attachNights(Object.values(ERAS));
caglariBagla(ERAS);
const app = document.getElementById('app');
let st = null;

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = (s) => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');
const up = (s) => s.toLocaleUpperCase('tr-TR');
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

// ---------- Başlık ----------
async function titleScreen() {
  const saved = await load(), yol = await yolYukle();
  theme(saved?.era || 1);
  const s = el(`<div class="screen title-screen">
    <div class="pano">${panorama()}${walker()}</div>
    ${muzikBtn()}
    <h1 class="logo">Çağlar Boyu<em>İnsan</em></h1>
    <p class="subtitle">Taş Devri'nden yarına. Her seçim kalıcı.</p>
    <div class="menu">${saved ? '<button class="btn" data-a="devam">Devam et<small>' + `Çağ ${saved.era} · ${esc(ERAS[saved.era].name)}` + '</small></button>' : ''}
    <button class="btn ${saved ? 'ghost' : ''}" data-a="yeni">${saved ? 'En baştan başla' : 'Yeni oyun'}</button>
    <button class="btn ghost" data-a="sonsuz">Sonsuz Yol${yol.rekor ? `<small>Rekor: ${yol.rekor} durak</small>` : ''}</button></div>
  </div>`);
  s.addEventListener('click', async (e) => {
    const mb = e.target.closest('.muzik');
    if (mb) return toggleMusic(mb);
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'devam') { st = saved; st.avatar = normalizeAvatar(st.avatar); st.finished ? endScreen() : startScene(); }
    if (a === 'sonsuz') yolGiris(saved?.avatar);
    if (a === 'yeni') {
      if (saved) confirmRestart(() => avatarScreen(saved.avatar));
      else avatarScreen(DEFAULT_AVATAR);
    }
  });
  show(s);
}

// ---------- Sonsuz Yol ----------
const bugun = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
async function yolGiris(avatar) {
  const v = await yolYukle(), devam = v.st && !v.st.bitti, g = v.gunluk?.tarih === bugun() ? v.gunluk.dur : 0;
  theme(5);
  const s = el(`<div class="screen era-card opening yol-ekran">
    <div class="era-back">${sceneSVG(`catal-${1 + new Date().getDate() % 7}-${8 + new Date().getDate() % 7}`, avatar || DEFAULT_AVATAR, innerWidth, innerHeight)}</div>
    <div class="era-text">
      <h1 class="era-name">Sonsuz Yol</h1>
      <p class="subtitle">Zaman karışmış. Her çatal başka bir çağa çıkıyor. Enerjin bitene kadar yürü.</p>
      ${v.rekor ? `<div class="era-meta">Rekorun: ${v.rekor} durak</div>` : ''}
      <div class="yol-dug">
        ${devam ? `<button class="btn" data-a="devam">Yola devam et<small>${v.st.sonsuz.dur}. duraktasın</small></button>` : ''}
        <button class="btn ${devam ? 'ghost' : ''}" data-a="yeni">Yeni yola çık${devam ? '<small>Yarım kalan yol silinir</small>' : ''}</button>
        <button class="btn ghost" data-a="gun">Bugünün yolu<small>${g ? `Bugünkü en iyin: ${g} durak` : 'Herkese aynı çatal, her gün yenisi'}</small></button>
        <button class="btn ghost small" data-a="geri">Geri</button>
      </div>
    </div></div>`);
  s.addEventListener('click', async (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (!a || s.dataset.ok) return;
    if (a === 'geri') return titleScreen();
    s.dataset.ok = '1'; stage = null;
    if (a === 'devam') { st = v.st; st.avatar = normalizeAvatar(st.avatar); return startScene(); }
    st = newGame(normalizeAvatar(avatar || randomAvatar()));
    sonsuzBaslat(st, a === 'gun' ? gunTohumu(bugun()) : Math.floor(Math.random() * 2 ** 31), a === 'gun' ? bugun() : '');
    await save(st); sfx('cag'); startScene();
  });
  show(s);
}
async function yolSonu() {
  stage = null; stopFx(); stopAmbience();
  const s0 = st.sonsuz, v = await yolYukle(), eski = v.rekor || 0, rekor = s0.dur > eski;
  const gunluk = s0.gunluk ? { tarih: s0.gunluk, dur: Math.max(s0.dur, v.gunluk?.tarih === s0.gunluk ? v.gunluk.dur : 0) } : v.gunluk;
  await yolYaz({ ...v, st: null, rekor: Math.max(eski, s0.dur), gunluk });
  const cag = Object.keys(s0.ziyaret).length, max = Math.max(1, ...Object.values(s0.ziyaret));
  const avatar = st.avatar;
  const s = el(`<div class="screen era-card game-end">
    <div class="av-preview">${avatarSVG(avatar, { era: st.era })}</div>
    <div class="era-text">
      <div class="era-no">${rekor && eski ? 'YENİ REKOR' : s0.gunluk ? 'BUGÜNÜN YOLU' : 'YOLUN SONU'}</div>
      <h1 class="era-name">${s0.dur} durak</h1>
      <div class="era-meta">${cag} ayrı çağdan geçtin.${!rekor ? ` Rekorun ${eski} durak.` : ''} Son durağın: ${esc(ERAS[st.era].name)}.</div>
      <div class="yol-harita">${Object.keys(ERAS).map((n) => `<i class="${s0.ziyaret[n] ? 'var' : ''}" style="--h:${((s0.ziyaret[n] || 0) / max) * 100}%"><b>${n}</b></i>`).join('')}</div>
      ${s0.iz.length ? `<div class="hatira"><h2>Yolda kalan izler</h2>${s0.iz.slice(-6).map((t) => `<p>${esc(t)}</p>`).join('')}</div>` : ''}
      <button class="btn" data-a="tekrar">Yeniden yola çık</button>
      <button class="btn ghost" data-a="ana">Ana ekran</button>
    </div></div>`);
  s.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'tekrar') yolGiris(avatar);
    if (a === 'ana') titleScreen();
  });
  st = null; show(s); sfx(rekor ? 'basari' : 'cag');
}

// ---------- Avatar ----------
function avatarScreen(initial) {
  const av = normalizeAvatar(initial || DEFAULT_AVATAR);
  let cat = 0;
  const s = el(`<div class="screen avatar-screen">
    <div class="av-left">
      <h2>Kendini yarat</h2>
      <div class="av-preview big"></div>
      <button class="btn ghost small" data-a="rastgele">🎲 Rastgele</button>
    </div>
    <div class="av-right">
      <div class="av-tabs">${CATEGORIES.map(([, t], i) => `<button class="tab" data-c="${i}">${t}</button>`).join('')}</div>
      <div class="av-grid"></div>
      <button class="btn" data-a="basla">Yolculuğa başla</button>
    </div>
  </div>`);
  const grid = s.querySelector('.av-grid');
  const drawGrid = () => {
    const [k, , opts, list] = CATEGORIES[cat];
    s.querySelectorAll('.tab').forEach((t, i) => t.classList.toggle('on', i === cat));
    if (opts === 'swatch') {
      grid.className = 'av-grid swatches';
      grid.innerHTML = list.map((c, i) => `<button class="sw ${av[k] === i ? 'on' : ''}" data-v="${i}" style="background:${c}" aria-label="${i + 1}"></button>`).join('');
    } else {
      grid.className = 'av-grid';
      grid.innerHTML = opts.map(([v, t]) => `<button class="opt ${av[k] === v ? 'on' : ''}" data-v="${v}">${avatarThumb({ ...av, [k]: v })}<span>${t}</span></button>`).join('');
    }
  };
  const draw = () => { s.querySelector('.av-preview').innerHTML = avatarSVG(av); drawGrid(); };
  s.addEventListener('click', async (e) => {
    const tab = e.target.closest('[data-c]');
    if (tab) { cat = Number(tab.dataset.c); drawGrid(); tab.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); return; }
    const opt = e.target.closest('[data-v]');
    if (opt) {
      const [k, , opts] = CATEGORIES[cat];
      av[k] = opts === 'swatch' ? Number(opt.dataset.v) : opt.dataset.v;
      draw();
      return;
    }
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'rastgele') { Object.assign(av, randomAvatar()); draw(); }
    if (a === 'basla') {
      await wipe();
      st = newGame(av);
      st.scene = ERAS[st.era].start;
      st.eraStarts = { 1: snapshot(st) };
      await save(st);
      eraCard();
    }
  });
  draw();
  show(s);
}

// ---------- Çağ kartı ----------
// Çağların zaman çizgisi: hangi çağdasın, kaç çağ geride kaldı.
const timeline = (n) => `<div class="tl" aria-hidden="true">${Object.keys(ERAS).map((k) => `<i class="${k < n ? 'past' : Number(k) === n ? 'now' : ''}"></i>`).join('')}</div>`;

function eraCard(carry) {
  const era = ERAS[st.era];
  theme(st.era);
  stopAmbience();
  const first = era.scenes[era.start];
  const s = el(`<div class="screen era-card opening">
    <div class="era-back">${sceneSVG(first.bg, st.avatar, innerWidth, innerHeight)}</div>
    <div class="av-preview">${avatarSVG(st.avatar, { era: st.era })}</div>
    <div class="era-text">
      <div class="era-no">ÇAĞ ${st.era}</div>
      <h1 class="era-name">${esc(era.name)}</h1>
      <div class="era-meta">${era.year} · ${era.place}${era.region && era.region !== era.place ? ` (${era.region})` : ''}</div>
      ${carry ? `<p class="subtitle">${carry}</p>` : ''}
      ${timeline(st.era)}
      <div class="tap-hint">Başlamak için dokun</div>
    </div>
  </div>`);
  s.addEventListener('click', () => { sfx('dokun'); startScene(); }, { once: true });
  show(s);
  sfx('cag');
}

// ---------- Rüya: önceki çağlardaki kararların yankısı ----------
function dream(lines, done) {
  theme(st.era);
  const all = [st.era === 2 ? 'Uykunda bir *akbaba* dönüyor. "Gördüğün her şeyi hatırla," demişti.' : 'Uykunda *akbaba* yine geliyor.', ...lines];
  const s = el(`<div class="screen dream">
    <svg class="dream-sky" viewBox="${innerWidth > innerHeight ? '-300 124 1000 462' : '0 0 400 800'}" preserveAspectRatio="xMidYMid slice">${dreamArt()}</svg>
    <div class="dream-text"></div><div class="tap-hint"></div></div>`);
  const box = s.querySelector('.dream-text'), hint = s.querySelector('.tap-hint');
  let i = 0;
  const next = () => {
    if (i >= all.length) { s.classList.add('out'); setTimeout(done, 450); return; }
    box.appendChild(el(`<p>${fmt(all[i++])}</p>`));
    hint.textContent = i < all.length ? 'Devam etmek için dokun' : 'Uyanmak için dokun';
    sfx('ruya');
  };
  s.addEventListener('click', () => { if (!s.classList.contains('out')) next(); });
  show(s);
  next();
}
function dreamArt() {
  let stars = '';
  for (let i = 0; i < 150; i++) stars += `<circle cx="${((i * 97) % 1000) - 300}" cy="${(i * i * 31) % 800}" r="${0.5 + (i % 4) * 0.35}" class="${i % 3 ? '' : 'a-twinkle'}" style="animation-delay:-${i % 5}s"/>`;
  return `<defs><radialGradient id="dg" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#4a3a86"/><stop offset=".5" stop-color="#1c1746"/><stop offset="1" stop-color="#080618"/></radialGradient></defs><rect x="-400" width="1200" height="800" fill="url(#dg)"/><g fill="#e8e0ff">${stars}</g>
    <circle cx="200" cy="230" r="96" fill="#f0e8d0" opacity=".9"/><circle cx="200" cy="230" r="130" fill="#f0e8d0" opacity=".12"/>
    <g class="vulture"><g fill="#120c26"><g class="wing-l"><path d="M196 236 Q150 190 92 196 Q58 200 30 226 L52 224 L36 244 L62 236 L52 258 L80 244 L76 268 L104 250 L108 272 L132 252 Q168 256 196 256Z"/></g><g class="wing-r"><path d="M204 236 Q250 190 308 196 Q342 200 370 226 L348 224 L364 244 L338 236 L348 258 L320 244 L324 268 L296 250 L292 272 L268 252 Q232 256 204 256Z"/></g>
    <path d="M186 238 Q200 222 214 238 Q216 268 200 288 Q184 268 186 238Z M190 282 L180 312 L200 302 L220 312 L210 282Z"/><path d="M194 234 Q190 214 200 206 Q212 204 212 214 L220 220 L210 222 Q208 232 206 238Z"/></g></g>`;
}

// ---------- Oyun ----------
let stage = null;
let lineIdx = 0;
let lines = [];

function buildStage() {
  stage = el(`<div class="stage">
    <div class="layer bg-layer"></div>
    <canvas class="layer fx"></canvas>
    <div class="layer scrim"></div>
    <div class="layer hands-layer"></div>
    <div class="hud">
      <div class="card"><div class="k">YIL</div><div class="v" data-h="yil"></div></div>
      <div class="card"><div class="k">PARA</div><div class="v" data-h="para"></div></div>
      <div class="card"><div class="k">ENERJİ</div><div class="v" data-h="enerji"></div><div class="bar"><i></i></div></div>
    </div>
    <div class="tag"></div>
    <button class="menu-btn" aria-label="Günlük"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 6.5C9.5 4.6 6.500 4.300 3 4.500V18.500C6.500 18.300 9.500 18.600 12 20.500C14.500 18.600 17.500 18.300 21 18.500V4.500C17.500 4.300 14.500 4.600 12 6.500ZM12 6.500V20.500"/></svg></button>
    <div class="kisi"></div>
    <div class="text"></div>
    <div class="next-hint tap-hint"></div>
    <div class="choices"></div>
  </div>`);
  stage.addEventListener('click', (e) => {
    if (e.target.closest('.menu-btn')) return gunluk();
    if (e.target.closest('.choices')) return;
    advance();
  });
  show(stage);
}

function gunluk() {
  stage.querySelector('.menu-btn').classList.remove('yeni');
  if (st.sonsuz) {
    return gunlukAc(app, st, ERAS, {
      yol: NIMET, bastan: () => yolSonu(), anaEkran: () => { stage = null; stopFx(); stopAmbience(); st = null; titleScreen(); },
      ayarDegisti: () => { if (stage?.isConnected) setAmbience(stage.querySelector('.bg-layer').dataset.bg); },
    });
  }
  gunlukAc(app, st, ERAS, {
    bastan: () => (st.sandbox ? leaveSandbox() : confirmRestart(() => avatarScreen(st.avatar))),
    ayarDegisti: () => { if (stage?.isConnected) setAmbience(stage.querySelector('.bg-layer').dataset.bg); },
  });
}

// Yeni kazanılan nişanları bildirir.
function nisanBak() {
  if (st.sandbox || st.sonsuz) return;
  const yeni = nisanlar(st).filter((x) => x.var && !(st.nisan || []).includes(x.ad));
  if (!yeni.length) return;
  st.nisan = [...(st.nisan || []), ...yeni.map((x) => x.ad)];
  if (!stage?.isConnected) return;
  setTimeout(() => { if (stage?.isConnected) { toast(`Nişan: ${yeni[0].ad}`, 'nisan'); sfx('basari'); stage.querySelector('.menu-btn').classList.add('yeni'); } }, 2300);
}

function hud(prev) {
  const era = ERAS[st.era];
  const set = (k, html, changed) => {
    const n = stage.querySelector(`[data-h="${k}"]`);
    n.innerHTML = html;
    if (changed) { n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump'); }
  };
  set('yil', st.yil || era.year);
  set('para', `${st.para}<small>${st.birim || era.currency}</small>`, prev && prev.para !== st.para);
  set('enerji', `%${st.enerji}`, prev && prev.enerji !== st.enerji);
  const bar = stage.querySelector('.bar i');
  bar.style.transform = `scaleX(${st.enerji / 100})`;
  bar.classList.toggle('low', st.enerji < 25);
  stage.querySelector('.tag').textContent = st.sonsuz ? `${up(era.name)} · DURAK ${st.sonsuz.dur}` : `${up(st.yer || era.place)} · GÜN ${st.day}`;
}

function startScene(prev) {
  const era = ERAS[st.era];
  theme(st.era);
  const sc = getScene(era, st);
  if (!sc || sc.end) {
    if (st.sonsuz) return yolSonu();
    if (st.sandbox) return sandboxEnd();
    st.finished = true; save(st); return endScreen();
  }
  if (!stage || !stage.isConnected) buildStage();
  setMood(sc.mood === 'dark' || DARK_BG.has(sc.bg) ? 'dark' : 'calm');
  if (sc.day && !st.sonsuz) st.day = sc.day;
  if (sc.year) st.yil = sc.year;
  if (sc.currency) st.birim = sc.currency;
  if (sc.place) st.yer = sc.place;
  stage.classList.remove('choosing', 'kalabalik');
  stage.classList.toggle('text-top', !!sc.textTop);

  const bgLayer = stage.querySelector('.bg-layer');
  const key = sc.bg + '|' + st.scene;
  if (bgLayer.dataset.bg !== sc.bg) {
    // Yeni sahne eskisinin üstüne yumuşakça açılır.
    const olds = [...bgLayer.children];
    bgLayer.appendChild(el(`<div class="layer bg-wrap cam${1 + Math.floor(Math.random() * 3)}">${sceneSVG(sc.bg, st.avatar, innerWidth, innerHeight)}</div>`));
    setTimeout(() => olds.forEach((n) => n.remove()), 850);
    bgLayer.dataset.bg = sc.bg;
    setFx(stage.querySelector('.fx'), sc.bg);
    setAmbience(sc.bg);
  }
  const hl = stage.querySelector('.hands-layer');
  const poz = `${sc.hands}|${st.era}`; // Sonsuz Yol'da çağ, dolayısıyla giysi de sahneden sahneye değişir
  if (hl.dataset.pose !== poz) { hl.innerHTML = hands(sc.hands, st.avatar, st.era); hl.dataset.pose = poz; }

  // Yarım Taş taşıyıcısı ya da heybeden çıkan eşya: çerçeveli bir portre olarak gösterilir.
  const kb = stage.querySelector('.kisi'), kk = sc.kisi ? 'k' + st.era : sc.esya ? sc.esya.id : '';
  if (kb.dataset.k !== kk) {
    kb.dataset.k = kk;
    kb.className = `kisi${kk ? ' ac' : ''}${sc.esya ? ' esya' : ''}`;
    kb.innerHTML = sc.kisi ? `<div class="k-yuz">${tasPortre(st.era)}</div><div class="k-ad"><i>${tasSVG(sc.kisi.final && st.scene === '__tas_sonuc')}</i>${sc.kisi.ad}</div>` : sc.esya ? `<div class="k-yuz">${esyaSVG(sc.esya)}</div>` : '';
    if (sc.kisi) sfx('tas');
  }

  hud(prev);
  lines = sc.lines.filter((l) => typeof l === 'string' || l.when(st)).map((l) => (typeof l === 'string' ? l : l.text));
  lineIdx = 0;
  stage.querySelector('.text').innerHTML = '';
  stage.querySelector('.choices').innerHTML = '';
  void key;
  showLine();
}

function showLine() {
  const box = stage.querySelector('.text');
  box.querySelectorAll('.line').forEach((n) => n.classList.add('old'));
  const olds = box.querySelectorAll('.line.old');
  olds.forEach((n, i) => { if (i < olds.length - 1) n.remove(); });
  box.appendChild(el(`<div class="line outline">${fmt(lines[lineIdx])}</div>`));
  const last = lineIdx >= lines.length - 1;
  stage.querySelector('.next-hint').textContent = last ? '' : 'Devam etmek için dokun';
  if (last) setTimeout(showChoices, 450);
}

function advance() {
  if (stage.classList.contains('choosing')) return;
  if (lineIdx < lines.length - 1) { lineIdx++; sfx('dokun'); showLine(); }
}

function costText(c) {
  if (!c) return '';
  const p = [];
  if (c.enerji) p.push(`${c.enerji} enerji`);
  if (c.para) p.push(`${c.para} ${st.birim || ERAS[st.era].currency}`);
  return p.join(' · ');
}

// Hiçbir seçeneğe gücün yetmezse oyun kilitlenmesin: dinlenip enerji topla.
const REST = { text: 'Dinlen ve güç topla', effect: { enerji: 30 }, rest: true };

function showChoices() {
  const sc = getScene(ERAS[st.era], st);
  const anyOk = sc.choices.some((c) => (!c.show || c.show(st)) && (!c.req || c.req(st)) && canAfford(st, c.cost));
  if (!anyOk) {
    stage.classList.add('choosing');
    const box = stage.querySelector('.choices');
    box.innerHTML = '';
    // Dinlenmek işe yarayacaksa (yalnızca enerji eksikse) dinlen; para ya da koşul eksikse kilitlenme: vazgeç ve yoluna devam et.
    const restHelps = sc.choices.some((c) => (!c.show || c.show(st)) && (!c.req || c.req(st)) && canAfford({ ...st, enerji: 100 }, c.cost)) && !st.sonsuz;
    if (restHelps) {
      const b = el(`<button class="choice"><span>${REST.text}</span><span class="cost">+30 enerji</span></button>`);
      b.addEventListener('click', async () => { const prev = { para: st.para, enerji: st.enerji }; applyEffect(st, REST.effect); await save(st); hud(prev); showChoices(); });
      box.appendChild(b);
    } else {
      const i = Math.max(0, sc.choices.findIndex((c) => !c.show || c.show(st)));
      const b = el(`<button class="choice"><span>Vazgeç, yoluna devam et</span><span class="cost">gücün yetmiyor</span></button>`);
      b.addEventListener('click', () => choose(i, { free: true }));
      box.appendChild(b);
    }
    return;
  }
  stage.classList.add('choosing');
  stage.querySelector('.next-hint').textContent = '';
  const box = stage.querySelector('.choices');
  box.innerHTML = '';
  box.classList.remove('done');
  stage.classList.toggle('kalabalik', sc.choices.filter((c) => !c.show || c.show(st)).length >= 5);
  sc.choices.forEach((c, i) => {
    if (c.show && !c.show(st)) return;
    const reqOk = !c.req || c.req(st);
    const ok = canAfford(st, c.cost) && reqOk;
    const bec = c.bec || beceriBul(st.era, st.scene, c.text);
    const info = !reqOk ? c.reqText || 'Koşul sağlanmadı' : c.info || costText(c.cost);
    const b = el(`<button class="choice ${ok ? '' : 'locked'}${c.night || c.heybe ? ' night' : ''}" style="animation-delay:${i * 0.08}s">
      <span>${c.night ? '<i class="star">✦</i>' : ''}${esc(c.text)}${bec ? '<small class="bec">beceri</small>' : ''}${c.acik ? `<small class="acik">${fmt(c.acik)}</small>` : ''}</span>${info ? `<span class="cost">${ok ? '' : '🔒 '}${esc(info)}</span>` : ''}</button>`);
    b.addEventListener('click', () => {
      if (!ok) { sfx('kilit'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return; }
      if (box.classList.contains('done')) return;
      box.classList.add('done'); b.classList.add('picked'); // seçilen kart parlar, diğerleri söner
      sfx('sec'); titre(18);
      setTimeout(async () => {
        const sonuc = bec ? await beceriOyna(stage, bec) : null;
        choose(i, bec ? { beceri: sonuc, tur: bec[0] } : {});
      }, 340);
    });
    box.appendChild(b);
  });
}

async function choose(i, opts = {}) {
  const era = ERAS[st.era];
  const sc = getScene(era, st);
  const prev = { para: st.para, enerji: st.enerji };
  const eff = opts.free ? {} : sc.choices[i].effect || {};
  applyChoice(era, st, i, Math.random, opts);
  if (opts.beceri) {
    st.ustalik = (st.ustalik || 0) + 1;
    applyEffect(st, BEDEN_ISI.has(opts.tur) ? { beden: 1, enerji: 5 } : { akil: 1, enerji: 5 });
  }
  nisanBak();
  await save(st); // checkpoint
  const uyari = st.sonsuz && uyariAl(st);
  if (uyari) { toast(uyari, 'nisan'); titre([15, 40, 15]); }
  else if (st.sonsuz && sc.choices[i].to === '@yol') toast(`${ERAS[st.era].name} · ${ERAS[st.era].year}`);
  else if (opts.beceri) toast('Ustalık: +5 enerji', BEDEN_ISI.has(opts.tur) ? 'beden' : 'akil');
  else if (sc.kisi && sc.choices.length > 1) toast((st.soy.sec[st.era] !== undefined && TAS[st.era].choices[i].bag >= 2) ? 'Bağ güçlendi' : 'Taş bunu hatırlayacak', 'tas');
  else if (!sc.hub && !st.sonsuz && sc.choices.filter((x) => !x.show || x.show(st)).length > 1) {
    const a = eff.akil || 0, b = eff.beden || 0;
    if (a > b) { toast('Aklın iz bıraktı', 'akil'); sfx('akil'); } else if (b > a) { toast('Bedenin iz bıraktı', 'beden'); sfx('beden'); } else toast('Seçimin kaydedildi');
  }
  startScene(prev);
}

function toast(msg, kind = '') {
  stage.querySelectorAll('.toast').forEach((n) => n.remove());
  const t = el(`<div class="toast ${kind}">${esc(msg)}</div>`);
  stage.appendChild(t);
  setTimeout(() => t.remove(), 2100);
}

// ---------- Çağ sonu ----------
function eraStats(s, eraNo) {
  const ak = s.akil - (s.eraBase?.akil || 0), be = s.beden - (s.eraBase?.beden || 0);
  return { era: eraNo, akil: ak, beden: be, para: s.para, karar: s.history.filter((h) => h.era === eraNo).length };
}

function endScreen() {
  stage = null; stopFx(); stopAmbience();
  const era = ERAS[st.era];
  if (era.final) return gameEndScreen();
  theme(st.era);
  const nextEra = ERAS[st.era + 1];
  const ak = st.akil - (st.eraBase?.akil || 0), be = st.beden - (st.eraBase?.beden || 0);
  const yol = ak > be ? 'aklını' : be > ak ? 'bedenini' : 'aklınla bedenini dengeli';
  const s = el(`<div class="screen era-card">
    <div class="av-preview">${avatarSVG(st.avatar, { era: st.era })}</div>
    <div class="era-text">
      <div class="era-no">ÇAĞ ${st.era} TAMAMLANDI</div>
      <h1 class="era-name">${esc(era.name)}</h1>
      ${timeline(st.era + 1)}
      <div class="era-meta">Bu çağda çoğunlukla ${yol} kullandın.<br>Kalan: ${st.para} ${st.birim || era.currency} · %${st.enerji} enerji · ${st.history.filter((h) => h.era === st.era || !h.era).length} karar</div>
      <p class="subtitle" style="margin:12px 0 10px">Sıradaki çağ: <b>${era.next.name}</b> — ${era.next.place}, ${era.next.year}${nextEra ? '' : '<br>Bu sürüm burada bitiyor. Kalan çağlar sonraki güncellemede gelecek; ilerlemen kayıtlı.'}</p>
      ${nextEra ? '<button class="btn" data-a="ileri">Sonraki çağa geç</button>' : ''}
      <button class="btn ghost" data-a="bas">En baştan başla</button>
    </div>
  </div>`);
  s.addEventListener('click', async (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'bas') confirmRestart(() => avatarScreen(st.avatar));
    if (a === 'ileri') return heybeSec(ileri);
  });
  const ileri = async () => {
    {
      const ne = ERAS[st.era + 1];
      st.eraLog = (st.eraLog || []).filter((l) => l.era !== st.era).concat([eraStats(st, st.era)]);
      const carry = ne.carry ? ne.carry(st) : '';
      st.era += 1;
      st.eraBase = { akil: st.akil, beden: st.beden };
      st.seen = [];
      st.yil = null;
      st.birim = null;
      st.yer = null;
      st.returnTo = null;
      st.hub = null;
      st.scene = ne.start;
      st.day = 1;
      st.finished = false;
      st.eraStarts = st.eraStarts || {};
      st.eraStarts[st.era] = snapshot(st);
      await save(st);
      const y = yankiSec(st);
      await save(st);
      if (y.length) dream(y, () => eraCard(carry)); else eraCard(carry);
    }
  };
  show(s);
}

// ---------- Heybe: çağdan tek bir eşya al ----------
function heybeSec(done) {
  const l = cagEsyalari(st.era).filter((x) => !(st.heybe || []).includes(x.id));
  if (!l.length || st.heybeSecildi?.includes(st.era)) return done();
  const s = el(`<div class="screen era-card heybe-sec">
    <div class="era-text">
      <h1 class="era-name">Yanına ne alırsın?</h1>
      <p class="subtitle">Bu çağdan yalnızca bir eşya alabilirsin. Gerisi burada kalacak.</p>
      <div class="h-liste">${l.map((x) => `<button data-id="${x.id}"><span class="h-simge">${esyaSVG(x)}</span><span><b>${esc(x.ad)}</b>${fmt(x.not)}</span></button>`).join('')}</div>
      <button class="btn ghost small" data-id="">Hiçbirini alma</button>
    </div></div>`);
  s.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-id]');
    if (!b || s.dataset.ok) return;
    s.dataset.ok = '1';
    st.heybeSecildi = [...(st.heybeSecildi || []), st.era];
    if (b.dataset.id) { st.heybe = [...(st.heybe || []), b.dataset.id]; b.classList.add('on'); sfx('sec'); titre(18); if (st.heybe.length >= 6) st.doluHeybe = true; }
    nisanBak();
    await save(st);
    setTimeout(done, b.dataset.id ? 480 : 0);
  });
  show(s);
}

// ---------- Oyunun sonu ----------
let mainSt = null; // "Ya diğerini seçseydin" denemesi sırasında asıl kayıt

function gameEndScreen() {
  stage = null;
  theme(st.era);
  if (!(st.eraLog || []).some((l) => l.era === st.era)) {
    st.eraLog = (st.eraLog || []).concat([eraStats(st, st.era)]);
    save(st);
  }
  const log = st.eraLog || [];
  const max = Math.max(3, ...log.map((l) => Math.max(l.akil, l.beden)));
  const rows = Object.keys(ERAS).map(Number).map((n) => {
    const l = log.find((x) => x.era === n);
    const a = l ? Math.max(0, l.akil) : 0, b = l ? Math.max(0, l.beden) : 0;
    return `<div class="erow"><span class="en">${n}</span><span class="et">${esc(ERAS[n].name)}</span>
      <span class="bars"><i class="ba" style="width:${(a / max) * 100}%"></i><i class="bb" style="width:${(b / max) * 100}%"></i></span></div>`;
  }).join('');
  const toplamKarar = st.history.length;
  const yol = st.akil > st.beden ? 'aklına' : st.beden > st.akil ? 'bedenine' : 'aklına ve bedenine eşit';
  const s = el(`<div class="screen era-card game-end">
    <div class="av-preview">${avatarSVG(st.avatar, { era: st.era })}</div>
    <div class="era-text">
      <div class="era-no">YOLCULUK TAMAMLANDI</div>
      <h1 class="era-name">Çağlar Boyu İnsan</h1>
      <div class="era-meta">On dört çağ, ${toplamKarar} karar. Yüzyıllar boyunca çoğunlukla ${yol} yaslandın.</div>
      <div class="legend"><span><i class="ba"></i>akıl</span><span><i class="bb"></i>beden</span></div>
      <div class="erows">${rows}</div>
      ${sonHTML()}
      ${hatiralar(st).length ? `<div class="hatira"><h2>Taşların hatırladıkları</h2>${hatiralar(st).map(([e, t]) => `<p><b>${e}</b>${esc(t)}</p>`).join('')}</div>` : ''}
      <button class="btn" data-a="diger">Ya diğerini seçseydin?</button>
      <button class="btn ghost" data-a="bas">En baştan başla</button>
    </div>
  </div>`);
  s.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'bas') confirmRestart(() => avatarScreen(st.avatar));
    if (a === 'diger') eraPicker();
  });
  show(s);
}

// Yarım Taş'ın sonu ve heybede kalanlar
function sonHTML() {
  const f = Object.keys(SONLAR).find((k) => st.flags.includes(k)), h = (st.heybe || []).map(esyaBul).filter(Boolean);
  return `${f ? `<div class="son-tas"><i>${tasSVG(f !== 'tas_sakladi')}</i><p>${esc(SONLAR[f])}</p></div>` : ''}
    ${h.length ? `<div class="hatira"><h2>Heybende kalanlar</h2><div class="son-heybe">${h.map((x) => `<figure>${esyaSVG(x)}<figcaption>${esc(x.ad)}</figcaption></figure>`).join('')}</div></div>` : ''}
    <div class="hatira"><h2>Nişanların</h2><p>${esc(nisanlar(st).filter((x) => x.var).map((x) => x.ad).join(', ') || 'Henüz yok')}</p></div>`;
}

function eraPicker() {
  const s = el(`<div class="screen era-card game-end">
    <div class="era-text">
      <div class="era-no">YA DİĞERİNİ SEÇSEYDİN?</div>
      <p class="subtitle" style="margin:6px 0 12px">Bir çağı seç. O çağın başına dönüp başka kararlar verebilirsin. Asıl yolculuğun değişmez.</p>
      <div class="pick">${Object.keys(ERAS).map((n) => `<button class="btn ghost small" data-e="${n}"><b>${n}</b> ${esc(ERAS[n].name)}</button>`).join('')}</div>
      <button class="btn" data-a="geri">Geri</button>
    </div>
  </div>`);
  s.addEventListener('click', (e) => {
    const b = e.target.closest('[data-e]');
    if (b) return startSandbox(Number(b.dataset.e));
    if (e.target.closest('[data-a="geri"]')) gameEndScreen();
  });
  show(s);
}

function startSandbox(n) {
  mainSt = st;
  const base = (st.eraStarts || {})[n];
  let s2;
  if (base) s2 = JSON.parse(JSON.stringify(base));
  else {
    // Eski kayıtlarda çağ başlangıcı yok: yaklaşık bir başlangıç kur.
    s2 = newGame(st.avatar);
    s2.era = n;
    s2.para = 5;
    const prev = (st.eraLog || []).filter((l) => l.era < n);
    s2.akil = prev.reduce((t, l) => t + Math.max(0, l.akil), 0);
    s2.beden = prev.reduce((t, l) => t + Math.max(0, l.beden), 0);
    s2.eraBase = { akil: s2.akil, beden: s2.beden };
  }
  Object.assign(s2, { sandbox: true, history: [], seen: [], hub: null, returnTo: null, finished: false, scene: ERAS[n].start, era: n, day: 1, yil: null, birim: null, yer: null });
  st = s2;
  eraCard('Ya diğerini seçseydin? Bu bir deneme: Asıl yolculuğun değişmeyecek. Üstteki ↺ düğmesiyle istediğin an çıkabilirsin.');
}

function sandboxEnd() {
  stage = null; stopFx(); stopAmbience();
  const n = st.era;
  const yeni = eraStats(st, n);
  const eski = (mainSt.eraLog || []).find((l) => l.era === n);
  const sec = (s, k) => s.history.filter((h) => h.era === k).map((h) => ERAS[k].scenes[h.scene]?.choices?.[h.choice]?.text).filter(Boolean).slice(0, 4);
  const eskiSec = sec(mainSt, n), yeniSec = sec(st, n);
  const s = el(`<div class="screen era-card game-end">
    <div class="era-text">
      <div class="era-no">ÇAĞ ${n} · DİĞER YOL</div>
      <h1 class="era-name">${esc(ERAS[n].name)}</h1>
      <div class="cmp">
        <div><b>Asıl yolun</b>${eski ? `<span>Akıl ${eski.akil} · Beden ${eski.beden}</span>` : ''}${eskiSec.map((t) => `<em>${esc(t)}</em>`).join('')}</div>
        <div><b>Bu sefer</b><span>Akıl ${yeni.akil} · Beden ${yeni.beden}</span>${yeniSec.map((t) => `<em>${esc(t)}</em>`).join('')}</div>
      </div>
      <button class="btn" data-a="baska">Başka bir çağ dene</button>
      <button class="btn ghost" data-a="don">Yolculuğa dön</button>
    </div>
  </div>`);
  s.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'baska') { st = mainSt; eraPicker(); }
    if (a === 'don') leaveSandbox();
  });
  show(s);
}

function leaveSandbox() {
  stopFx(); stopAmbience();
  if (mainSt) st = mainSt;
  mainSt = null;
  stage = null;
  gameEndScreen();
}

// ---------- Ortak ----------
function confirmRestart(onYes) {
  const m = el(`<div class="modal"><div class="box">
    <p>Geri dönüş yok. Tüm ilerlemen silinir ve <b>en baştan</b> başlarsın.<br>Emin misin?</p>
    <div class="row"><button class="btn" data-a="evet">Evet, baştan başla</button><button class="btn ghost" data-a="hayir">Vazgeç</button></div>
  </div></div>`);
  m.addEventListener('click', async (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'evet') { await wipe(); m.remove(); stage = null; stopFx(); stopAmbience(); onYes(); }
    if (a === 'hayir' || e.target === m) m.remove();
  });
  app.appendChild(m);
}

function show(node) {
  app.innerHTML = '';
  app.appendChild(node);
}

// Ekran döndürülünce ya da boyutu değişince sahnenin görüş alanını yeniden hesapla.
// Sahne yerleşimi görünen alana göre yapıldığı için (kenardaki insanlar içeri alınır) yeniden çizilir.
let fitT = 0, lastSize = '';
function fitScene() {
  clearTimeout(fitT);
  fitT = setTimeout(() => {
    const size = `${innerWidth}x${innerHeight}`;
    if (size === lastSize) return;
    lastSize = size;
    if (stage?.isConnected) setFx(stage.querySelector('.fx'), stage.querySelector('.bg-layer').dataset.bg);
    document.querySelectorAll('svg.bg').forEach((svg) => {
      const key = svg.dataset.key;
      if (st && st.avatar) svg.outerHTML = sceneSVG(key, st.avatar, innerWidth, innerHeight);
      else svg.setAttribute('viewBox', viewBoxFor(key, innerWidth, innerHeight));
    });
  }, 120);
}
addEventListener('resize', fitScene);
addEventListener('orientationchange', () => setTimeout(fitScene, 250));

// Her çağın kendi renk teması (style.css içindeki [data-era] kuralları).
function theme(era) { document.documentElement.dataset.era = String(era || 1); musicEra(era || 1); }

// ---------- Başlangıç ----------
if (Capacitor.isNativePlatform()) {
  // Tam ekran: durum çubuğu ve gezinme çubuğu gizli (kaydırınca geçici olarak görünür).
  SystemBars.hide().catch(() => {});
  CapApp.addListener('resume', () => SystemBars.hide().catch(() => {}));
  CapApp.addListener('appStateChange', ({ isActive }) => (isActive ? resumeMusic() : pauseMusic()));
  // Geri tuşu oyunda geri götürmez: geri dönüş yok. Uygulamayı arka plana alır.
  CapApp.addListener('backButton', () => CapApp.minimizeApp());
}
app.addEventListener('click', (e) => { if (e.target.closest('.btn, .tab, .opt, .sw')) sfx('dokun'); });
yaziBoyu();
initMusic();
titleScreen();

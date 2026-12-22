// Sahnelerin havası: ışık tozu, kıvılcım, kar, yaprak, ateşböceği, kül. Hafif bir canvas katmanı.
const MAP = {
  kor: ['gece_ates', 'ziyafet', 'gobekli_gece', 'gece_dam', 'gece_dam_kisi', 'gordion_soylen', 'atolye', 'demir_fabrika', 'yuksek_firin', 'urartu_atolye', 'darphane', 'ucates', 'konak'],
  kul: ['yangin_sehir', 'ahsap_yangin', 'veba', 'deprem_gece', 'kosedag'],
  kar: ['kis'],
  bocek: ['karanlik', 'lale_gece', 'gece_karum', 'dar_yol', 'korfez_gece', 'gaz_lamba', 'tutulma', 'catal', 'catlak'],
  yaprak: ['sadabad', 'cay_bahce', 'kampus', 'karacadag', 'dere', 'asklepion', 'amasya', 'tapinak_efes', 'celtik_tarla'],
  yok: ['firtina', 'firtina_deniz', 'nehir_tasma', 'dalis', 'ayna'],
};
const TYPE = {};
for (const [t, l] of Object.entries(MAP)) for (const k of l) TYPE[k] = t;
const CFG = {
  kor: { n: 26, c: '255,170,80', r: [1, 2.6], vy: [-46, -16], vx: [-8, 14], life: [2.2, 5], glow: 5, from: 'alt' },
  kul: { n: 34, c: '210,196,186', r: [1, 2.6], vy: [8, 26], vx: [-26, -6], life: [6, 11], glow: 0 },
  kar: { n: 60, c: '255,255,255', r: [1.2, 3.2], vy: [26, 60], vx: [-18, 6], life: [9, 14], glow: 0 },
  bocek: { n: 14, c: '210,255,150', r: [1, 1.9], vy: [-7, 7], vx: [-10, 10], life: [3, 7], glow: 6 },
  yaprak: { n: 11, c: '226,190,96', r: [3, 5], vy: [12, 28], vx: [-34, -12], life: [8, 14], glow: 0, leaf: true },
  toz: { n: 22, c: '255,236,190', r: [0.7, 1.8], vy: [-6, 5], vx: [-6, 9], life: [5, 10], glow: 3 },
};
const R = (a, b) => a + Math.random() * (b - a);
let cv = null, cx = null, ps = [], cfg = null, raf = 0, last = 0, W = 0, H = 0, sprite = null;
const still = matchMedia('(prefers-reduced-motion: reduce)');

function makeSprite(c) {
  const s = document.createElement('canvas'); s.width = s.height = 32;
  const g = s.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, `rgba(${c},.9)`); gr.addColorStop(0.25, `rgba(${c},.35)`); gr.addColorStop(1, `rgba(${c},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
  return s;
}
function spawn(p, first) {
  p.x = R(0, W); p.y = cfg.from === 'alt' ? R(H * 0.35, H * 0.62) : R(-0.05 * H, H * 0.95);
  p.r = R(...cfg.r); p.vx = R(...cfg.vx); p.vy = R(...cfg.vy); p.life = R(...cfg.life); p.t = first ? R(0, p.life) : 0; p.f = R(0, 6.28);
  return p;
}
function frame(now) {
  raf = requestAnimationFrame(frame);
  if (now - last < 32) return; // ~30 kare yeter, pil dostu
  const dt = Math.min(0.06, (now - last) / 1000); last = now;
  if (!cv.isConnected) return stopFx();
  cx.clearRect(0, 0, W, H);
  for (const p of ps) {
    p.t += dt; if (p.t > p.life || p.y > H + 12) spawn(p);
    p.x += (p.vx + Math.sin(p.f + p.t * 1.7) * 9) * dt; p.y += p.vy * dt;
    const a = Math.sin(Math.min(1, p.t / p.life) * Math.PI);
    if (cfg.leaf) {
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.f + p.t * 1.1); cx.scale(1, 0.45 + 0.4 * Math.sin(p.t * 2.4 + p.f));
      cx.globalAlpha = a * 0.85; cx.fillStyle = `rgb(${cfg.c})`; cx.beginPath(); cx.ellipse(0, 0, p.r * 1.5, p.r * 0.8, 0, 0, 6.28); cx.fill(); cx.restore();
    } else {
      if (cfg.glow) { cx.globalAlpha = a * 0.7; const g = p.r * cfg.glow; cx.drawImage(sprite, p.x - g, p.y - g, g * 2, g * 2); }
      cx.globalAlpha = a * 0.85; cx.fillStyle = `rgb(${cfg.c})`; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.28); cx.fill();
    }
  }
}
export function setFx(canvas, bg) {
  cv = canvas; cx = cv.getContext('2d');
  W = innerWidth; H = innerHeight;
  const dpr = Math.min(1.5, devicePixelRatio || 1);
  cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const t = TYPE[bg.split('-')[0]] || 'toz';
  cancelAnimationFrame(raf);
  if (t === 'yok' || still.matches) return;
  cfg = CFG[t]; sprite = makeSprite(cfg.c);
  ps = Array.from({ length: cfg.n }, () => spawn({}, true));
  last = performance.now(); raf = requestAnimationFrame(frame);
}
export function stopFx() { cancelAnimationFrame(raf); raf = 0; ps = []; }
document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else if (ps.length && cv?.isConnected) { last = performance.now(); raf = requestAnimationFrame(frame); } });

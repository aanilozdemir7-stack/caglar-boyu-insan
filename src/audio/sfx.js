// Kodla üretilen kısa sesler ve sahne ortam sesi (ateş, yağmur, rüzgâr, deniz, kalabalık). Ses dosyası yok.
import { musicEnabled } from './music.js';

let c = null, out = null, nb = null, amb = null, ambKind = '';
function ctx() {
  if (!c) {
    try { c = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
    out = c.createGain(); out.gain.value = 0.5; out.connect(c.destination);
    nb = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
    const d = nb.getChannelData(0); let l = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; l = l * 0.96 + w * 0.04; d[i] = w * 0.5 + l * 3; }
  }
  if (c.state === 'suspended' && !document.hidden) c.resume().catch(() => {});
  return c;
}
function tone(f0, f1, dur, vol, type = 'sine', at = 0) {
  const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
}
function hiss(freq, q, dur, vol, at = 0) {
  const t = c.currentTime + at, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain();
  s.buffer = nb; b.type = 'bandpass'; b.frequency.value = freq; b.Q.value = q;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(b); b.connect(g); g.connect(out); s.start(t, Math.random() * 2); s.stop(t + dur + 0.05);
}
const SES = {
  dokun: () => { hiss(1500, 1.2, 0.05, 0.1); tone(300, 210, 0.05, 0.06, 'triangle'); },
  sec: () => { tone(150, 58, 0.32, 0.55); hiss(420, 0.8, 0.12, 0.22); tone(392, 390, 0.7, 0.07, 'triangle', 0.05); },
  akil: () => { [587, 880].forEach((f, i) => tone(f, f, 1.1, 0.07, 'sine', 0.2 + i * 0.1)); },
  beden: () => { tone(110, 70, 0.4, 0.4, 'sine', 0.2); tone(110, 60, 0.45, 0.32, 'sine', 0.38); },
  kilit: () => { tone(120, 90, 0.12, 0.25, 'square'); },
  cag: () => { tone(82, 78, 3.6, 0.5); tone(164, 163, 3, 0.18); tone(247, 246, 2.4, 0.09); hiss(300, 0.5, 1.6, 0.12); },
  ruya: () => { [294, 440, 554, 659].forEach((f, i) => tone(f, f * 1.003, 2.6, 0.05, 'sine', i * 0.28)); },
};
export function sfx(name) { if (musicEnabled() && ctx()) SES[name]?.(); }
export function titre(ms) { try { navigator.vibrate?.(ms); } catch { /* desteklenmiyor */ } }

const ORTAM = {
  ates: ['gece_ates', 'ziyafet', 'gobekli_gece', 'gece_dam', 'gece_dam_kisi', 'gordion_soylen', 'yangin_sehir', 'ahsap_yangin', 'atolye', 'demir_fabrika', 'yuksek_firin', 'urartu_atolye', 'ev_ici'],
  yagmur: ['firtina', 'nehir_tasma', 'firtina_deniz'],
  ruzgar: ['kis', 'obsidyen_dag', 'dar_yol', 'karanlik', 'bozkir_yol', 'kervan_yol', 'karacadag', 'ocak', 'gordion_tumulus', 'telgraf_direk', 'kosedag', 'erciyes_ova', 'av_safak', 'gobekli2049', 'van_kale'],
  su: ['dere', 'kizilirmak', 'kas_kiyi', 'gemi_deniz', 'halic', 'vapur_bogaz', 'kanal', 'paktolos', 'sadabad', 'bogaz_kopru', 'korfez_gece', 'dalis', 'hereke_kiyi', 'sarnic', 'istanbul2041', 'amasya'],
  kalabalik: ['karum_sokak', 'sardes_pazar', 'hipodrom', 'mese', 'kayseri_carsi', 'arena', 'efes_tiyatro', 'kahvehane', 'toren', 'tren_istasyon', 'kasaba_meydan', 'efes_cadde', 'toplanma', 'bergama_cadde', 'kahve_tv'],
};
const KIND = {};
for (const [k, l] of Object.entries(ORTAM)) for (const b of l) KIND[b] = k;
const F = { ates: ['lowpass', 420, 0.5, 0.1], yagmur: ['highpass', 900, 0.4, 0.13], ruzgar: ['bandpass', 380, 0.9, 0.16], su: ['bandpass', 620, 0.5, 0.11], kalabalik: ['bandpass', 520, 1.6, 0.1] };

export function stopAmbience() {
  if (!amb) { ambKind = ''; return; }
  const a = amb; amb = null; ambKind = '';
  a.g.gain.cancelScheduledValues(c.currentTime); a.g.gain.setTargetAtTime(0, c.currentTime, 0.35);
  clearInterval(a.iv); setTimeout(() => { try { a.s.stop(); a.l.stop(); } catch { /* bitti */ } a.g.disconnect(); }, 1800);
}
export function setAmbience(bg) {
  const k = musicEnabled() ? KIND[bg] || '' : '';
  if (k === ambKind) return;
  stopAmbience();
  if (!k || !ctx()) return;
  ambKind = k;
  const [type, f, q, vol] = F[k];
  const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain();
  s.buffer = nb; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q;
  g.gain.value = 0; g.gain.setTargetAtTime(vol, c.currentTime, 0.9);
  l.frequency.value = k === 'su' ? 0.13 : k === 'ruzgar' ? 0.09 : 0.3; lg.gain.value = k === 'yagmur' ? 40 : f * 0.4;
  l.connect(lg); lg.connect(b.frequency); s.connect(b); b.connect(g); g.connect(out); s.start(); l.start();
  let iv = 0;
  if (k === 'ates') iv = setInterval(() => { if (!document.hidden && Math.random() < 0.7) hiss(1400 + Math.random() * 2600, 2.5, 0.025 + Math.random() * 0.04, 0.05 + Math.random() * 0.16, Math.random() * 0.2); }, 210);
  if (k === 'yagmur') iv = setInterval(() => { if (!document.hidden && Math.random() < 0.16) { hiss(90, 0.6, 2.6, 0.9); hiss(170, 0.7, 1.4, 0.5, 0.15); } }, 1500);
  amb = { s, l, g, iv };
}
export function pauseSfx() { c?.suspend().catch(() => {}); }
export function resumeSfx() { if (musicEnabled()) c?.resume().catch(() => {}); }
document.addEventListener('visibilitychange', () => (document.hidden ? pauseSfx() : resumeSfx()));

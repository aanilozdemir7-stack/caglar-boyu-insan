// SONSUZ YOL — bitmeyen kip. Zaman karışmıştır: her çatalda başka bir çağa çıkan yollar vardır.
// Enerjin bitene kadar yürürsün. Olaylar, geceler ve üretilen karşılaşmalar her seferinde başka dizilir.
// Bu dosya yalnızca kuralları içerir; ekranlar main.js içindedir. Testler de burayı oynatır.
import { applyEffect } from './rules.js';
import { ESYALAR, esyaBul } from './story/heybe.js';
import { SABLON, MESLEK } from './story/karsilasmalar.js';

let ERAS = {};
export const caglariBagla = (e) => { ERAS = e; };

// Yol nimetleri: beşinci duraklarda satılır, onuncu duraklarda armağan edilir.
export const NIMET = {
  carik: { ad: 'Sağlam çarık', not: 'Her yol *2* enerji daha az yorar.', bedel: 6 },
  kese: { ad: 'Bereket kesesi', not: 'Her durakta *1* para kazandırır.', bedel: 5 },
  muska: { ad: 'Akbaba muskası', not: 'Enerjin bittiğinde bir kez *30* enerjiyle ayağa kaldırır.', bedel: 8 },
  ney: { ad: 'Yol neyi', not: 'Her durakta *2* enerji verir.', bedel: 7 },
  harita: { ad: 'Yarım harita', not: 'Yolun sonunda ne olduğunu gösterir, çatala *üçüncü* yolu ekler.', bedel: 5 },
  eldiven: { ad: 'Usta eldiveni', not: 'Beceri sınavları *iki kat* güç verir.', bedel: 5 },
  yorgan: { ad: 'Yün yorgan', not: 'Dinlenme veren her şey *5* enerji fazla verir.', bedel: 6 },
};
const TUR = { olay: 'bir olay', gece: 'bir gece', kars: 'bir yolcu', konak: 'konak', tas: 'menzil taşı', sinav: 'sınav' };
const SINAV = [['vur', 'Taşı ritimle yont'], ['denge', 'Yükü dengede tut'], ['hafiza', 'Yolun işaretlerini tekrarla'], ['ayna', 'İzin aynadaki halini bul'], ['pazarlik', 'Yol hakkı için pazarlık et'], ['ritim', 'Davulun hızına uy'], ['ara', 'Karanlıkta üç işaret ara'], ['dizgi', 'Taştaki adı yeniden diz']];
const KELIME = ['YOLCU', 'ZAMAN', 'KERVAN', 'TURNA', 'MENZİL', 'PINAR'];
const AGIR = /deprem|cadir_kent|yangin|kosedag|veba|firtina|dalis|korfez/;

// Tohumlu rastgelelik: aynı tohum aynı yolu üretir ("Bugünün yolu" herkeste aynıdır).
const karma = (n) => { let t = (n + 0x6d2b79f5) | 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const rnd = (s) => karma((s.r = (s.r + 0x6d2b79f5) | 0));
const uretec = (tohum) => { const o = { r: tohum }; return () => rnd(o); };
const sec = (r, a) => a[Math.floor(r() * a.length)];

export function sonsuzBaslat(st, tohum, gunluk = '') {
  Object.assign(st, { enerji: 75, para: 4, day: 0, history: [], eraBase: { akil: 0, beden: 0 } });
  const s = (st.sonsuz = { r: tohum | 0, dur: 0, gunluk, nimet: [], gor: [], ziyaret: {}, iz: [], emanet: null, yol: [] });
  st.era = 1 + Math.floor(rnd(s) * 14);
  s.bg = arka(st.era, () => rnd(s));
  catal(st);
  return st;
}
const var_ = (st, k) => st.sonsuz.nimet.includes(k);
const yerler = (era) => [...new Set([era.place, ...Object.values(era.scenes).map((x) => x.place).filter(Boolean)])];
function arka(e, r) { return sec(r, [...new Set(Object.values(ERAS[e].scenes).filter((x) => x.bg && x.mood !== 'dark' && !AGIR.test(x.bg)).map((x) => x.bg))]); }
export const yolBedeli = (dur) => 5 + Math.floor(dur / 2.5);

function catal(st) {
  const s = st.sonsuz, r = () => rnd(s), n = s.dur + 1, yol = [];
  const adet = var_(st, 'harita') ? 3 : 2, bas = yolBedeli(s.dur) - (var_(st, 'carik') ? 2 : 0);
  while (yol.length < adet) {
    let e = 1 + Math.floor(r() * 14);
    if (s.emanet && !yol.length && s.emanet.era !== st.era && r() < 0.45) e = s.emanet.era;
    if (e === st.era || yol.some((y) => y.era === e)) continue;
    const z = r(), huy = z < 0.45 ? 'duz' : z < 0.72 ? 'bereket' : 'tekinsiz';
    if (yol.length && yol[0].huy === huy && huy !== 'duz') continue;
    const tur = n % 10 === 0 ? 'tas' : n % 5 === 0 ? 'konak' : n % 7 === 3 ? 'sinav' : sec(r, ['olay', 'olay', 'gece', 'gece', 'kars', 'kars', 'kars']);
    yol.push({ era: e, huy, tur, bedel: Math.max(2, bas + (huy === 'bereket' ? 3 : huy === 'tekinsiz' ? -3 : 0)) });
  }
  s.yol = yol; st.scene = '__yol'; st.hub = null; st.returnTo = null;
}

const GIRIS = [
  ['Yol *ikiye* ayrılıyor. İki ucunda iki ayrı yüzyıl.'], ['Bir taşın üstünde iki ok. Altında yazı yok, *yıl* var.'], ['Rüzgâr iki yandan da esiyor. Biri *odun* kokuyor, öbürü başka bir şey.'],
  ['Ayak izleri burada ayrılıyor. İkisi de *senin* ayağına benziyor.'], ['Akbaba tepende bir tur atıyor. Yol *göstermiyor*. Hiç göstermedi.'], ['Yolun sonu görünmüyor. Güzel. Demek ki *var*.'],
];
const HUY = { duz: '', bereket: ' · +2 para', tekinsiz: ' · tekinsiz' };

export function sonsuzSahne(st) {
  const s = st.sonsuz, era = ERAS[st.era];
  const T = { hands: 'dinlen', hub: true, bg: s.bg };
  switch (st.scene) {
    case '__yol': {
      const cg = `catal-${s.yol.map((y) => y.era).join('-')}`;
      const g = s.dur === 0
        ? ['Bu yolda zaman *karışmış*. Her çatal başka bir çağa çıkıyor.', 'Yol yorar. Enerjin bitince yolculuk da *biter*. Bakalım kaç durak dayanacaksın.']
        : [...(s.ek || []), ...GIRIS[(s.dur * 5 + (s.yol[0].era)) % GIRIS.length]];
      if (s.emanet) g.push(`Heybende bir emanet var: *${ERAS[s.emanet.era].name}*. ${s.emanet.kim} bekliyor.`);
      return { ...T, bg: cg, hands: 'yok', lines: g, choices: s.yol.map((y, i) => ({ text: `${ERAS[y.era].name}${var_(st, 'harita') ? ` (${TUR[y.tur]})` : ''}`, to: '@yol', i, info: `−${y.bedel} enerji${HUY[y.huy]}`, night: s.emanet?.era === y.era })) };
    }
    case '__ygece': {
      const l = s.gece.map((id) => era.hub.nights.find((n) => n.id === id));
      return { ...T, bg: s.bg, lines: l.map((n) => n.hint), choices: [...l.map((n, i) => ({ text: n.text, cost: n.cost, effect: n.effect, to: '@ygece', i })), { text: 'Ateşin başında uyu', effect: { enerji: 8 }, to: '@ycatal', info: '+8 enerji' }] };
    }
    case '__ykars': { const k = karsi(st); return { ...T, bg: s.bg, hands: k.hands || 'uzan', lines: k.lines, choices: k.choices.map((c, i) => ({ ...c, to: '@ykars', i })) }; }
    case '__ysonuc': return { ...T, lines: s.sonuc, choices: [{ text: 'Yola devam et', to: '@ycatal' }] };
    case '__ykonak': return {
      ...T, lines: [`*Konak*. ${s.dur} duraktır yoldasın. Ocakta çorba, duvarda eski yolcuların adları.`, 'Hancı tezgâhın altından bir bohça çıkarıyor. "Yolda *işe* yarar," diyor.'],
      choices: [...s.raf.map((k, i) => ({ text: NIMET[k].ad, acik: NIMET[k].not, cost: { para: NIMET[k].bedel }, to: '@yal', i })), { text: 'Bir tas çorba iç', cost: { para: 2 }, effect: { para: -2, enerji: 28 }, to: '@ycorba', info: '2 para · +28 enerji' }, { text: 'Sundurmada kestir', effect: { enerji: 10 }, to: '@ycatal', info: '+10 enerji' }],
    };
    case '__ytas': return {
      ...T, hands: 'uzan', lines: [`*Menzil taşı*. Üstünde bir sayı: ${s.dur}.`, 'Dibinde yolcuların bıraktığı eşyalar. Kural belli: Birini *al*, yola devam et.'],
      choices: s.raf.map((k, i) => ({ text: NIMET[k].ad, acik: NIMET[k].not, to: '@yal', i, info: 'armağan' })).concat(s.raf.length < 2 ? [{ text: 'Taşa yaslanıp dinlen', effect: { enerji: 35 }, to: '@ycatal', info: '+35 enerji' }] : []),
    };
    case '__ysinav': {
      const [tur, ad] = SINAV[s.sinav];
      return { ...T, hands: 'uzan', lines: ['Yolun ortasında bir *bekçi*. Yaşı belli değil, çağı da.', `"Geçmek serbest," diyor. "Ama elin işe yatkınsa *güç* veririm."`],
        choices: [{ text: ad, to: '@ysinav', bec: [tur, ad, 'Bekçi başını eğiyor.', 'Bekçi omuz silkiyor: "Yol yine açık."', { kelime: KELIME[s.dur % KELIME.length], set: ['hayvan', 'civi', 'yildiz', 'renk'][s.dur % 4] }], info: `+${var_(st, 'eldiven') ? 40 : 20} enerji` }, { text: 'Selam ver, geç', to: '@ycatal' }] };
    }
    case '__yson': return { end: true };
    default: return null;
  }
}

function karsi(st) {
  const s = st.sonsuz, r = uretec(s.kars.t), era = ERAS[st.era];
  let d = 1 + Math.floor(r() * 13); if (d >= st.era) d++;
  return SABLON[s.kars.i].f({ r, sec: (a) => sec(r, a), st, s, era, D: ERAS[d], d, yolcu: (sat) => `yolcu-${d}-${1 + (s.kars.t % 97)}${sat ? '-1' : ''}`, kisi: sec(r, MESLEK[d]), yerli: sec(r, MESLEK[st.era]), esya: sec(r, ESYALAR.filter((x) => x.era !== st.era)), ERAS });
}

// Durağa varış: bedel ödenir, tür belirlenir, sahne kurulur.
function var_is(st, y) {
  const s = st.sonsuz, r = () => rnd(s); s.ek = [];
  applyEffect(st, { enerji: -y.bedel });
  if (y.huy === 'tekinsiz' && r() < 0.35) { applyEffect(st, { enerji: -9 }); s.uyari = 'Tekinsiz yol dişini gösterdi: −9 enerji'; }
  if (y.huy === 'bereket') applyEffect(st, { para: 2 });
  if (yikildi(st)) return;
  s.dur++; st.day = s.dur; st.era = y.era; s.ziyaret[y.era] = (s.ziyaret[y.era] || 0) + 1;
  const era = ERAS[st.era]; st.yil = null; st.birim = null; st.yer = sec(r, yerler(era));
  s.bg = arka(st.era, r);
  if (var_(st, 'kese')) applyEffect(st, { para: 1 });
  if (var_(st, 'ney')) applyEffect(st, { enerji: 2 });
  if (s.emanet?.era === st.era) { s.uyari = `${s.emanet.kim} emaneti aldı: +20 enerji, +4 para`; applyEffect(st, { enerji: 20, para: 4 }); s.iz.push(`Bir emaneti ${era.name} çağına ulaştırdın.`); s.emanet = null; }
  const yeni = (id) => !s.gor.includes(id), gordu = (id) => { s.gor.push(id); if (s.gor.length > 140) s.gor.splice(0, 50); };
  const rafla = (n) => { const l = Object.keys(NIMET).filter((k) => !s.nimet.includes(k)); s.raf = []; while (l.length && s.raf.length < n) s.raf.push(l.splice(Math.floor(r() * l.length), 1)[0]); };
  let tur = y.tur;
  if (tur === 'olay') {
    const l = era.events.filter((e) => !e.yan && yeni(`${st.era}${e.id}`) && !AGIR.test(era.scenes[e.start].bg) && (!e.when || e.when(st)));
    if (l.length) { const e = sec(r, l); gordu(`${st.era}${e.id}`); st.returnTo = '__ydon'; st.scene = e.start; return; }
    tur = 'gece';
  }
  if (tur === 'gece') {
    const l = era.hub.nights.filter((n) => yeni(`${st.era}g${n.id}`) && (!n.show || n.show(st)));
    if (l.length >= 2) { s.gece = [0, 1].map(() => { const n = l.splice(Math.floor(r() * l.length), 1)[0]; gordu(`${st.era}g${n.id}`); return n.id; }); s.bg = era.hub.bg || s.bg; st.scene = '__ygece'; return; }
    tur = 'kars';
  }
  if (tur === 'konak') { rafla(2); s.bg = `konak-${1 + Math.floor(r() * 14)}-${1 + Math.floor(r() * 60)}`; st.scene = '__ykonak'; return; }
  if (tur === 'tas') { rafla(2); s.bg = 'menzil'; st.scene = '__ytas'; return; }
  if (tur === 'sinav') { s.sinav = Math.floor(r() * SINAV.length); s.bg = `bekci-${1 + Math.floor(r() * 14)}-${st.era}`; st.scene = '__ysinav'; return; }
  let l = SABLON.map((x, i) => i).filter((i) => !(s.sonKars || []).includes(i) && (!SABLON[i].k || SABLON[i].k(st)));
  const i = sec(r, l); s.sonKars = [...(s.sonKars || []), i].slice(-Math.floor(SABLON.length * 0.6));
  s.kars = { i, t: Math.floor(r() * 1e9) }; st.scene = '__ykars'; s.bg = karsi(st).bg || s.bg;
}

function yikildi(st) {
  if (st.enerji > 0) return false;
  const s = st.sonsuz;
  if (var_(st, 'muska')) { s.nimet = s.nimet.filter((k) => k !== 'muska'); st.enerji = 30; s.uyari = 'Akbaba muskası parçalandı: 30 enerji'; return false; }
  st.scene = '__yson'; return true;
}

// Seçim sonrası. true dönerse sahne burada belirlenmiştir.
export function sonsuzSecim(st, sc, c, { beceri, free } = {}) {
  const s = st.sonsuz;
  if (!free && c.effect?.enerji > 0 && var_(st, 'yorgan')) applyEffect(st, { enerji: 5 });
  const sonuc = (l) => { s.sonuc = l; st.scene = '__ysonuc'; };
  switch (c.to) {
    case '@yol': var_is(st, s.yol[c.i]); return true;
    case '@don': case '@ycatal': break;
    case '@ygece': { const n = ERAS[st.era].hub.nights.find((x) => x.id === s.gece[c.i]); sonuc(typeof n.res[0] === 'string' ? n.res : n.res[Math.floor(rnd(s) * n.res.length)]); break; }
    case '@ykars': {
      const kotu = !free && c.ris && rnd(s) < c.ris[0];
      if (kotu) applyEffect(st, c.ris[1]);
      if (c.emanet) s.emanet = c.emanet;
      if (c.iz && !kotu) s.iz.push(c.iz);
      sonuc(kotu ? c.ris[2] : beceri === false && c.kotu ? c.kotu : c.res); break;
    }
    case '@yal': s.nimet.push(s.raf[c.i]); applyEffect(st, c.cost ? { para: -c.cost.para } : {}); s.iz.push(`${s.dur}. durakta heybene ${NIMET[s.raf[c.i]].ad.toLocaleLowerCase('tr-TR')} koydun.`); sonuc([`*${NIMET[s.raf[c.i]].ad}* artık heybende.`, NIMET[s.raf[c.i]].not]); break;
    case '@ycorba': sonuc(['Çorba sıcak, kaşık *tahta*. Karşındaki adam zırhlı, yanındaki kadın kulaklıklı.', 'Kimse kimseye hangi *yıldan* geldiğini sormuyor.']); break;
    case '@ysinav': if (beceri) applyEffect(st, { enerji: var_(st, 'eldiven') ? 35 : 15 }); sonuc(beceri ? ['Bekçi yana çekiliyor. Bacaklarına *güç* geliyor.'] : ['Bekçi yana çekiliyor. "Bir dahaki *sefere*," diyor.']); break;
    default: return false; // olayın kendi iç sahneleri
  }
  if (yikildi(st)) return true;
  if (c.to === '@don' || c.to === '@ycatal') catal(st);
  return true;
}

export const uyariAl = (st) => { const u = st.sonsuz.uyari; delete st.sonsuz.uyari; return u; };
export const esyaAd = (id) => esyaBul(id)?.ad;
export const gunTohumu = (g) => [...g].reduce((t, c) => (Math.imul(t, 31) + c.charCodeAt(0)) | 0, 7);

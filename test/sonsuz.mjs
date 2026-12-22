// Sonsuz Yol testi: yüzlerce yolu rastgele ve akıllıca yürür; kilitlenme, eksik sahne ya da hiç bitmeyen yol varsa hata verir.
const R = new URL('../src/', import.meta.url).href;
const ER = {}; for (let i = 1; i <= 14; i++) ER[i] = (await import(R + `story/cag${i}.js`))['ERA' + i];
(await import(R + 'story/olaylar2.js')).attachOlaylar(Object.values(ER)); (await import(R + 'story/yanhikaye.js')).attachYan(Object.values(ER)); (await import(R + 'story/geceler.js')).attachNights(Object.values(ER));
const S = await import(R + 'sonsuz.js'), eng = await import(R + 'engine.js'), rules = await import(R + 'rules.js'), K = await import(R + 'story/karsilasmalar.js');
S.caglariBagla(ER);
const bad = new Set(), gorulen = { olay: new Set(), kars: new Set(), son: new Set(), nimet: new Set() };
function yuru(tohum, akilli) {
  const st = { era: 1, scene: null, flags: [], seen: [], akil: 0, beden: 0, para: 3, enerji: 70, heybe: [], soy: { bag: 0, sec: {} }, history: [] };
  S.sonsuzBaslat(st, tohum); let n = 0; const iz = [];
  while (true) {
    const era = ER[st.era], sc = eng.getScene(era, st);
    if (!sc) { bad.add('eksik sahne ' + st.era + st.scene); break; }
    if (sc.end) break;
    if (++n > 5000) { bad.add('bitmeyen yol ' + tohum); break; }
    if (!sc.bg || !sc.lines?.length || sc.lines.some((l) => /undefined|NaN|\[object/.test(l.text || l))) bad.add('bozuk sahne ' + st.scene + JSON.stringify(sc.lines));
    JSON.parse(JSON.stringify(st));
    if (st.scene === '__ykars') gorulen.kars.add(st.sonsuz.kars.i); else if (!st.scene.startsWith('__')) gorulen.olay.add(st.era + st.scene);
    const vis = sc.choices.map((c, i) => [c, i]).filter(([c]) => !c.show || c.show(st)), ok = vis.filter(([c]) => (!c.req || c.req(st)) && rules.canAfford(st, c.cost));
    if (!ok.length) { eng.applyChoice(era, st, vis[0][1], Math.random, { free: true }); continue; }
    let pk = ok[Math.floor(Math.random() * ok.length)];
    if (akilli) { const v = ([c]) => c.to === '@yal' ? 60 : c.to === '@yol' ? -st.sonsuz.yol[c.i].bedel - (st.sonsuz.yol[c.i].huy === 'tekinsiz' ? 3 : 0) + (st.sonsuz.yol[c.i].huy === 'bereket' ? 3 : 0) + (st.sonsuz.emanet?.era === st.sonsuz.yol[c.i].era ? 25 : 0) : (c.effect?.enerji || 0) + (c.effect?.para || 0) * (c.effect?.para < -50 ? 0 : 1.6) - (c.ris ? c.ris[0] * 8 : 0) + (c.bec ? 14 : 0) + Math.random(); pk = ok.reduce((a, b) => (v(b) > v(a) ? b : a)); }
    if (pk[0].to === '@yal') gorulen.nimet.add(st.sonsuz.raf[pk[0].i]);
    iz.push(st.era + st.scene + pk[1]);
    eng.applyChoice(era, st, pk[1], Math.random, { beceri: pk[0].bec ? Math.random() < (akilli ? 0.8 : 0.5) : undefined });
  }
  return { dur: st.sonsuz.dur, iz };
}
const dagilim = (a) => { a.sort((x, y) => x - y); return { enaz: a[0], ceyrek: a[a.length >> 2], orta: a[a.length >> 1], ust: a[(a.length * 9) / 10 | 0], encok: a.at(-1) }; };
const r1 = [], r2 = []; for (let i = 0; i < 400; i++) { r1.push(yuru(i * 7919 + 3, false).dur); r2.push(yuru(i * 104729 + 5, true).dur); }
console.log('Sonsuz Yol, rastgele', dagilim(r1)); console.log('Sonsuz Yol, dikkatli', dagilim(r2));
const g = S.gunTohumu('2026-12-22'), ilk = (t) => { const s = { flags: [], para: 0 }; S.sonsuzBaslat(s, t); return JSON.stringify(s.sonsuz.yol) + s.era; };
if (ilk(g) !== ilk(g)) bad.add('günün yolu aynı değil');
console.log('görülen olay sahnesi', gorulen.olay.size, '| karşılaşma', gorulen.kars.size, '/', K.SABLON.length, '| nimet', gorulen.nimet.size, '/', Object.keys(S.NIMET).length);
if (gorulen.kars.size < K.SABLON.length) bad.add('görülmeyen karşılaşma'); if (gorulen.nimet.size < Object.keys(S.NIMET).length) bad.add('görülmeyen nimet');
if (bad.size) { console.error([...bad].slice(0, 12)); process.exit(1); }

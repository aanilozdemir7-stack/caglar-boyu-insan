// Hikâye testi: oyunu rastgele seçimlerle yüzlerce kez baştan sona oynar; kilitlenme, eksik sahne,
// hiç görünmeyen olay ya da eşleşmeyen beceri varsa hata verir. Çalıştırma: npm test
const R = new URL('../src/', import.meta.url).href;
const { attachNights } = await import(R+'story/geceler.js'); const eng=await import(R+'engine.js'); const rules=await import(R+'rules.js'); const y=await import(R+'story/yankilar.js');
const ER={}; for(let i=1;i<=14;i++) ER[i]=(await import(R+`story/cag${i}.js`))['ERA'+i];
const o2=await import(R+'story/olaylar2.js'), T=await import(R+'story/yarimtas.js'), B=await import(R+'story/beceriler.js'), H=await import(R+'story/heybe.js'); const Y=await import(R+'story/yanhikaye.js'); o2.attachOlaylar(Object.values(ER)); Y.attachYan(Object.values(ER)); const yg=new Set(); let yanSay=0, yanCag={}; attachNights(Object.values(ER));
let bad=new Set(); const bh=new Set(), ev=new Set(), bags=[], tasSay=[], esya=new Set();
for(const k of Object.keys(B.BECERI)){const [e,sc,t]=k.split('|'); const c=ER[e].scenes[sc]?.choices?.filter(c=>c.text.startsWith(t)); if(!c||c.length!==1) bad.add('beceri eşleşmiyor '+k);}
let dreams=0, uniq=new Set(), empt=0, seenBg=new Set();
for(let run=0;run<400;run++){
 const st={era:1,scene:ER[1].start,day:1,para:3,enerji:70,akil:0,beden:0,eraBase:{akil:0,beden:0},flags:[],seen:[],returnTo:null,history:[],hub:null,soy:{bag:0,sec:{}},heybe:[]};
 for(let e=1;e<=14;e++){ st.era=e; st.yer=st.yil=st.birim=null; st.day=1; if(e>1){ const l=H.cagEsyalari(e-1); st.heybe.push(l[Math.floor(Math.random()*l.length)].id); ER[e].carry?.(st); st.eraBase={akil:st.akil,beden:st.beden}; st.seen=[]; st.hub=null; st.returnTo=null; st.scene=ER[e].start; const d=y.yankiSec(st); if(d.length){dreams++; d.forEach(x=>uniq.add(x));} else empt++; }
  let n=0; while(true){ const sc=eng.getScene(ER[e],st); if(!sc){bad.add(`eksik sahne ${e}:${st.scene}`);break;} if(sc.end)break; if(sc.place)st.yer=sc.place; if(sc.year)st.yil=sc.year; if(sc.currency)st.birim=sc.currency; if(sc.day)st.day=sc.day; seenBg.add(sc.bg);
   const L=sc.lines.filter(l=>typeof l==='string'||l.when(st)); if(!L.length)bad.add(`boş metin ${e}:${st.scene}`);
   if(++n>600){bad.add(`döngü ${e}:${st.scene}`);break;}
   const vis=sc.choices.map((c,i)=>[c,i]).filter(([c])=>!c.show||c.show(st)); const ok=vis.filter(([c])=>(!c.req||c.req(st))&&rules.canAfford(st,c.cost));
   if(!ok.length){ const h=vis.some(([c])=>(!c.req||c.req(st))&&rules.canAfford({...st,enerji:100},c.cost)); if(h){rules.applyEffect(st,{enerji:30});continue;} eng.applyChoice(ER[e],st,vis[0][1],Math.random,{free:true}); continue; }
   if(st.scene==='y_bas'){yanSay++;yanCag[e]=(yanCag[e]||0)+1;} if(/^y_/.test(st.scene)) yg.add(e+st.scene); if(st.scene.startsWith('x_')) ev.add(st.scene); const pk=ok[Math.floor(Math.random()*ok.length)]; if(B.beceriBul(e,st.scene,pk[0].text)) bh.add(e+st.scene+pk[0].text); if(sc.esya) esya.add(sc.esya.id); if(!sc.bg) bad.add('bg yok '+e+st.scene);
   eng.applyChoice(ER[e],st,pk[1]); } } bags.push(st.soy.bag); tasSay.push(Object.keys(st.soy.sec).length); }
const hep=Object.entries(o2.OLAYLAR2).flatMap(([e,l])=>l.map(x=>'x_'+x[0])); console.log('görülmeyen olay:',hep.filter(x=>!ev.has(x))); console.log('beceri', bh.size,'/',Object.keys(B.BECERI).length,'| taş sahnesi min',Math.min(...tasSay),'| bağ',Math.min(...bags),Math.max(...bags),'| eşya görülen',esya.size); const ids=hep.length; console.log('aynı kimlik',ids-new Set(hep).size);
console.log('hata:',[...bad]); console.log({dreams,empt,benzersizYanki:uniq.size,toplam:y.YANKILAR.length,arkaPlan:seenBg.size});

const ySon=Object.entries(Y.YAN).flatMap(([e,v])=>[...Object.keys(v.d).map(k=>e+'y_'+k),...Object.keys(v.son).map(k=>e+'y_son_'+k)]); console.log('yan hikâye / oyun:',(yanSay/400).toFixed(1),yanCag,'görülmeyen:',ySon.filter(x=>!yg.has(x))); for (const x of ySon) if(!yg.has(x)) bad.add('görülmeyen yan sahne '+x);
for (const x of hep) if (!ev.has(x)) bad.add('hiç görünmeyen olay ' + x);
if (Math.min(...tasSay) < 14) bad.add('Yarım Taş sahnesi atlanıyor');
if (bh.size !== Object.keys(B.BECERI).length) bad.add('ulaşılamayan beceri');
if (bad.size) { console.error([...bad]); process.exit(1); }

// Ek olaylar: her çağa iki yeni olay. Eski kararlara bağlanan satırlar içerir.
// [kimlik, yer (null = her yer), sahne, eller, satırlar, [[seçim, {cost, effect}, sonuç satırları], ...]]
const has = (f) => (st) => st.flags.includes(f);
const e = (n, x = {}) => ({ cost: { enerji: n }, effect: { enerji: -n, ...x } });
const p = (n, x = {}) => ({ cost: { para: n }, effect: { para: -n, ...x } });
const f = (x) => ({ effect: x });

export const OLAYLAR2 = {
  1: [
    ['kemik_flut', null, 'gece_ates', 'uzan', ['Bir genç, akbaba kemiğine *delikler* açıyor.', 'Üflüyor. Yalnızca *hışırtı* çıkıyor. Yüzü düşüyor.'], [
      ['Delikleri parmak aralığına göre ölç', f({ akil: 1 }), ['Üçüncü denemede ince, uzun bir *ses*.', 'Ateşin başındaki herkes *susuyor*. Taşlar bile dinliyor gibi.']],
      ['Eline vurarak ritim tut', f({ enerji: 10 }), ['Hışırtı, ritim, sonra *kahkaha*.', 'Müzik olması için güzel olması *gerekmiyormuş*.']]]],
    ['iz', null, 'karanlik', 'yok', ['Çamurda dev bir *pençe* izi. Taze.', 'Leopar. Ve izler kampın *çevresinde* dönüyor.'], [
      ['İzleri takip et, yönünü öğren', e(10, { akil: 1 }), ['İzler bir yarığa gidiyor. İçeriden *cılız* sesler: yavrular.', 'Avcılara dönüyorsun: "Oradan *geçmeyin*." O kış kimse saldırıya uğramıyor.']],
      ['Bütün gece kampın çevresinde ateş yak', e(15, { beden: 1 }), ['Altı küçük ateş, bir *halka*.', 'Karanlıkta iki göz bir süre bakıyor. Sonra *sönüyor*.']]]],
  ],
  2: [
    ['kayip_esya', null, 'ev_ici', 'uzan', ['Bir kadın tabanı kazıyor. Evin *altını*.', '"Kocam burada," diyor. "Boncuğunu almayı *unuttum*."', 'Bu köyde ölüler, yaşayanların *altında* uyur.'], [
      ['Yanına çök, birlikte kaz', e(5, { beden: 1 }), ['Toprağın altından yeşil bir *boncuk* çıkıyor.', 'Kadın onu öpüp geri koyuyor. "Yok," diyor. "Onda *kalsın*."']],
      ['Ona kocasını sor', f({ akil: 1 }), ['Çok güldürürmüş. Çok da *horlarmış*.', 'Anlattıkça kazmayı bırakıyor. Toprağı eliyle *düzeltiyor*.']]]],
    ['ayna_kavga', null, 'catal_damlar', 'uzan', ['Çocuklar damda *yarışıyor*: Kim en uzak dama atlayacak?', 'En küçükleri kenarda. Bacakları *titriyor*.'], [
      ['"Atlama. Merdiveni göster bana."', f({ akil: 1 }), ['Çocuk rahatlayıp sana bütün kestirme *yolları* gösteriyor.', 'Köyü artık onun kadar *iyi* biliyorsun.']],
      ['Önce sen atla', e(10, { beden: 1 }), ['Atlıyorsun. Dam *çatırdıyor*. Aşağıdan biri bağırıyor.', 'Küçük olan gülmekten korkmayı *unutuyor*.']]]],
  ],
  3: [
    ['kadin_mektup', 'Kültepe', 'arsiv', 'tablet', ['Bir tablet yanlış eve *gelmiş*. Asur\'dan bir kadın kocasına yazıyor.', { when: has('yazi'), text: '"Kumaşları beğenmiyorsun. Beğendiğini kim *dokuyor*? Ben."' }, { when: (st) => !st.flags.includes('yazi'), text: 'Kâtip okurken gülümsüyor: "Kadın *kızgın*. Kumaşlarını beğenmemiş kocası."' }], [
      ['Tableti sahibine götür, cevabı bekle', e(5, { akil: 1 }), ['Adam okuyor, kızarıyor, yeniden *okuyor*.', 'Cevabı kısa: "Haklısın. Gümüşü *fazlasıyla* gönderiyorum."']],
      ['Kumaşlardan birini sen satın al', p(2, { flags: ['asur_kumas'] }), ['Dokuma sık, yumuşak, *kusursuz*.', 'Kocası gözlerine inanamıyor. "Demek satılıyormuş." Kadın *kazandı*.']]]],
    ['terazi', null, 'karum_sokak', 'uzan', ['Bir tüccarın terazisi *hep* onun lehine çıkıyor.', 'Taş ağırlıklardan birinin altı *oyulmuş*.'], [
      ['Kendi ağırlığınla yan yana tart', f({ akil: 1 }), ['Kefeler *ayrılıyor*. Kalabalık sessizleşiyor.', 'Tüccar "Yanlış taşı almışım," diyor. Kimse *yutmuyor*.']],
      ['Tüccarı bir kenara çek, fısılda', f({ para: 2 }), ['Rengi *atıyor*. Avucuna gümüş sıkıştırıyor.', 'Gümüş *ağır*. Ama tartıdaki gibi değil.']]]],
  ],
  4: [
    ['cocuk_kral', 'Hattuşa', 'saray_hitit', 'dinlen', ['Saray bahçesinde küçük bir prens *saklanıyor*.', '"Bugün mühür basmayı öğreneceğim," diyor. "Ama elim *titriyor*."'], [
      ['Çamurda birlikte alıştırma yapın', f({ akil: 1 }), ['On denemeden sonra bir tane *düzgün* çıkıyor.', 'Çamurdaki mührü bozmuyor. "Bu benim ilk *yasam*," diyor.']],
      ['"Benim de titrer" de', f({ enerji: 5 }), ['"Gerçekten mi?" "Her *seferinde*."', 'Prens ayağa kalkıyor. Eli hâlâ titriyor ama *gidiyor*.']]]],
    ['deniz_sarki', 'Uluburun', 'gemi_deniz', 'dinlen', ['Tayfalar dört ayrı dil *konuşuyor*. Kavga bir kelime yüzünden çıkıyor.', 'Biri "su" demiş, öteki "*korkak*" anlamış.'], [
      ['Kelimeleri tek tek çevir', f({ akil: 1 }), ['Sonunda herkes *gülüyor*. En çok da kavga edenler.', 'O günden sonra gemide "korkak" *isteyene* su veriliyor.']],
      ['Araya gir, ikisini de kucakla', e(10, { beden: 1 }), ['Bir yumruk senin omzuna *geliyor*.', 'Vuran adam donup kalıyor. Sonra sana kendi *ekmeğini* veriyor.']]]],
  ],
  5: [
    ['demir_saban', 'Tuşpa', 'kanal', 'uzan', ['Bir çiftçi ilk kez *demir* uçlu bir sabana bakıyor.', '"Kılıç yapılır bundan," diyor. "Toprağa *yazık* değil mi?"'], [
      ['"Kılıç bir kez keser. Saban her yıl."', f({ akil: 1 }), ['Çiftçi sabanı toprağa *bastırıyor*. Derin, düzgün bir iz.', 'O yıl ambara iki kat *tahıl* giriyor.']],
      ['Sabanın önüne sen geç, çek', e(15, { beden: 1 }), ['Omuzların *yanıyor*. Toprak açılıyor.', 'Çiftçi gülüyor: "Öküz *bile* senden önce yorulurdu."']]]],
    ['masal_midas', 'Sardes', 'sardes_pazar', 'uzan', ['Bir masalcı Midas\'ı anlatıyor: Dokunduğu her şey *altın* olurmuş.', { when: has('paktolos'), text: 'Altının nereden geldiğini sen *gördün*. Bir çaydan.' }, '"Peki," diyor bir çocuk, "ekmeği nasıl *yemiş*?"'], [
      ['"Yiyemedi. Masal bunun için var."', f({ akil: 1 }), ['Çocuk elindeki ekmeğe *bakıyor*. Sonra kocaman ısırıyor.', 'Masalcı sana başıyla *selam* veriyor.']],
      ['Çocuğa bir sikke ver: "Buna dokunmuş."', p(1, { enerji: 5 }), ['Çocuk sikkeyi *ısırıyor*. "Yenmiyor!"', 'Bütün pazar *gülüyor*.']]]],
  ],
  6: [
    ['kole', 'Efes', 'efes_cadde', 'uzan', ['Mermer sütunun dibinde bir köle, sahibinin tomarını *okuyor*. Gizlice.', '"Söyleme," diyor. "Okumayı *kimse* bilmiyor sanıyor."'], [
      ['Ona yeni bir tomar getir', e(5, { akil: 1 }), ['Haftalar sonra tomar yerinde değil. Yerinde kısa bir *not*.', '"Özgürlüğümü *satın aldım*. Kâtip oldum. Teşekkür ederim."']],
      ['Nöbetçiyi oyala, bitirsin', f({ enerji: -5, beden: 1 }), ['Nöbetçiye at yarışlarını *soruyorsun*. Bir saat susmuyor.', 'Köle son satırı bitirince sana *göz kırpıyor*.']]]],
    ['mum_portre', 'Bergama', 'bergama_cadde', 'uzan', ['Bir ressam yoldan geçenleri çiziyor. Sana *takılıyor*.', '"Yüzünde garip bir şey var," diyor. "Hiç *kırışık* yok ama yaşlı."'], [
      ['Poz ver, gözlerini kaçırma', f({ enerji: 5, akil: 1 }), ['Resim bitince ressam uzun uzun *bakıyor*.', '"Gözlerini yapamadım," diyor. "İçinde çok fazla *insan* var."']],
      ['Resmi satın al ve sakla', p(2, { flags: ['portre6'] }), ['Kendi yüzünü *koltuğunun* altında taşımak tuhaf.', 'Yüzyıllar sonra bu resim bir müzede asılı olacak: "*Bilinmeyen* kişi."']]]],
  ],
  7: [
    ['satranc', null, 'mese', 'uzan', ['Bir köşede iki yaşlı adam tahta bir *oyun* başında.', 'Biri kalkıyor: "Yerime *otur*. Kaybediyorum zaten."'], [
      ['Kaybedilen oyunu kurtarmaya çalış', f({ akil: 1 }), ['Bir saat sonra *berabere*.', 'Yaşlı adam sakalını sıvazlıyor: "Bu hamleyi *dedemden* duymuştum." Belki de dedesi seninle oynamıştır.']],
      ['Oyunu bozmadan kaybet', f({ enerji: 10 }), ['Rakibin sevinci sokağın öbür ucundan *duyuluyor*.', 'Sana bir kadeh ballı su *ısmarlıyor*.']]]],
    ['yunus_cocuk', null, 'mese', 'uzan', ['Bir çocuk kentin su kemerinin üstünde *yürüyor*. Çok yüksekte.', '"Oradan *deniz* görünüyor!" diye bağırıyor.'], [
      ['Yanına çık, birlikte inin', e(15, { beden: 1 }), ['Yukarıdan iki deniz, yedi tepe, binlerce *dam*.', 'İnerken elini hiç *bırakmıyor*.']],
      ['Aşağıdan konuş, adım adım yönlendir', f({ akil: 1 }), ['"Sağ ayak. Şimdi *sol*. Bana bak, aşağı değil."', 'Yere bastığında dizleri *çözülüyor*. Seninki de.']]]],
  ],
  8: [
    ['seyyah', null, 'kayseri_carsi', 'sepet', ['Yaşlı bir seyyah yol *hikâyesi* karşılığında çorba istiyor.', '"Bir göl gördüm," diyor. "Suyu tuzlu, *turkuaz*. Kıyısında kayadan bir kale."', 'Van. Orada bir kanal kazılırken sen de *vardın*.'], [
      ['Ona kalenin adını söyle', f({ akil: 1 }), ['"Tuşpa." Seyyah kelimeyi *tadıyor*.', '"Bunu bana kimse söylemedi. Sen de mi *yolcusun*?" "Biraz."']],
      ['Çorbasını sen ısmarla, dinle', p(1, { enerji: 10 }), ['Yedi ülke, üç deniz, bir *aşk*.', 'Hepsi doğru değil. Ama hepsi *güzel*.']]]],
    ['kus_evi', null, 'kayseri_carsi', 'uzan', ['Bir taş ustası, yapının en yüksek köşesine minik bir *ev* oyuyor.', '"Kuşlar için," diyor. "Hesaba *yazmadım*."'], [
      ['İskeleye çık, ona taş uzat', e(10, { beden: 1 }), ['Küçücük kapısı, küçücük *penceresi* var.', 'Daha inmeden bir serçe *yerleşiyor*.']],
      ['"Neden kuşlara?" diye sor', f({ akil: 1 }), ['"İnsan kendi evini kendi *yapar*," diyor. "Onların ustası yok."', 'Bu cümleyi yüzyıllarca *taşıyacaksın*.']]]],
  ],
  9: [
    ['kahve_fal', null, 'kahvehane', 'uzan', ['Yaşlı bir kadın fincanını ters *çeviriyor*. "Gel, bakayım."', 'Fincanın içine bakıyor. Rengi *değişiyor*.', '"Senin falında *son* yok," diyor.'], [
      ['"Baş var mı?" diye sor', f({ akil: 1 }), ['"Bir ateş," diyor. "Ve *taşlar*. Çok büyük taşlar."', 'Fincanı yıkarken elleri *titriyor*.']],
      ['Gülüp fincanı ona geri ver', f({ enerji: 10 }), ['O da gülüyor. "Telvesi *bozukmuş*."', 'Ama kalkarken arkandan bir *dua* okuyor.']]]],
    ['kedi_matbaa', null, 'ahsap_mahalle', 'uzan', ['Bir kedi bir sandığın içinde *doğurmuş*. Beş yavru.', 'Sandığın sahibi taşınıyor. "Kediyi ne *yapayım*?"'], [
      ['Yavruları kendi odana al', f({ enerji: 5, flags: ['kediler'] }), ['Artık her gece ayak ucunda altı *kedi*.', 'İstanbul seni böylece *kabul* ediyor.']],
      ['Mahalleye sor: Her eve bir yavru', e(5, { akil: 1 }), ['Beş kapı, beş *evet*.', 'Anne kedi her gün beş evi *dolaşıyor*. Denetler gibi.']]]],
  ],
  10: [
    ['grev', 'Zeytinburnu', 'demir_fabrika', 'uzan', ['İşçiler *fısıldaşıyor*. Yevmiyeler iki haftadır ödenmedi.', '"Biri konuşmalı," diyorlar. Herkes *sana* bakıyor.', { when: has('sandik_kurdu'), text: 'Kurduğunuz sandıkta az para kaldı. Ama *güven* çok.' }], [
      ['Herkes adına konuş', e(10, { akil: 1, beden: 1 }), ['Sesin fırınların *üstünden* duyuluyor.', 'Akşam yevmiyeler ödeniyor. Müdür *adını* sorup not alıyor.']],
      ['Bütün isimleri bir kâğıda yazdır, birlikte götürün', f({ akil: 2 }), ['Altmış parmak izi, on iki *imza*.', 'Müdür kâğıdı reddedebilir. Yetmiş iki *kişiyi* edemez.']]]],
    ['ilk_tren', 'İstanbul', 'vapur_bogaz', 'uzan', ['Bir vapurda ilk kez *şehir* gören bir köylü kadın. Gözleri kapalı.', '"Bitince *söyle*," diyor.'], [
      ['Ona gördüklerini anlat', f({ akil: 1 }), ['"Şimdi bir saray geçiyoruz. Şimdi bir *martı* seninle alay ediyor."', 'Sonunda tek gözünü *açıyor*. Sonra ötekini.']],
      ['Elini tut, sessizce bekle', f({ enerji: 10 }), ['İskeleye yanaşınca derin bir nefes *alıyor*.', '"Dönüşte *bakarım*," diyor.']]]],
  ],
  11: [
    ['sinema11', 'Kayseri', 'kasaba_meydan', 'uzan', ['Meydana bir *perde* gerilmiş. İlk açık hava sineması.', 'Ekranda bir tren üstlerine geliyor. Ön sıra *kaçışıyor*.'], [
      ['Yerinde kal, el salla: "Gerçek değil!"', f({ akil: 1 }), ['Kaçanlar utanarak dönüyor. Sonra tren yine *geliyor*.', 'Yine *kaçıyorlar*. Bu sefer gülerek.']],
      ['Sen de kaç', e(5, { beden: 1, enerji: 5 }), ['Kalabalığın içinde koşmak *güzel*.', 'Savaş arabalarından, atlılardan kaçmıştın. Hiçbiri bu kadar *eğlenceli* değildi.']]]],
    ['demir_ses', 'Karabük', 'yuksek_firin', 'uzan', ['Genç bir ateşçi fırının sesinden *korkuyor*. Belli etmemeye çalışıyor.', { when: has('atesci'), text: 'Zeytinburnu\'ndaki ilk günün aklına *geliyor*. Aynı ses.' }, '"Hiç mi *susmaz* bu?" diyor.'], [
      ['"Susarsa korkarız" de', f({ akil: 1 }), ['Genç bir an düşünüyor, sonra *gülüyor*.', 'Bir hafta sonra fırının sesinden *arızayı* ayırt ediyor.']],
      ['Vardiyasını onunla geçir', e(15, { beden: 1 }), ['Sekiz saat, omuz *omuza*.', 'Sabah çayını sana o *dolduruyor*.']]], (st) => st.yil === '1939'],
  ],
  12: [
    ['mektup_almanya', 'İstanbul', 'gecekondu', 'telefon', ['Komşu kadına Almanya\'dan bir *kaset* gelmiş. Mektup yerine ses.', '"Çalacak bir şeyim *yok*," diyor. Kaseti göğsüne bastırmış.'], [
      ['Bir teyp bul, getir', e(10, { beden: 1 }), ['Hışırtı. Sonra bir adam sesi: "*Anam*..."', 'Kadın teybe sarılıyor. Kimse *konuşmuyor*.']],
      ['Cevabını siz de kaydedin', f({ akil: 1 }), ['Bütün mahalle *sıraya* giriyor. Bir çocuk şiir okuyor, bir horoz ötüyor.', 'Kasetin sonunda kadın yalnızca *nefes* alıyor. O da yetiyor.']]]],
    ['gece_vardiya', 'İstanbul', 'gecekondu', 'uzan', ['Bir pencerede *radyo*. Ay\'a inen insanları anlatıyor. Bütün sokak nefesini tutmuş.', '"Yalan," diyor biri. "*Oraya* kim gider?"'], [
      ['"Göbeklitepe\'yi görsen ona da yalan derdin"', f({ akil: 1 }), ['"Neyi?" "*Hiç*."', 'Başını kaldırıp Ay\'a bakıyorsun. İlk ateşin başındaki *aynı* Ay.']],
      ['Herkese çay ısmarla', p(2, { enerji: 10 }), ['Bardaklar *kalkıyor*. "Aya!"', 'O gece kimse eve *gitmek* istemiyor.']]], (st) => st.yil === '1969'],
  ],
  13: [
    ['chat', 'İstanbul', 'internet_kafe', 'telefon', ['Kafede bir genç *asl* yazıyor. "Yaş, cinsiyet, yer."', 'Ekrandaki yabancı sana soruyor: "*Kaç* yaşındasın?"'], [
      ['Gerçeği yaz: "11.600"', f({ enerji: 10 }), ['"hahaha *süper*," yazıyor karşıdaki.', 'Hayatında ilk kez biri sırrına bu kadar *rahat* güldü. İyi geliyor.']],
      ['"Kaç gösteriyorum?" diye sor', f({ akil: 1 }), ['"Yazından belli. *Yaşlısın*. Noktalama kullanıyorsun."', 'Çivi yazısından kalma bir *alışkanlık*.']]]],
    ['foto_banyo', 'İstanbul', 'cep_dukkan', 'uzan', ['Fotoğrafçıda *kimsenin* almadığı bir kutu fotoğraf.', { when: has('fotograf'), text: 'En altta, gri tonlu bir *yüz*. Beyoğlu, 1850\'ler. Senin yüzün.' }, 'Dükkân sahibi: "Atacağım. *Kim* bunlar, bilen yok."'], [
      ['Kutuyu al, sakla', f({ akil: 1, flags: ['foto_kutu'] }), ['Yüzlerce düğün, asker, bebek. Hepsi bir *an* için durmuş.', 'Birinin onları hatırlaması gerek. İş yine *sana* düştü.']],
      ['Sahiplerini aramaya çık', e(15, { beden: 1 }), ['Üç günde yedi *kapı*.', 'Yedincisinde yaşlı bir adam çocukluğuna bakıp *susuyor*.']]]],
  ],
  14: [
    ['robot_mezar', 'İstanbul', 'istanbul2041', 'telefon', ['Bir çocuk, bozulan oyuncak *robotunu* gömüyor.', '"Defne *kapanmış* olanlar uyumaz diyor," diyor. "Ama ben yine de örttüm."'], [
      ['Yanına çök, bir taş dik', f({ beden: 1 }), ['Küçük, düz bir taş. Dik *duruyor*.', '"Bunu nereden öğrendin?" "*Çok* eski bir yerden."']],
      ['Robotu tamir etmeyi öner', f({ akil: 1 }), ['Bir vida, bir pil, bir *umut*. Işığı yanıyor.', 'Çocuk mezarı kapatmıyor. "Belki *lazım* olur," diyor.']]]],
    ['son_simit', null, 'istanbul2041', 'sepet', ['Köşede hâlâ bir *simitçi* var. Tablası akıllı, sesi aynı.', '"Dedemin *dedesi* de burada satarmış," diyor.', 'Biliyorsun. Ondan da *almıştın*.'], [
      ['Bir simit al, yarısını martıya at', p(1, { enerji: 15 }), ['Martı havada *kapıyor*.', 'Kentte her şey değişti. Martıların *terbiyesi* hariç.']],
      ['"Dedenin dedesi daha yüksek bağırırdı" de', f({ akil: 1 }), ['Simitçi bir an *duruyor*. Sonra ciğerlerini doldurup bağırıyor.', 'Üç sokak öteden bir pencere *açılıyor*. İşte o ses.']]]],
  ],
};

export function attachOlaylar(eras) {
  for (const era of eras) {
    for (const [id, yer, bg, hands, lines, secim, kosul] of OLAYLAR2[era.id] || []) {
      const base = 'x_' + id;
      era.scenes[base] = { bg, hands, lines, choices: secim.map(([text, o], i) => ({ text, ...o, to: `${base}_${i}` })) };
      secim.forEach(([, , res], i) => { era.scenes[`${base}_${i}`] = { bg, hands, lines: res, choices: [{ text: 'Devam et', to: '@don' }] }; });
      era.events.push({ id: base, start: base, when: (st) => (!yer || (st.yer || era.place) === yer) && (!kosul || kosul(st)) });
    }
  }
}

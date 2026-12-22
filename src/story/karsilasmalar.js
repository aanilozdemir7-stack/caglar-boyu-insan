// Sonsuz Yol karşılaşmaları: zamanın karıştığı yolda, başka çağlardan insanlarla üretilen küçük sahneler.
// Her şablon her seferinde başka bir çağ, meslek ve eşyayla kurulur.
export const MESLEK = {
  1: ['avcı', 'taş ustası', 'ateş bekçisi'], 2: ['çiftçi', 'obsidyen yontucu', 'sepetçi'], 3: ['kâtip', 'eşek kervancısı', 'mühür kazıyıcı'],
  4: ['savaş arabacısı', 'dalgıç', 'saray ulağı'], 5: ['bronz dökümcüsü', 'lir ozanı', 'sikke basıcı'], 6: ['kitap kopyacısı', 'gladyatör', 'hekim çırağı'],
  7: ['mozaik ustası', 'araba yarışçısı', 'fırıncı'], 8: ['debbağ', 'gezgin derviş', 'kervansaraycı'], 9: ['hattat', 'meddah', 'tulumbacı'],
  10: ['telgrafçı', 'buhar makinisti', 'dokumacı'], 11: ['köy öğretmeni', 'demir işçisi', 'tren şefi'], 12: ['antenci', 'otomobil mühendisi', 'plakçı'],
  13: ['bilgisayarcı', 'çağrı merkezi çalışanı', 'arama kurtarmacı'], 14: ['robot tamircisi', 'deniz mimarı', 'drone çobanı'],
};
const e = (n, x = {}) => ({ cost: { enerji: n }, effect: { enerji: -n, ...x } });
const p = (n, x = {}) => ({ cost: { para: n }, effect: { para: -n, ...x } });
const f = (x) => ({ effect: x });
const B = (s) => s.charAt(0).toLocaleUpperCase('tr-TR') + s.slice(1);

export const SABLON = [
  { f: ({ kisi, D, era, yolcu }) => ({ bg: yolcu(), lines: [`Yolun kenarında şaşkın bir *${kisi}*. Kılığı bu çağdan değil.`, `"Burası ${D.place} değil mi?" diye soruyor. Yılı da söylüyor: *${D.year}*.`], choices: [
    { text: 'Doğruyu söyle', ...f({ akil: 1, enerji: 6 }), res: ['Uzun uzun susuyor. Sonra gülüyor: "Karım geç kaldığıma *inanmayacak*."', 'Birlikte gülüyorsunuz. Yük hafifliyor.'] },
    { text: 'Geldiği yola kadar götür', ...e(8, { beden: 1, para: 4 }), res: [`Ayak izleri bir taşın önünde *bitiyor*. Elini uzatıp taşın içinden geçiyor.`, 'Avucunda birkaç para, kulağında bir teşekkür.'], iz: `Kaybolan bir yolcuyu (${kisi}) kendi çağına uğurladın.` },
    { text: `"Hoş geldin. Burası ${era.place}."`, ...f({ enerji: 4 }), res: ['Omuz silkiyor. "Nereye gitsem *acıkıyorum* zaten," diyor.', 'Azığını seninle bölüşüyor.'] }] }) },
  { f: ({ esya, ERAS, kisi, yolcu }) => ({ bg: yolcu(1), lines: [`Bir *${kisi}* yere bir örtü sermiş. Üstünde tek bir eşya: *${esya.ad}*.`, `"${ERAS[esya.era].name} malı," diyor. "Hakikisi." ${esya.not}`], choices: [
    { text: 'Satın al, sonra sat', ...p(3, { para: 3 }), ris: [0.3, {}, ['İkinci pazarda herkes gülüyor: *Sahte*.', 'Üç paran gitti. Örtü de yokmuş gibi.']], res: ['İki sapak sonra birinin gözleri parlıyor. *Altı* para.', '"Dedemin de vardı," diyor.'], iz: `Bir ${esya.ad.toLocaleLowerCase('tr-TR')} alıp iki katına sattın.` },
    { text: 'Pazarlık et', bec: ['pazarlik', 'Satıcının yüzünü oku', 'Satıcı gülüp üstüne bir de para veriyor.', 'Satıcı örtüsünü topluyor.'], ...f({ para: 1 }), res: ['Pazarlık malın kendisinden *güzeldi*.'], kotu: ['Satıcı söylenerek gidiyor. Yere bir para *düşürmüş*.'] },
    { text: 'Yalnızca dokun', ...f({ enerji: 7 }), res: [`${esya.hatira}`, 'Satıcı bir şey demiyor. Senin *hatırladığını* anlıyor.'] }] }) },
  { f: ({ kisi, D, yolcu }) => ({ bg: yolcu(), lines: ['Yolun üstünde bir *zincir*. Arkasında asık suratlı bir bekçi.', `Kılığına bakılırsa *${kisi}*. "${D.name} geçiş hakkı," diyor. "Üç para."`], choices: [
    { text: 'Öde', ...p(3, { enerji: 5 }), res: ['Zincir iniyor. Eline mühürlü bir kâğıt veriyor. Üstünde "*GEÇTİ*" yazıyor.', 'Garip bir gurur.'] },
    { text: '"Bana bir hikâye borçlusun" de', ...f({ akil: 1 }), ris: [0.4, { enerji: -8 }, ['"Benim hikâyem *yok*," diyor. Tarlanın çevresinden dolaşmak zorunda kalıyorsun.']], res: ['Anlatırken zinciri *unutuyor*. Sen geçeli çok oluyor.', 'Arkandan bağırıyor: "Sonunu dinlemedin!"'], iz: 'Geçiş hakkını bir hikâyeyle ödedin.' },
    { text: 'Üstünden atla', ...e(7, { beden: 1 }), res: ['Zincir dizine takılıyor. Yine de *öbür* taraftasın.', 'Bekçi yazıyor: "Bir kişi. Atlayarak."'] }] }) },
  { f: ({ sec }) => ({ lines: ['Köprü *yok*. Olması gereken yerde iki ayak ve hızlı akan bir su.', sec(['Karşıda bir duman tütüyor.', 'Karşıda biri el sallıyor. Gel mi diyor, gelme mi?', 'Suyun içinde yarım kalmış kemerin taşları.'])], choices: [
    { text: 'Yüzerek geç', ...e(12, { beden: 2 }), res: ['Su kemiklerine *işliyor*. Öbür kıyıda kendi kendine gülüyorsun.', 'Bacaklar on iki bin yıllık. Hâlâ *çalışıyor*.'] },
    { text: 'Dallardan sal yap', ...e(6, { akil: 1 }), ris: [0.25, { enerji: -6, para: -1 }, ['Sal ortada *dağılıyor*. Kesenden bir para eksik, sırtından her yer ıslak.']], res: ['Sal eğri ama *yüzüyor*. Dünyanın bütün gemileri böyle başladı.'] },
    { text: 'Birinin gelmesini bekle', ...f({ enerji: 6, para: -1 }), res: ['Akşama doğru bir kayıkçı. Bir para istiyor, bir de *selam*.'] }] }) },
  { f: ({ sec, ERAS, st, r }) => { const a = sec([1, 2, 3, 4, 5].filter((x) => x !== st.era)), b = sec([6, 7, 8, 9, 10].filter((x) => x !== st.era)), c = sec([11, 12, 13, 14].filter((x) => x !== st.era)); const m = (n) => MESLEK[n][Math.floor(r() * 3)]; return { bg: `ucates-${a}-${b}-${c}-${1 + Math.floor(r() * 80)}`, hands: 'dinlen', lines: ['Tek bir *ateş*. Çevresinde üç kişi.', `Bir ${m(a)}, bir ${m(b)}, bir ${m(c)}. Aralarında *binlerce* yıl. Aynı ekmeği bölüyorlar.`], choices: [
    { text: 'Ekmeğe bir şey kat, otur', ...p(1, { enerji: 18 }), res: ['Kimse kimsenin dilini tam bilmiyor. Ama tuzu *uzatmayı* herkes biliyor.', 'Sırtın ısınıyor. Uzun zamandır ilk kez.'], iz: 'Üç ayrı çağdan insanla aynı ekmeği böldün.' },
    { text: 'Onlara gördüklerini anlat', ...f({ akil: 2 }), res: [`En yaşlı görünen: "Yani sonunda *düzeliyor* mu?"`, 'Düşünüyorsun. "Her seferinde *biraz*," diyorsun.'] },
    { text: 'Uzaktan izle, bozma', ...f({ enerji: 8 }), res: [`${ERAS[c].name} çağından gelen başını kaldırıyor. Yanındaki boşluğu *gösteriyor*.`, 'Oturmuyorsun. Yine de o boşluk senin.'] }] }; } },
  { f: ({ sec }) => ({ lines: [sec(['Gökyüzü *kararıyor*. Yağmur değil bu, toz.', 'Bir *dolu* bulutu. Taneleri ceviz gibi.', 'Rüzgâr ağaçları yere *yatırıyor*.']), 'Yakında bir kovuk var. Uzakta bir ışık.'], choices: [
    { text: 'Işığa kadar koş', ...e(9, { beden: 1 }), ris: [0.35, { enerji: -7 }, ['Işık bir *ateş böceğiymiş*. Sırılsıklam geri dönüyorsun.']], res: ['Işık bir ev. Kapı sen vurmadan *açılıyor*.', '"Biri gelir diye *yaktık*," diyorlar.'] },
    { text: 'Kovukta bekle', ...f({ enerji: 9 }), res: ['Duvarda eski çizikler. Biri senden önce burada gün *saymış*.', 'Altına bir çizik de sen atıyorsun.'] }] }) },
  { f: ({ sec }) => ({ lines: ['Bir çocuk yolunu kesiyor. Elleri belinde.', `"${sec(['En eski hatıran ne?', 'Hiç korktun mu?', 'İnsanlar eskiden daha mı iyiydi?', 'Ölmemek sıkıcı mı?'])}" Şaka yapmıyor. *Bekliyor*.`], choices: [
    { text: 'Dürüstçe cevap ver', ...f({ akil: 1, enerji: 5 }), res: ['Dinliyor, başını sallıyor. "Tamam," diyor. "*Geçebilirsin*."', 'On iki bin yılın en kısa sınavı.'] },
    { text: 'Soruyu ona geri sor', ...f({ enerji: 9 }), res: ['Yarım saat *anlatıyor*. Bir kurbağa, bir kardeş, bir de kayıp çorap.', 'Senin cevabından *iyi*.'] },
    { text: 'Yarışa davet et', ...e(7, { beden: 2 }), res: ['Kaybediyorsun. *Bilerek* değil.', 'Çocuk koşarak uzaklaşıyor. Herkese anlatacak.'] }] }) },
  { k: (st) => !st.sonsuz.emanet, f: ({ kisi, sec, st, ERAS, yolcu }) => { const h = sec(Object.keys(ERAS).map(Number).filter((n) => n !== st.era)), kim = B(sec(MESLEK[h])); return { bg: yolcu(), lines: [`Bir *${kisi}* koşarak geliyor. Elinde mühürlü bir paket.`, `"*${ERAS[h].name}* çağına gidecek," diyor. "Ben gidemem. Orada bir ${kim.toLocaleLowerCase('tr-TR')} *bekliyor*."`], choices: [
    { text: 'Emaneti al', ...f({ enerji: 3 }), emanet: { era: h, kim }, res: [`Paket hafif. İçinde bir şey *tıkırdıyor*.`, `${ERAS[h].name}: O çağa çıkan yolu görürsen *seç*.`] },
    { text: 'Kabul edemem', res: ['Başını eğiyor. Paketi bir taşın altına *koyuyor*.', 'Belki bir başkası geçer.'] }] }; } },
  { f: ({ kisi, sec, yolcu }) => ({ bg: yolcu(1), lines: [`Bir *${kisi}* avucunda ${sec(['iki aşık kemiği', 'fildişi bir zar', 'üç kapak ve bir nohut', 'iki yüzlü bir sikke'])} sallıyor.`, '"İki para koy," diyor. "Beş *al*. Ya da alma."'], choices: [
    { text: 'Oyna', ...p(2, { para: 5 }), ris: [0.5, { para: -5 }, ['Kaybettin. "Bir daha?" diyor. *Hep* öyle derler.']], res: ['Kazandın. Yüzü asılıyor. Sonra elini *sıkıyor*.'] },
    { text: 'Elini izle, hileyi bul', ...e(5, { akil: 1, para: 2 }), ris: [0.35, { para: -2 }, ['Hile yokmuş. Yalnızca *şanslıymış*. Özür diliyorsun.']], res: ['Parmağının arasında ikinci bir tane. Göz göze geliyorsunuz.', 'Sana iki para *uzatıyor*. Susman için.'] },
    { text: 'Yürü', ...f({ enerji: 3 }), res: ['Arkandan zarın sesi geliyor. *Tıkır*, tıkır.'] }] }) },
  { k: (st) => (st.sonsuz.ziyaret[st.era] || 0) > 1, f: ({ era }) => ({ hands: 'uzan', lines: ['Bu yolu *tanıyorsun*. Buradan geçmiştin.', `Bir taşta bir el izi var. Elini koyuyorsun: *Uyuyor*. ${era.name} seni unutmamış.`], choices: [
    { text: 'Yanına bir iz daha bırak', ...f({ enerji: 12, akil: 1 }), res: ['İki el yan yana. İkisi de *senin*.', 'Üçüncü gelişinde yalnız olmayacaksın.'], iz: `${era.name} çağında kendi el izini buldun.` },
    { text: 'Taşın altına bak', ...f({ para: 3 }), res: ['Küçük bir kese. Üstünde kendi *düğümün*.', 'Geçmişteki sen, gelecekteki seni *düşünmüş*.'] }] }) },
  { k: (st) => st.para >= 3, f: ({ kisi, yolcu }) => ({ bg: yolcu(), lines: ['Omzuna biri çarpıyor. Üç adım sonra kesenin *hafiflediğini* anlıyorsun.', `Kaçan bir *${kisi}*. Çok hızlı değil. Çok *aç* görünüyor.`], choices: [
    { text: 'Peşinden koş', ...e(8, { beden: 1 }), ris: [0.35, { para: -3 }, ['Kalabalığa karışıyor. Üç paran *gitti*.']], res: ['Yakalıyorsun. Keseyi uzatıyor, gözünü *kaçırıyor*.', 'Eksiksiz.'] },
    { text: 'Bırak gitsin', ...f({ para: -3, enerji: 9 }), res: ['Koşmuyorsun. Köşede durup sana *bakıyor*.', 'Utanç da bir *ödeme* biçimi.'] },
    { text: 'Arkasından "Ekmek bende!" diye bağır', ...f({ akil: 1, para: -1 }), res: ['Duruyor. Dönüyor. Birlikte *yiyorsunuz*.', 'Keseyi geri veriyor. Bir para eksik. Olsun.'], iz: 'Seni soyan biriyle ekmeğini paylaştın.' }] }) },
  { f: ({ sec }) => { const h = sec(['eşek', 'katır', 'yaşlı köpek', 'sakar deve']); return { lines: [`Yolun ortasında bir *${h}*. Yatmış. Kalkmıyor.`, 'Ayağında bir *diken*. Sahibi yok, ya da çok uzakta.'], choices: [
    { text: 'Dikeni çıkar', ...e(5, { akil: 1 }), res: [`Bir bağırış, bir çifte, sonra *yalama*.`, 'Üç durak boyunca arkandan geliyor.'], iz: `Bir ${h} seni üç durak boyunca izledi.` },
    { text: 'Yanına otur, sen de dinlen', ...f({ enerji: 12 }), res: ['Haklıymış. Burası dinlenmek için *iyi* bir yer.'] },
    { text: 'Yükünü sen taşı, sahibini bul', ...e(12, { beden: 1, para: 5 }), res: ['Sahibi bir söğüdün altında *ağlıyor*. Sonra gülüyor.', 'Kesesini avucuna boşaltıyor.'] }] }; } },
  { f: ({ st }) => ({ lines: ['*Akbaba* yolun ortasına konuyor. Bu sefer rüya değil.', '"Yükün ağır," diyor. "Paranı bana *bırak*, bacaklarını sana vereyim."'], choices: [
    ...(st.para > 0 ? [{ text: 'Bütün paranı bırak', ...f({ para: -999, enerji: 15 + Math.min(40, st.para * 4) }), info: `+${15 + Math.min(40, st.para * 4)} enerji`, res: ['Kanadının gölgesi üstünden *geçiyor*. Kesen boş, adımın hafif.', '"Göbeklitepe\'de de böyleydin," diyor.'], iz: 'Akbabaya bütün paranı bıraktın.' }] : []),
    { text: 'Bir tüyünü iste', ...f({ akil: 2 }), res: ['Gözünü kırpıyor. Bir tüy yere *süzülüyor*.', '"Herkes önce *para* sorar," diyor.'] },
    { text: 'Selam verip geç', ...f({ enerji: 5 }), res: ['O da başını eğiyor. *Eski* dostlar uzatmaz.'] }] }) },
  { f: ({ sec }) => ({ bg: 'catlak', hands: 'uzan', lines: ['Yol burada *çatlamış*. Çatlaktan eşyalar sızıyor.', `Bir taş balta, bir ${sec(['radyo', 'daktilo', 'pilli fener', 'plak'])}, bir ${sec(['amfora', 'mühür', 'tunç ayna', 'kandil'])}. Hepsi hâlâ *ılık*.`], choices: [
    { text: 'Taş baltayı al', ...f({ beden: 2, enerji: 5 }), res: ['Sapı avucuna *oturuyor*. Kendi elinle yontmuş gibi.', 'Belki de öyle.'] },
    { text: 'Satılabilecek olanı al', ...f({ para: 4 }), res: ['İki sapak sonra bir koleksiyoncu. Soru *sormuyor*.'] },
    { text: 'Çatlağa kulağını daya', ...f({ akil: 2 }), res: ['Bütün çağların pazar yeri *aynı anda* konuşuyor.', 'Bir kelimeyi hepsi söylüyor: "*Taze!*"'] }] }) },
  { f: ({ era, yerli }) => ({ lines: [`${era.place} yakınlarında bir *${yerli}* terini siliyor.`, '"İki el daha lazım," diyor. "Akşama *para* var."'], choices: [
    { text: 'Akşama kadar çalış', ...e(13, { beden: 1, para: 6 }), res: ['İş her çağda *aynı*: Eğil, kaldır, doğrul, belini tut.', 'Avucunda altı para, sırtında güzel bir ağrı.'] },
    { text: 'Daha kolay bir yol öner', ...f({ akil: 1, para: 2 }), ris: [0.3, { para: -2 }, ['"Biz bunu *hep* böyle yaparız," diyor.']], res: ['Bir kaldıraç, bir takoz. *Yarım* saatte bitiyor.', '"Bunu nereden biliyorsun?" "Çok *eğildim*."'] },
    { text: 'Kolay gelsin de, geç', ...f({ enerji: 4 }), res: ['"*Gelmez*," diyor. Gülüyorsunuz.'] }] }) },
  { f: ({ esya }) => ({ lines: ['Yolun üstünde camdan bir *oda*. İçi aydınlık, sessiz.', `Tek bir vitrin: *${esya.ad}*. Etikette şöyle yazıyor: "Sahibi *bilinmiyor*."`], choices: [
    { text: '"Benimdi" de', ...f({ enerji: 8, akil: 1 }), res: ['Görevli gülümsüyor. Etiketi çıkarıp arkasına bir şey *yazıyor*.', '"Sahibi: *Uğradı*."'], iz: `Bir müzede eski bir eşyanı buldun: ${esya.ad}.` },
    { text: 'Uzun uzun bak', ...f({ enerji: 11 }), res: ['Camda iki yansıma: Eşya ve *sen*.', 'Hangisi daha eski, camdan belli olmuyor.'] },
    { text: 'Gece bekçiliği yap', ...e(8, { para: 5 }), res: ['Gece boyunca hiçbir şey olmuyor. Müzelerde *iyi* haber budur.'] }] }) },
  { f: ({ kisi, yerli, D, era }) => ({ lines: [`Bir *${kisi}* ile bir *${yerli}* birbirine bağırıyor. İkisi de haklı, ikisi de *anlamıyor*.`, `Biri ${D.name} çağından, öbürü ${era.name} çağından. Kavganın konusu: bir *gölge*.`], choices: [
    { text: 'Tercüman ol', ...f({ akil: 2 }), res: ['"Diyor ki, biraz *kayar* mısın?" Sessizlik. Kayıyor.', 'Savaşların yarısı böyle *başlamıştı*.'], iz: 'İki çağın kavgasını bir cümleyle bitirdin.' },
    { text: 'Bir çatı kur: İki gölge', ...e(9, { beden: 1, para: 2 }), res: ['İki direk, bir örtü. Artık gölge *bol*.', 'Bu sefer de "kimin örtüsü" diye başlıyorlar.'] },
    { text: 'Gölgeye sen otur', ...f({ enerji: 10 }), res: ['İkisi de susup sana *bakıyor*. Sonra üçünüz de gülüyorsunuz.'] }] }) },
  { f: ({ sec }) => ({ hands: 'dinlen', lines: ['Gece. Yol görünmüyor ama *yıldızlar* aynı yerde.', sec(['Göbeklitepe\'de de bunlara bakmıştın.', 'Bir tanesi yavaşça kayıyor. Uydu mu, yıldız mı?', 'Bir çocuk sesi: "Hangisi bizim?" Cevap veren yok.'])], choices: [
    { text: 'Yıldızlarla yürümeye devam et', ...e(6, { akil: 1, para: 2 }), res: ['Sabaha karşı bir kervanı *solluyorsun*. Şaşkınlıktan sana iki para veriyorlar.'] },
    { text: 'Sırtüstü uzan', ...f({ enerji: 14 }), res: ['Toprak sıcak. Gökyüzü *ağır* ağır dönüyor.', 'Hangi yılda olduğunun bir an için *önemi* kalmıyor.'] }] }) },
  { f: ({ kisi, D }) => ({ lines: [`Bir *düğün*. Gelin bu çağdan, damat bir *${kisi}*.`, `Damadın akrabaları ${D.place} yakınından *gelememiş*. Onun tarafı bomboş.`], choices: [
    { text: 'Damadın tarafına geç', ...f({ enerji: 12 }), res: ['"Kimsin sen?" "*Uzaktan* akraba." Yalan sayılmaz.', 'Tabağın hiç boş kalmıyor.'], iz: 'Tanımadığın bir damadın tek akrabası oldun.' },
    { text: 'Davula uy', bec: ['ritim', 'Davula uy', 'Meydan seninle dönüyor.', 'Ayakların dolaştı. Kimse durmadı.'], ...f({ beden: 1, para: 2 }), res: ['Alnına bir para *yapıştırıyorlar*. Sonra bir tane daha.'], kotu: ['Yine de alnına para *yapıştırıyorlar*. Gönül almak için.'] },
    { text: 'Hediye bırak, yürü', ...p(2, { akil: 1, enerji: 14 }), res: ['Gelin arkandan koşup eline bir *çörek* tutuşturuyor.', 'Sıcacık. Üç durak yetiyor.'] }] }) },
  { f: ({ D, kisi }) => ({ lines: ['Yolun kenarında bir *mezar taşı*. Üstünde bir ad, altında bir tarih yok.', `Başında bir *${kisi}* oturuyor. "${D.name} çağından beri sorarım," diyor. "Bu kim, *bilen* var mı?"`], choices: [
    { text: 'Bir ad uydur, hikâyesini anlat', ...f({ akil: 1, enerji: 5 }), res: ['Dinliyor, gözleri *doluyor*. "Demek *öyle* biriymiş."', 'Artık öyle biri.'], iz: 'Adsız bir mezara bir hikâye verdin.' },
    { text: 'Taşı temizle, çiçek bırak', ...e(5, { beden: 1 }), res: ['Yosunun altından tek bir harf çıkıyor. Bir de *kuş*.', 'Yeter.'] },
    { text: 'Yanında sessizce otur', ...f({ enerji: 9 }), res: ['İki kişi bir taşa bakıyor. Bu da bir *anma*.'] }] }) },
];

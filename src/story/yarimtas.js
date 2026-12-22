// YARIM TAŞ — 14 çağı birbirine bağlayan gizem.
// Oyunun başında bir çakmaktaşı ikiye bölünür; yarısı bir çocuğa verilir. Her çağda biri o yarımla gelir.
// Bağ (st.soy.bag) her çağdaki tavra göre büyür, finali belirler. 1-7. çağlarda taşıyıcıların saçında
// doğuştan bir tutam beyaz vardır; 7. çağda soy kandan söze döner, sonrakiler o tutamı külle ağartır.
// Yer bağımsızdır: sahne, oyuncunun o an bulunduğu mekânda geçer (motor arka planı verir).
import { DEFAULT_AVATAR as D } from '../art/avatar.js';

const has = (f) => (st) => st.flags.includes(f);
const bagli = (n) => (st) => (st.soy?.bag || 0) >= n;
const kopuk = (n) => (st) => (st.soy?.bag || 0) < n;

export const TAS = {
  1: { ad: 'Nar', av: { ...D, skin: 4, face: 'yuvarlak', eyes: 'iri', hair: 'orgu', hairColor: 0, mouth: 'gulumseme', jewel: 'kemik' },
    ozet: 'Nar adında bir çocukla bir çakmaktaşını ikiye böldün.',
    lines: ['Uyuyamıyorsun. Ateşin öbür yanında küçük bir kız seni *izliyor*.', 'Adı *Nar*. Alnında, simsiyah saçının içinde bir tutam bembeyaz saç var.', '"Annem küçükken de sen böyleymişsin," diyor. "Neden *değişmiyorsun*?"', 'Elinde yumruk kadar bir çakmaktaşı. İkiye bölünmesini *istiyor*.'],
    choices: [
      { text: 'Taşı böl. "Yarısı senin. Beni unutma."', bag: 2, res: ['Taş tek vuruşta, tertemiz *ikiye* ayrılıyor.', 'Nar yarısını göğsüne bastırıyor. "Unutmam. Çocuklarım da *unutmaz*."', 'Öbür yarım senin *avucunda*. Kenarları hâlâ sıcak gibi.'] },
      { text: 'Taşı ona böldür, elini sen tut', bag: 2, effect: { beden: 1 }, res: ['Küçük elinin üstünde senin elin. Bir, iki... *Çat*.', 'Nar gülüyor. "Ben yaptım!" Yarısını sana *uzatıyor*.', '"Bir gün biri sana bunun *eşini* getirecek," diyor. Çocuk işte.'] },
      { text: '"Ben de bilmiyorum" de, taşı ikiye böl', bag: 1, effect: { akil: 1 }, res: ['"Bilmiyorsan *öğren*," diyor Nar. Çok ciddi.', 'Taşı bölüyorsun. Yarısını alıp *koşarak* gidiyor.', 'Öbür yarıyı atacak oluyorsun. Atamıyorsun. Kesene *koyuyorsun*.'] },
    ] },
  2: { ad: 'Boran', av: { ...D, skin: 5, face: 'oval', hair: 'daginik', hairColor: 1, brows: 'duz', mouth: 'duz' },
    ozet: 'Boran adında bir çoban, Nar\'ın yarısını taşıyordu.',
    lines: ['Damın kenarında genç bir çoban oturuyor. Adı *Boran*.', 'Başını çevirince ay ışığı alnına vuruyor: Bir tutam *beyaz* saç.', 'Boynundaki ipte bir taş sallanıyor. *Yarım* bir çakmaktaşı.', '"Ninemin ninesinden," diyor. "Eşi, *yürüyen* birindeymiş. Masal işte."'],
    choices: [
      { text: 'Kesenden kendi yarını çıkar', bag: 2, res: ['Boran\'ın nefesi *kesiliyor*.', 'İki yarım birbirine değiyor. Aralarında *kıl* kadar boşluk yok.', '"Masal değilmiş," diye fısıldıyor. "Bunu *çocuklarıma* anlatacağım."'] },
      { text: '"O masalı baştan anlat"', bag: 1, effect: { akil: 1 }, res: ['Masalda bir kız, bir ateş ve hiç *yaşlanmayan* biri var.', 'Boran kızın adını bilmiyor. Sen *biliyorsun*.', '"Nar," diyorsun. "Adı Nar\'dı." Boran sana uzun uzun *bakıyor*.'] },
      { text: 'Sus. Elin kesende kalsın', bag: 0, effect: { enerji: 5 }, res: ['Boran omuz silkip sürüsüne *dönüyor*.', 'İki yarım bir kol boyu *yakındı* birbirine.', 'Gece uzun sürüyor.'] },
    ] },
  3: { ad: 'Hatala', av: { ...D, skin: 4, face: 'uzun', hair: 'uzun', hairColor: 1, eyes: 'badem', mouth: 'ciddi', jewel: 'boncuk' },
    ozet: 'Hatala, taşı borcuna karşılık rehin bırakmıştı.',
    lines: ['Kapıda bir kadın bekliyor. Yerli bir çiftçi: *Hatala*. Örtüsünün altından bir tutam beyaz saç görünüyor.', '"Bir tefeciye bir taş *rehin* bıraktım," diyor. "Gülerek aldı. Ama o taş bizim."', '"Kaç yıllık, bilen yok," diyor utanarak. "Çok *eski* işte."', { when: has('yazi'), text: 'Rehin tabletini gösteriyor. Okuyorsun: "Bir adet *kırık* taş. Değersiz."' }],
    choices: [
      { text: 'Rehini kendi gümüşünle geri al', cost: { para: 2 }, bag: 2, effect: { para: -2 }, res: ['Tefeci omuz silkiyor. Taş sana göre *ucuz*.', 'Hatala yarısını alıp alnına götürüyor. Sonra senin *kesene* bakıyor.', '"Sende de var," diyor. "Değil mi?" Başını *eğiyorsun*.'] },
      { text: 'Tefeciye taşın uğursuz olduğunu söyle', bag: 1, effect: { akil: 1 }, res: ['"O taşı tutan *yaşlanmazmış*," diyorsun. "Ama herkesi gömermiş."', 'Tefeci taşı kapının önüne *atıyor*.', 'Hatala gülmekten iki büklüm. "Bunu *torunlarıma* anlatırım."'] },
      { text: '"Borç borçtur" de', bag: 0, res: ['Hatala bir şey *demiyor*. Gidiyor.', 'Haftalar sonra bir çocuk koşarak geçiyor. Boynunda *yarım* bir taş.', 'Demek geri almış. *Sensiz*.'] },
    ] },
  4: { ad: 'Zida', av: { ...D, skin: 6, face: 'oval', hair: 'kisa', hairColor: 0, brows: 'kalin', mouth: 'gulumseme' },
    ozet: 'Zida adında bir ulak, taşı yolculukların uğuru sayıyordu.',
    lines: ['Genç bir ulak dizlerinin üstüne çöküp su içiyor. Adı *Zida*. Alnında o beyaz tutam.', 'Kemerinde deri bir kese. İçinden bir taş çıkarıp *öpüyor*.', '"Yol uğuru," diyor. "Bizim ailede bir söz var: *Yürüyen* birini bulursan, geri ver."', '"Neyi geri vereceğimizi *kimse* hatırlamıyor."'],
    choices: [
      { text: '"Taşı değil. Haberi. Nar\'ı hatırladığınızı."', bag: 2, res: ['Zida taşı sıkıca *tutuyor*.', '"Nar," diye tekrarlıyor. Adı bir mesaj gibi *ezberliyor*. İşi bu.', '"Bunu ulaştıracağım," diyor. "Kaç yıl *sürerse* sürsün."'] },
      { text: 'Yanında bir konak boyu koş', cost: { enerji: 15 }, bag: 2, effect: { enerji: -15, beden: 1 }, res: ['Toz, nefes, ayak *sesi*. Konuşmuyorsunuz.', 'Konakta ellerini dizine dayıyor: "Hiç *yorulmadın*."', 'Sonra kesene bakıyor. Anlıyor. *Sormuyor*.'] },
      { text: '"Batıl şeyler. Hızlı koş, yeter."', bag: 0, effect: { akil: 1 }, res: ['Zida gülüyor. "Belki. Ama hiç *düşmedim*."', 'Kalkıp gidiyor. Taş kemerinde *zıplıyor*.', 'Senin yarın kesende *ağırlaşıyor*.'] },
    ] },
  5: { ad: 'Tariri', av: { ...D, skin: 5, face: 'kalp', hair: 'topuz', hairColor: 1, eyes: 'badem', mouth: 'dolgun' },
    ozet: 'Tariri taşı eritip bronza gömmek istiyordu.',
    lines: ['Bir dökümcünün kızı, *Tariri*, avucunda bir şey çeviriyor. Alnındaki beyaz tutam ise bulanmış.', '"Bizde bir taş var," diyor. "Hep *kaybolacak* diye korkuyoruz."', '"Bronzun içine dökeceğim. Bir aslanın *kalbine*. O zaman kaybolmaz."', 'Ama o zaman kimse onu bir daha *göremez*.'],
    choices: [
      { text: '"Kalbe değil. Bir halkaya tak, taşınsın."', bag: 2, effect: { akil: 1 }, res: ['Tariri düşünüyor, sonra ince bir bronz *çerçeve* döküyor.', 'Taş artık bir kolye. Kırık yüzü *açıkta*.', '"Eşi gelirse *otursun* diye," diyor. Sana bakmadan.'] },
      { text: 'Kendi yarını göster: "Kaybolmaz."', bag: 2, res: ['Tariri çekicini *düşürüyor*.', 'İki yarımı örsün üstünde birleştiriyor. Dünyanın en *sessiz* sesi.', '"Demek biz seni değil," diyor, "sen *bizi* bekliyormuşsun."'] },
      { text: '"Senin taşın. Sen bilirsin."', bag: 0, res: ['Tariri kalıbın başında uzun süre *duruyor*.', 'Son anda taşı geri *çekiyor*. Parmağı yanıyor.', '"Yapamadım," diyor. "Biri *kızar* gibi geldi."'] },
    ] },
  6: { ad: 'Eirene', av: { ...D, skin: 3, face: 'oval', hair: 'topuz', hairColor: 2, eyeColor: 2, mouth: 'gulumseme', jewel: 'kupe' },
    ozet: 'Eirene masalı ilk kez yazıya geçirdi.',
    lines: ['Genç bir kopyacı, *Eirene*, işten sonra da yazıyor. Kendi yazısını.', '"Ailemin *masalı*," diyor. "Hep ağızdan ağıza geldi. Her seferinde biraz değişti."', 'Alnındaki beyaz tutamı kulağının arkasına atıyor. "Sonunu *bilmiyoruz*."', 'Yaprağın köşesine bir taş koymuş, uçmasın diye. *Yarım* bir taş.'],
    choices: [
      { text: 'Masalı doğrusuyla anlat, o yazsın', cost: { enerji: 10 }, bag: 3, effect: { enerji: -10, akil: 1 }, res: ['Nar, Boran, Hatala, Zida, Tariri. Kalem hiç *durmuyor*.', 'Sonunda Eirene başını kaldırıyor. "Bunları *nereden* biliyorsun?"', 'Kendi yarını yaprağın öbür köşesine koyuyorsun. Rüzgâr artık *uçuramaz*.'] },
      { text: '"Sonu yok. Boş bırak."', bag: 1, effect: { akil: 1 }, res: ['Eirene son satırı *boş* bırakıyor.', '"Biri doldurur," diyor.', 'Yaprağı katlayıp taşı içine *sarıyor*.'] },
      { text: '"Masallar yazılınca ölür" de', bag: 0, res: ['Eirene kalemi *bırakıyor*. Sonra yeniden alıyor.', '"Yazılmayanlar da *unutulunca* ölür," diyor.', 'Haklı. Bir şey *diyemiyorsun*.'] },
    ] },
  7: { ad: 'Anna', av: { ...D, skin: 4, face: 'uzun', hair: 'uzun', hairColor: 9, eyes: 'cekik', mouth: 'duz' },
    ozet: 'Yaşlı Anna\'nın çocuğu yoktu. Soy orada kandan söze döndü.',
    lines: ['Yaşlı bir kadın kolundan tutuyor: *Anna*. Saçının hepsi beyaz. Ama bir tutamı daha *beyaz*.', '"Seni bütün ömrüm *aradım*," diyor. "Çocuğum olmadı. Taş bende bitiyor."', 'Avucunu açıyor. Yarım taş, bronz çerçevesinde *yıpranmış*.', '"Al. *Tamamlandı* say."'],
    choices: [
      { text: '"Soy kan değil, sözdür. Bir yetime ver."', bag: 3, effect: { akil: 1 }, res: ['Anna uzun süre *susuyor*. Sonra gözleri parlıyor.', 'Fırının önünde uyuyan bir kız çocuğu var. *Adı bile* yok.', 'Anna kıza taşı veriyor, sonra parmağını küle batırıp kızın saçına bir tutam *beyaz* sürüyor.', '"Artık *Nar*\'ın kızısın," diyor.'] },
      { text: 'Onu dinle. Bütün gece.', bag: 2, effect: { enerji: 5 }, res: ['Anna kendi masalını anlatıyor. Aranan sen, arayan *o*.', 'Sabaha karşı: "Bir kız var," diyor. "Fırının önünde uyuyor. Ona *bırakacağım*."', 'Kızın saçına külle bir tutam *beyaz* sürüyor.'] },
      { text: 'Taşı al', bag: 0, res: ['İki yarım ilk kez *aynı* kesede.', 'Ama Anna\'nın elleri *boş* kalıyor. Bakamıyorsun.', 'Ertesi gün taşı geri götürüyorsun. Fırının önünde uyuyan bir kıza vermiş *gibi* yapıyorsun. O da almış gibi yapıyor.', 'Kız taşı bir daha hiç *bırakmıyor*.'] },
    ] },
  8: { ad: 'Aybüke', av: { ...D, skin: 3, face: 'yuvarlak', hair: 'orgu', hairColor: 0, eyes: 'cekik', mouth: 'gulumseme', jewel: 'boncuk' },
    ozet: 'Aybüke yarım taşı bir halı motifine dönüştürdü.',
    lines: ['Bir dokumacı, *Aybüke*, tezgâhının başında. Saçının bir tutamını külle *ağartmış*.', '"Bizde âdettir," diyor. "Neden, *bilen* yok."', 'Dokuduğu halıda hep aynı desen: Yarım bir *baklava*. Eşi yok, eksik.', '"Müşteriler yanlış sanıyor. Ama ninem *tamamlama* derdi."'],
    choices: [
      { text: 'Yanına otur, desenin eşini sen doku', cost: { enerji: 10 }, bag: 2, effect: { enerji: -10, beden: 1 }, res: ['İlmek ilmek, *gecenin* yarısına kadar.', 'İki yarım halının ortasında *buluşuyor*. Aybüke elini ağzına götürüyor.', '"Bunu *satmam*," diyor.'] },
      { text: '"Eksik değil. Bekliyor."', bag: 2, effect: { akil: 1 }, res: ['Aybüke deseni parmağıyla *izliyor*.', '"Bekleyen desen," diyor. Adı o günden sonra *öyle* kalıyor.', 'Boynundaki taşı görüyorsun. Göz *kırpıyorsun*.'] },
      { text: 'Halıyı satın al', cost: { para: 3 }, bag: 1, effect: { para: -3 }, res: ['Aybüke parayı sayıyor, halıyı *sarıyor*.', '"Bir gün geri getir," diyor. "*Bitince*."', 'Yıllar sonra halıyı bir yolcuya veriyorsun. Hâlâ *bitmemişti*.'] },
    ] },
  9: { ad: 'Yusuf', av: { ...D, skin: 5, face: 'koseli', hair: 'kisa', hairColor: 0, beard: 'biyik', mouth: 'ciddi' },
    ozet: 'Yusuf taşı annesinin ilacı için satacaktı.',
    lines: ['Genç bir saka, *Yusuf*, bir antikacının kapısında bekliyor. Eli cebinde.', '"Annem *hasta*," diyor. "Frenk bir müşteri bu taşa iyi para veriyormuş."', 'Avucunda bronz çerçeveli yarım taş. Saçındaki külün rengi terden *akmış*.', '"Eski diyorlar. Ama annem *yeni* olsun istiyorum. İyi olsun."'],
    choices: [
      { text: 'İlacın parasını sen ver, taş onda kalsın', cost: { para: 3 }, bag: 3, effect: { para: -3 }, res: ['Yusuf parayı alırken gözlerini *kaçırıyor*.', 'Bir hafta sonra kapında bir tas *çorba*. Annesi göndermiş.', 'Tasın altında bir not: "Yürüyen\'e. Nar\'dan beri *borçluyuz*."'] },
      { text: 'Annesinin başında bekle, ne biliyorsan yap', cost: { enerji: 15 }, bag: 2, effect: { enerji: -15, akil: 1 }, res: ['Kaynamış su, temiz bez, *sabır*. Galenos\'tan kalanlar.', 'Üçüncü gece ateş *düşüyor*.', 'Kadın gözünü açıyor, sana bakıyor. "Sen *osun*," diyor. Sonra uyuyor.'] },
      { text: '"Sat. İnsan taştan önemlidir."', bag: 1, res: ['Yusuf taşı satıyor. Annesi *iyileşiyor*.', 'Ertesi gün antikacıya gidiyorsun. Taşı geri alıp Yusuf\'un su kırbasına *atıyorsun*.', 'Bulduğunda sokağın ortasında *bağırıyor*. Kimse anlamıyor.'] },
    ] },
  10: { ad: 'Eleni', av: { ...D, skin: 2, face: 'oval', hair: 'topuz', hairColor: 3, eyes: 'badem', mouth: 'duz' },
    ozet: 'Eleni taşı bilmediği bir dildeki ninniyle birlikte saklıyordu.',
    lines: ['Paydosta bir dokumacı kız, *Eleni*, kıyıda oturmuş mırıldanıyor.', 'Sözleri kendi dilinden *değil*. "Anneannem öğretti," diyor. "Anlamını bilmiyoruz."', 'Şarkının içinde bir kelime geçiyor. Bir *ad*: Nar.', 'Yakasındaki iğne bronz. İçinde *yarım* bir taş.'],
    choices: [
      { text: 'Şarkıyı onunla birlikte söyle', bag: 3, effect: { enerji: 10 }, res: ['Sen de *biliyorsun*. Bilmediğini sandığın bir yerden.', 'Göbeklitepe\'nin ateş başı *ezgisi* bu. Sözleri yıpranmış ama yürüyor.', 'Eleni ağlıyor, neden ağladığını *bilmeden*.'] },
      { text: '"Nar bir insandı," de', bag: 2, effect: { akil: 1 }, res: ['"Meyve sanıyorduk," diyor Eleni.', 'Sonra iğneyi çıkarıp taşa yeniden *bakıyor*.', '"O zaman bu bir ninni değil," diyor. "*Mektup*."'] },
      { text: 'Dinle, bir şey söyleme', bag: 1, effect: { enerji: 5 }, res: ['Vapur düdüğü şarkıyı *bölüyor*. Eleni gülümsüyor.', 'Ertesi akşam yine *söylüyor*. Yine dinliyorsun.', 'Bazı şeyler anlatılmadan da *taşınıyor*.'] },
    ] },
  11: { ad: 'Cemile', av: { ...D, skin: 4, face: 'kalp', hair: 'kisa', hairColor: 1, eyes: 'iri', mouth: 'gulumseme' },
    ozet: 'Cemile ailesine soyadı olarak "Yarımtaş" adını aldı.',
    lines: ['Genç bir öğretmen, *Cemile*, elinde bir kâğıtla karşına çıkıyor. Kısa saçının bir tutamı tebeşirle *beyaz*.', '"Soyadımızı seçtik," diyor. Gururla okuyor: "*Yarımtaş*."', '"Memur güldü. Ama dedem masaya bir taş *koydu*, memur sustu."', { when: has('soyad_tasci'), text: 'Senin soyadın Taşçı. Cemile kâğıda bakıp *kaşını* kaldırıyor.' }, '"Bir de *vasiyet* var: Öbür yarının adresini bulmak."'],
    choices: [
      { text: 'Kâğıdın arkasına bir adres yaz', bag: 2, effect: { akil: 1 }, res: ['Adres değil, bir *cümle*: "Yola çıktı. Geliyor."', 'Cemile okuyor. Yeni harflerle, *eski* bir söz.', 'Kâğıdı dörde katlayıp taşın yanına *koyuyor*.'] },
      { text: 'Yarını masaya koy', bag: 3, res: ['Tebeşir elinden *düşüyor*.', 'Cemile iki yarımı birleştiriyor, ayırıyor, yine *birleştiriyor*. Bir öğretmen gibi: emin olana kadar.', '"Bunu derste *anlatamam*," diyor. "Ama kızıma anlatırım."'] },
      { text: '"Güzel soyadı" de, geç', bag: 0, res: ['Cemile teşekkür ediyor. Bir an *duruyor*.', '"Sizi bir yerden tanıyor *muyum*?"', '"Sanmam," diyorsun. İkiniz de *inanmıyorsunuz*.'] },
    ] },
  12: { ad: 'Murat', av: { ...D, skin: 4, face: 'yuvarlak', eyes: 'iri', hair: 'kisa', hairColor: 0, mouth: 'sirit', mark: 'cil' },
    ozet: 'Küçük Murat taşı sapanla fırlatmak üzereydi.',
    lines: ['Sekiz yaşında bir çocuk elinde *sapan*, bir teneke kutuya nişan almış.', 'Sapanın içindeki taş *parlıyor*. Kenarı düz, kırık. Yarım.', '"Babaannemin çekmecesinden aldım," diyor *Murat*. "Bir sürü eski şey var orada."', 'Lastiği iyice *geriyor*.'],
    choices: [
      { text: '"Dur! Sana daha iyisini vereyim."', bag: 2, effect: { akil: 1 }, res: ['Cebinden bir misket çıkarıp *takas* ediyorsun.', 'Murat kârlı çıktığından *emin*.', 'Akşam taşı babaannesine götürüyorsun. Kadın saçındaki beyaz tutama dokunup *ağlıyor*.', '"Biz bunu size *geri* mi verecektik?" "Hayır," diyorsun. "Saklayacaktınız."'] },
      { text: 'Önüne geç, taşı havada yakala', cost: { enerji: 10 }, bag: 2, effect: { enerji: -10, beden: 2 }, res: ['*Şak!* Avucun yanıyor. Ama taş sağlam.', 'Murat\'ın ağzı açık. "Bunu bana *öğretir* misin?"', '"Taşı yerine koyarsan." Koyuyor. Sonra *yıllarca* anlatıyor.'] },
      { text: 'Bırak atsın, sonra birlikte arayın', bag: 1, effect: { beden: 1 }, res: ['Teneke devriliyor. Taş otların arasına *uçuyor*.', 'Hava kararana kadar *arıyorsunuz*. Murat bir ara oyunu bırakıp ciddileşiyor.', 'Buldu. Artık onu *kaybetmenin* ne demek olduğunu biliyor.'] },
    ] },
  13: { ad: 'Elif', av: { ...D, skin: 3, face: 'oval', hair: 'uzun', hairColor: 1, eyes: 'badem', mouth: 'gulumseme', mark: 'ben' },
    ozet: 'Elif Yarımtaş, öbür yarıyı internette arıyordu.',
    lines: ['Bir forumda bir *ilan*: "Elimizde yarım bir çakmaktaşı var. Öbür yarısı sizde mi?"', 'Yazan: *Elif Yarımtaş*, arkeoloji öğrencisi.', '"Hocam bu işçilik on bin yıldan *eski* olabilir dedi. Ailem hep bir masal anlatır."', 'İlanın altında tek bir *cevap* yok. Bir yıldır.'],
    choices: [
      { text: 'Cevap yaz: "Evet."', bag: 3, res: ['Buluştuğunuzda Elif bir sürü soru *hazırlamış*. Hiçbirini soramıyor.', 'Taşları masaya koyuyorsunuz. Çay bardaklarının arasında, on bir bin yıl sonra, *tık*.', '"Hoş geldin," diyor. Yalnızca *bunu*.'] },
      { text: 'Fotoğrafını gönder, adını yazma', bag: 2, effect: { akil: 1 }, res: ['Elif iki fotoğrafı ekranda *üst üste* bindiriyor. Tam oturuyor.', 'Bir dakika sonra yanıt: "*Kimsiniz*?"', '"Yürüyen," yazıyorsun. Ve bir gün *geleceğini*.'] },
      { text: 'Sekmeyi kapat', bag: 0, effect: { enerji: 5 }, res: ['Ekran *karanlık*. Yüzün yansıyor.', 'Bir hafta sonra yeniden bakıyorsun. İlan hâlâ *orada*.', 'Altında Elif\'in kendi notu: "Acelemiz yok. *Bekleriz*."'] },
    ] },
  14: { ad: 'Nar', av: { ...D, skin: 4, face: 'yuvarlak', eyes: 'iri', hair: 'orgu', hairColor: 0, mouth: 'gulumseme' },
    final: true,
    lines: ['Tam giderken küçük bir el ceketini *çekiyor*.', 'Sekiz yaşında bir kız. Alnında bir tutam *beyaz* saç. Külle değil: Doğuştan.', '"Benim adım *Nar*," diyor.', 'Arkasında yaşlı bir kadın duruyor. *Elif*. Elinde eski bir defter.',
      { when: bagli(22), text: 'Defterin her sayfasında bir ad: Boran, Hatala, Zida, Tariri, Eirene, Anna... Hepsinin yanında aynı not: "*Geldi. Yanımızdaydı.*"' },
      { when: (st) => bagli(12)(st) && kopuk(22)(st), text: 'Defterde adlar var. Bazılarının yanında "*gördü*" yazıyor. Bazılarının yanı boş.' },
      { when: kopuk(12), text: 'Defterin çoğu sayfası boş. Yalnızca en başta bir cümle: "*Bir gün gelirse, kızmayın.*"' },
      'Küçük Nar avucunu *açıyor*. Yarım taş.'],
    choices: [
      { text: 'Yarını ona ver. "Artık senin."', bag: 2, flag: 'tas_verdi', res: ['İki yarım on bir bin yıl sonra *tek* taş.', 'Küçük Nar iki eliyle tutuyor. "Peki sen *şimdi* ne yapacaksın?"', 'O gece suya eğildiğinde yüzünde bir şey görüyorsun. Şakağında, bir tutam *beyaz* saç.', 'İlk kez zaman sana da *dokunuyor*. Gülümsüyorsun.'] },
      { text: 'Taşları birleştir, sonra yine ayır', bag: 2, flag: 'tas_sakladi', res: ['*Tık.* Bir an için eksik hiçbir şey yok.', 'Sonra yarısını geri alıyorsun. Nar *anlıyor*. Gerçekten anlıyor.', '"Bir gün biri sana bunun eşini getirecek," diyor. *Biliyorsun*.', 'Yürüyorsun. Arkanda bir çocuk el *sallıyor*. Hep öyleydi.'] },
      { text: 'İki yarımı da ilk ateşin yandığı yere göm', bag: 1, flag: 'tas_gomdu', res: ['Nar toprağı elleriyle *kazıyor*. Sen de.', 'Taş, çıktığı toprağa *dönüyor*. Üstünü birlikte örtüyorsunuz.', '"Kaybolmaz mı?" "Hayır," diyorsun. "Birileri hep *kazar*."'] },
    ] },
};

export const SONLAR = {
  tas_verdi: 'Taşı Nar\'a verdin. Zaman ilk kez sana da dokundu.',
  tas_sakladi: 'Yarını geri aldın ve yürümeye devam ettin.',
  tas_gomdu: 'Taşı, ilk ateşin yandığı toprağa geri verdiniz.',
};

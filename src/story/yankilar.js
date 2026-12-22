// Yankılar: önceki çağlarda verilen kararlar, çağ geçişlerinde akbabanın rüyasında geri döner.
// [kararın çağı, iz (flag), rüyada söylenen, oyun sonunda "Taşların hatırladıkları" satırı]
// Yalnızca tek bir çağa ait izler kullanılır; aynı adı birden çok çağda geçen izler buraya konmaz.
export const YANKILAR = [
  [1, 'kurttan_kacti', 'Karanlıkta iki çift *göz* görüyorsun. O gece dalları bırakıp kaçmıştın. Bu sefer kaçmıyorsun.', 'Kurtlardan kaçtın.'],
  [1, 'ana_fark_etti', 'Yaşlı Ana közlerin çevresine taş diziyor. "Bunu *senden* öğrendim," diyor.', 'Ateşi taşlarla korudun.'],
  [1, 'kaya_dost', 'Kaya\'nın kalemi hâlâ taşa vuruyor. Çıkan ses senin *adın* gibi.', 'Kaya\'ya yeni bir kalem yonttun.'],
  [1, 'tohum_sakla', 'Avucunda bir tutam buğday var. Sakladığın taneler ufka kadar *uzanan* bir tarla olmuş.', 'Taneleri yemeyip sakladın.'],
  [1, 'karahan_dost', 'Yılangöz bir kabı iki eliyle tutuyor. "Sözünü *tuttun*," diyor.', 'Karahan Tepe ile dost oldun.'],
  [1, 'kopek', 'Bir yavru köpek ayağının dibinde uyuyor. Bin yıl geçmiş ama seni *tanıyor*.', 'Yavruyu yanına aldın.'],
  [1, 'cocuk_kurtardi', 'Bir çocuk elini tutuyor. Büyümüş, çocukları olmuş, onların da çocukları. Hepsi sana *bakıyor*.', 'Bir çocuğu kurtardın.'],
  [1, 'simge_tilki', 'Taştaki *tilki* başını çeviriyor. Onu sen seçmiştin. Göz kırpıyor.', 'Taşa tilkiyi seçtin.'],
  [1, 'simge_domuz', 'Taştaki *yaban domuzu* yeri eşeliyor. Gücünü ondan istemiştin.', 'Taşa yaban domuzunu seçtin.'],
  [1, 'simge_akbaba', 'Taşa seçtiğin *akbaba* kanatlarını açıyor. Seni bugüne o taşımış.', 'Taşa akbabayı seçtin.'],
  [2, 'nine_evi', 'Ece Nine damın üstünde oturuyor. "Evin kapısı *yukarıda*," diyor. "Unutma, aşağı değil, yukarı bak."', 'Ece Nine\'nin evinde yaşadın.'],
  [2, 'ayna', 'Obsidyen aynada yüzüne bakıyorsun. Ayna yaşlanmış, sen *hayır*.', 'Obsidyen aynayı sakladın.'],
  [2, 'kis_sakladi', 'Kapalı bir ambarın önündesin. İçerisi dolu. Dışarıda biri *üşüyor*.', 'Kışın ambarını kapattın.'],
  [2, 'resim_harita', 'Duvara çizdiğin köy bir kente, kent bir *ülkeye* dönüşüyor.', 'Duvara köyün haritasını çizdin.'],
  [2, 'resim_leopar', 'Duvardaki iki leopar yan yana yürüyor. Birinin adı *güç*, ötekinin adı korku.', 'Duvara iki leopar çizdin.'],
  [2, 'evi_verdi', 'Ece Nine\'nin damında tanımadığın çocuklar oynuyor. Biri sana *el sallıyor*.', 'Nine\'nin evini göçmen bir aileye verdin.'],
  [2, 'arabulucu', 'Paylaşılan bir damın üstünde iki komşu yemek yiyor. Senin için de bir *kap* koymuşlar.', 'İki komşuyu barıştırdın.'],
  [3, 'hile', 'Bir çuvalın dibinden kumaşlar taşıyor, taşıyor. Elin hâlâ onları *saklamaya* çalışıyor.', 'Kumaşları gümrükten sakladın.'],
  [3, 'sozluk', 'Kil tabletin bir yanında Asurca, bir yanında yerli dil. Ortada senin *parmak izin* var.', 'İki dili tek tablete yazdırdın.'],
  [3, 'tablet_kurtardi', 'Alevlerin içinden tabletler taşıyorsun. Ateş onları yakmamış, *pişirmiş*. Artık sonsuza dek kalacaklar.', 'Tabletleri yangından kurtardın.'],
  [3, 'gumus_kurtardi', 'Gümüş kesesi elinde. Arkanda binlerce *söz* yanıyor.', 'Yangından gümüşü kurtardın.'],
  [3, 'sure_verdi', 'Bir çiftçi sana bir başak uzatıyor. "Hasada kadar *bekledin*," diyor.', 'Borçluya hasada kadar süre verdin.'],
  [3, 'acimasiz', 'Bir tarlanın ortasında duruyorsun. Tarla senin. Ekecek *kimse* yok.', 'Borcuna karşılık birinin tarlasını istedin.'],
  [4, 'diptik', 'Deniz dibinde balmumlu bir tablet açılıyor. İçinde henüz *yazılmamış* bir cümle var.', 'Batıktan yazı tabletini kurtardın.'],
  [4, 'yaralilar', 'Kıyıda bir ateş yanıyor. Gemiden kurtulanlar çevresine oturmuş, sana *yer* açıyorlar.', 'Yaralılara baktın.'],
  [4, 'merhamet', 'Aç bir adam ekmeğini ikiye bölüyor. Yarısını sana *uzatıyor*.', 'Aç bir hırsızı bağışladın.'],
  [4, 'mektup_puduhepa', 'Kile yazdığın mektup bir ulağın elinde koşuyor. Bir savaş, bir *cümleyle* bitiyor.', 'Barış mektubunu kile sen geçirdin.'],
  [5, 'su_sirasi', 'Bir kanalda su yürüyor. Her bahçeye *sırayla* uğruyor.', 'Suyun sırayla paylaşılmasını sağladın.'],
  [5, 'thales', 'Güneş kararıyor. Yanında biri gülümsüyor: "Korkma. *Hesapladım*."', 'Thales\'e nasıl bildiğini sordun.'],
  [5, 'temel', 'Bir temelin altında bir sikke uyuyor. Onu sen koydun. Üstüne üç *tapınak* yapılmış.', 'Bir temele sikke gömdün.'],
  [6, 'kodeks', 'Yapraklar dikiliyor, katlanıyor, kapanıyor. Dünyanın bütün *kitapları* aynı sesi çıkarıyor.', 'Yaprakları katlayıp dikmeyi önerdin.'],
  [6, 'strabon_sir', 'Genç Strabon defterini kapatıyor. "Bunu *yazmadım*," diyor. "Kimse inanmazdı."', 'Strabon\'a sırrını söyledin.'],
  [6, 'galenos', 'Galenos bir yaranın üstüne eğilmiş. "Elini *çekme*," diyor. "Az kaldı."', 'Galenos\'a yardım ettin.'],
  [7, 'yakti', 'Kalabalığın içinde yürüyorsun. Elinde bir *meşale* var. Kimin verdiğini hatırlamıyorsun.', 'Nika gününde kalabalıkla yürüdün.'],
  [7, 'eudokia', 'Eudokia fırından bir ekmek çıkarıyor. Sokak yanmış ama fırın hâlâ *sıcak*.', 'Eudokia\'yı korudun.'],
  [7, 'kurtardi_kubbe', 'Dev bir kubbe başının üstünde soluk alıyor. Ayaklarından biri senin *sayende* ayakta.', 'Ayasofya\'nın kemerini kurtardın.'],
  [7, 'defter', 'Bir defter açılıyor. İçinde yalnızca adlar var. Sen okudukça her biri *ışıyor*.', 'Vebada ölenlerin adlarını yazdın.'],
  [7, 'mozaik', 'Altın bir duvarda bir yüz sana bakıyor. Gözünü sen *yerleştirmiştin*.', 'Bir mozaiğin gözünü yerleştirdin.'],
  [8, 'evran_sir', 'Ahi Evran elindeki deriyi yumuşatıyor. "Uzun yaşamak marifet değil," diyor. "*İyi* yaşa."', 'Ahi Evran\'a sırrını söyledin.'],
  [8, 'sans', 'Bir pabuççu yeni diktiği çifti önüne koyuyor. Dikişler bu sefer *düzgün*.', 'Bir ustaya ikinci bir şans verdin.'],
  [8, 'kural', 'Bir damda ters dönmüş bir pabuç duruyor. Kural *kuraldı*. Yine de o damı unutamıyorsun.', 'Kuralı bozdurmadın.'],
  [8, 'siginak', 'Şifahanenin kapısı kapalı. İçeride yüzlerce insan *soluk* alıyor.', 'Kadınları ve çocukları şifahaneye topladın.'],
  [9, 'kurtardi9', 'Ahşap bir ev yanıyor. İçi *boş*. Çünkü sen kapıyı çalmıştın.', 'Yangında komşuları çıkardın.'],
  [9, 'hattat_harf', 'Rıza Efendi bir harf çiziyor. Harf kurşuna, kurşun binlerce *sayfaya* dönüşüyor.', 'Hattatı matbaayla buluşturdun.'],
  [9, 'harfler', 'Bir sandığın içinde kurşun harfler *bekliyor*. Uygun cümleyi arıyorlar.', 'Matbaanın harflerini sakladın.'],
  [10, 'sandik_kurdu', 'İşçiler bir sandığa birer kuruş atıyor. Sandık hiç *boşalmıyor*.', 'İşçilerle yardım sandığı kurdun.'],
  [10, 'kazan_kurtardi', 'Bir vana dönüyor. Buhar *ıslık* çalıyor. Kimse ölmüyor.', 'Kazan patlamadan vanayı açtın.'],
  [10, 'ilk_turkce', 'Tellerin içinde bir ses: nokta, çizgi, nokta. İlk kez kendi *dilinde*.', 'İlk Türkçe telgrafı çözdün.'],
  [11, 'yasli_dost', 'Yaşlı bir adam torununa mektup yazıyor. Eli titriyor, *harfler* titremiyor.', 'Yaşlı bir adama yazmayı öğrettin.'],
  [11, 'ismet', 'Tezgâhın başında İsmet, onun yanında başka bir *çırak*. Senin öğrettiğini anlatıyor.', 'İsmet\'e tezgâhı öğrettin.'],
  [11, 'salter', 'Bir şalter iniyor. Fabrika susuyor. O sessizlikte bir *kalp* atıyor.', 'Şalteri indirip bir işçiyi kurtardın.'],
  [12, 'battaniye', 'Bir mühendis tezgâhın başında uyuyor. Üstünde senin örttüğün *battaniye*, elinde hâlâ somun anahtarı.', 'Uyuyan mühendisin üstünü örttün.'],
  [12, 'bej_doldu', 'Bir bidon boşalıyor. Bir motor *durmuyor*.', 'Bej Devrim\'in deposunu doldurdun.'],
  [12, 'nermin', 'Küçük Nermin bir kâğıda köprü çiziyor. Sonra üstünden *yürüyüp* geçiyor.', 'Nermin\'in okumasını sağladın.'],
  [13, 'organize', 'Karanlıkta eller birbirini buluyor. Zincirin ilk halkası *sensin*.', 'Deprem gecesi insanları topladın.'],
  [13, 'dinleme', 'Herkes susuyor. Taşların altından bir *ses* geliyor. Onu ilk sen duyuyorsun.', 'Enkazda sesleri dinledin.'],
  [13, 'aylin_sir', 'Aylin başını kaldırıyor. "Bunca zaman," diyor, "*yalnız* mıydın?"', 'Aylin\'e gerçeği söyledin.'],
  // Yan hikâyelerin izleri
  [1, 'yan1_sira', 'Bir pınarın başında uzun bir *sıra* var. Kimse itişmiyor. Sıranın sonu görünmüyor.', 'Pınarda sıra beklemeyi başlattın.'],
  [1, 'yan1_isaret', 'Bir kayada bir tilki ile bir turna *konuşuyor*. Dilleri ayrı, gülüşleri aynı.', 'İki kabilenin işaretini aynı kayaya kazıdın.'],
  [2, 'yan2_duvar', 'Bembeyaz bir duvarın önünde küçük bir kız sana fırçasını *uzatıyor*. Hiç konuşmuyor.', 'Sessiz kıza bir duvar verdirdin.'],
  [3, 'yan3_hata', 'Boş bir masa. Üstünde kuru bir kamış kalem. Sahibi hâlâ *yürüyor*.', 'Suçsuz bir kâtibi suçladın.'],
  [3, 'yan3_adalet', 'Kırık bir tablet parçası avucunda *ısınıyor*. Şimat uzaktan başını eğiyor.', 'Şimat\'ı sahte borçtan kurtardın.'],
  [4, 'yan4_deniz', 'Bir çocuk kıyıya doğru koşuyor. Ayakları suya *değince* büyüyor.', 'Rehin bir çocuğu denizine kavuşturdun.'],
  [4, 'yan4_midye', 'Bir midyeyi kulağına götürüyorsun. İçinde bir çocuk *gülüyor*.', 'Tarhu\'ya denizden bir parça verdin.'],
  [5, 'yan5_yedi', 'Keçi derisinden bir kanat başının üstünden geçiyor. Yedi adım, sonra yetmiş, sonra *bulutlar*.', 'Aršu\'nun yedi adımlık uçuşunu gördün.'],
  [6, 'yan6_philon', 'Bir rafta ince bir tomar *parlıyor*. Üstünde sahibinin kendi adı var.', 'Philon\'a kendi adıyla yazdırdın.'],
  [7, 'yan7_alkis', 'Otuz bin kişi aynı anda *alkışlıyor*. Yaşlı bir at kulağını dikiyor.', 'Polydoros\'un son yarışında yanındaydın.'],
  [8, 'yan8_tam', 'Bir ney başlıyor. Yarısında duracak sanıyorsun. *Durmuyor*.', 'Yarım kalmış bir besteyi tamamladın.'],
  [8, 'yan8_bekle', 'Bir ney başlıyor, ortasında *susuyor*. Sen de nefesini tutuyorsun.', 'Bir besteyi yarım bıraktın.'],
  [9, 'yan9_dizgici9', 'Kurşun elifler uyuyan bir çocuğun yastığının altında *ışıldıyor*.', 'Harfleri çalan çocuğa bir meslek verdin.'],
  [10, 'yan10_okul10', 'Bacanın dibinde on dört çocuk aynı harfi *okuyor*. Sonra on dört bin.', 'Fabrikada çocuklar için ders başlattın.'],
  [11, 'yan11_kitaplik', 'Bir eşek köprüden geçiyor. Sırtında *dünyalar* var.', 'Köylere eşekle kitap taşıdın.'],
  [12, 'yan12_cati', 'Altmış güvercin aynı anda dönüyor. Gökyüzüne bir *cümle* yazıyorlar.', 'Güvercinlere çatıda yer buldun.'],
  [13, 'yan13_dinledi', '"Hangi balık yüzmez?" diye soruyor bir ses. Sen de *biliyorsun* artık.', 'Derya\'nın kutusunu açmasına yardım ettin.'],
];

// Yeni çağa girerken gösterilecek en fazla iki yankı: biri en eski, biri yakın geçmişten.
export function yankiSec(st, rnd = Math.random) {
  const used = st.yankilar || [];
  const pool = YANKILAR.filter(([era, flag]) => era < st.era && st.flags.includes(flag) && !used.includes(flag));
  if (!pool.length) return [];
  const yakin = pool.filter((y) => y[0] === st.era - 1), eski = pool.filter((y) => y[0] < st.era - 1);
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const out = [];
  if (eski.length) out.push(pick(eski));
  if (yakin.length) out.push(pick(yakin));
  st.yankilar = [...used, ...out.map((y) => y[1])];
  return out.map((y) => y[2]);
}
export function hatiralar(st) { return YANKILAR.filter(([, f]) => st.flags.includes(f)).map(([era, , , t]) => [era, t]); }

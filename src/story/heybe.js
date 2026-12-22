// HEYBE — her çağın sonunda bir eşya seçilir ve yanında taşınır. Eskidikçe değerlenir.
// [kimlik, çağ, ad, simge, renk, not, hatıra, (armağan metni), (koşul: iz)]
const L = [
  ['ceylan_kemik', 1, 'Kemik iğne', 'igne', '#e8dcc0', 'Ceylan kemiğinden. Ucu hâlâ *sivri*.', 'Yaşlı Ana dikişi böyle öğretmişti: "Acele eden kendi elini *diker*."'],
  ['akbaba_tuy', 1, 'Akbaba tüyü', 'tuy', '#5a4a44', 'Kapkara, uzun. *Rüzgârda* hâlâ titriyor.', 'Rüyandaki akbabayı hatırlıyorsun. Bazen *hâlâ* geliyor.'],
  ['tas_kap', 1, 'Taş kap', 'kap', '#9a948a', 'Ağır, soğuk, *sabırlı*. Kenarında bir diş izi gibi çentik.', 'İçinden ilk içtiğin su dereden, *buz* gibiydi.'],
  ['kil_boga', 2, 'Kilden boğa', 'hayvan', '#b5653a', 'Avuç içi kadar. Boynuzunun biri *kırık*.', 'Bir çocuk yapmıştı. "Bu seni *korur*," demişti. Korudu.', 'Bir çocuğun avucuna bırakıyorsun. Boğa yeniden bir çocukta. Döndü *yerine*.'],
  ['obsidyen_bicak', 2, 'Obsidyen bıçak', 'hancer', '#1c1826', 'Cam gibi keskin. Işıkta kenarı *saydam*.', 'Hasan Dağı\'nın ateşi bu taşta *donmuş*.'],
  ['damga', 2, 'Kil damga', 'muhur', '#c07a4a', 'Üstünde bir *sarmal*. Bastığın her yerde dönüyor.', 'Yazıdan binlerce yıl önce bile insan iz *bırakmak* istemiş.'],
  ['tablet', 3, 'Zarflı tablet', 'tablet', '#c9a878', 'Zarfı hiç *açılmamış*. İçinde ne yazdığını bilmiyorsun.', 'Açabilirdin. Bin yıldır açmıyorsun. Merak da bir *hazine*.', 'Bir öğrenciye veriyorsun. "Aç ya da açma," diyorsun. "Sana *kalmış*."'],
  ['silindir', 3, 'Silindir mühür', 'muhur', '#3a5a8a', 'Lacivert taş. Yuvarlayınca bir *aslan* yürüyor.', 'Enlil-bani mührünü kaybettiğinde bütün karum *aramıştı*.'],
  ['kalay', 3, 'Bir parça kalay', 'kulce', '#b8c0c8', 'Çok uzaktan, *doğudan* geldi. Eşek sırtında.', 'Bakırla birleşince bir *çağa* adını verdi.'],
  ['cam', 4, 'Mavi cam', 'kristal', '#2a5ac8', 'Batıktan. Deniz bile rengini *soldurmamış*.', 'Fırtınadan önceki son *sakin* günün rengi.'],
  ['diptik', 4, 'Balmumlu tablet', 'kitap', '#8a5a34', 'Balmumu çatlamış, tahtası *sağlam*.', 'Dünyanın en eski *defteri* belki de senin heybende.'],
  ['gunes_kurs', 4, 'Tunç güneş', 'gunes', '#d9a441', 'Kanatlı bir güneş. Kenarı *aşınmış*.', 'Hattuşa\'nın kapısında her sabah bu *parlardı*.'],
  ['aslan_bas', 5, 'Bronz aslan başı', 'hayvan', '#b08a3a', 'Bir kazanın kulpundan. Ağzı *açık*, sesi yok.', 'Tuşpa\'nın dökümhanesinde kulakların günlerce *çınlamıştı*.'],
  ['elektron', 5, 'Elektron sikke', 'sikke', '#e3c25a', 'Bir aslan, bir *yarık* damga. İlk paralardan.', 'Tartmadan ekmek aldığın ilk gün *şaşkınlıktan* gülmüştün.'],
  ['lir_tel', 5, 'Lir mızrabı', 'igne', '#7a5a3a', 'Fildişinden. Bir ozanın elinde *incelmiş*.', 'Midas\'ın masalını anlatan ses hâlâ *kulağında*.'],
  ['parsomen', 6, 'Boş parşömen', 'kagit', '#ecdcb8', 'Bergama derisi. Üstüne *hiçbir şey* yazmadın.', 'Bu kadar güzel bir yaprağa ne yazılır? Hâlâ *düşünüyorsun*.', 'Genç bir kâtibe veriyorsun. "Boş," diyor. "Hayır," diyorsun. "*Hazır*."'],
  ['yilan_asa', 6, 'Asklepion yılanı', 'hayvan', '#5a8a4a', 'Bronz, kıvrık, *sabırlı*. Bir hastanın adağı.', '"Rüyanda ne gördün?" diye *sorarlardı*. İyileşmenin yarısı o soruydu.'],
  ['neter', 6, 'Neşter', 'hancer', '#a8b0b8', 'Galenos\'un kutusundan. *İnce*, dengeli.', 'Elin titrediğinde sesi gelirdi: "*Nefes* al. Sonra kes."'],
  ['mozaik_tas', 7, 'Altın mozaik taşı', 'kristal', '#e8c24a', 'İki cam arasında bir *yaprak* altın.', 'Kubbede bir boşluk var mı, *merak* ediyorsun.'],
  ['ipek', 7, 'Mor ipek', 'kumas', '#7a2a6a', 'Saraya ait olmayan kimsenin *taşımaması* gereken bir renk.', 'Theodora o gün "Mor güzel bir *kefendir*," demişti.'],
  ['follis', 7, 'Ezik follis', 'sikke', '#9a6a3a', 'Üstünden bir *araba* geçmiş. Mavilerin mi, Yeşillerin mi?', 'Hipodrom\'un uğultusu cebinde *taşınır* gibi.'],
  ['sed', 8, 'Ahi kuşağı', 'kumas', '#2f6a6a', 'Usta olduğun gün beline *bağlandı*.', '"Elin açık, kapın açık, sofran *açık*."', 'Genç bir çırağın beline bağlıyorsun. Boyu birden *uzuyor*.'],
  ['cini', 8, 'Firuze yıldız', 'gunes', '#38b8b8', 'Sekiz köşeli. Bir kenarı *kusurlu*.', 'Ustası kusuru bilerek bırakmıştı. "*Tamam* olan ölür," derdi.'],
  ['usturlap', 8, 'Küçük usturlap', 'pusula', '#c79a3e', 'Pirinç halkalar. Gökyüzünün *anahtarı*.', 'Caca Bey\'in kuyusunda yıldızlar *suya* düşerdi.'],
  ['lale', 9, 'Lale soğanı', 'tohum', '#a8583a', 'Kuru, hafif, *inatçı*.', 'Bir soğana bir ev veren adamı *hatırlıyorsun*. Ev duruyor, adam yok.', 'Bir pencere önüne gömüyorsun. Baharda biri *şaşıracak*.'],
  ['harf', 9, 'Kurşun harf', 'muhur', '#7a7f88', 'Ters bakıyor. *Kâğıtta* düzelecek.', 'Müteferrika bunu avucuna koyup "*Bin* kişiye konuşur," demişti.'],
  ['fincan', 9, 'Kahve fincanı', 'kap', '#3a6a9a', 'Dibinde telve *izi*. Falı hâlâ okunmamış.', 'Kahvehanede herkes susunca meddah *başlardı*.'],
  ['jakar', 10, 'Delikli kart', 'kagit', '#c8a878', 'Delikler bir *çiçek* saklıyor. Yalnızca tezgâh görebilir.', 'Bir delik var, bir delik yok. Bütün *gelecek* bu kartta.'],
  ['mors_anahtar', 10, 'Mors maniplesi', 'telefon', '#b08a3a', 'Yayı gevşemiş. Dokununca *tık*.', '"Bekliyoruz" yazdığın gece bütün kent *bekliyordu*.'],
  ['gumus_foto', 10, 'Gümüş levha', 'kagit', '#9aa4b0', 'Eğince bir *yüz* beliriyor. Senin yüzün.', 'Fotoğrafçı "Kıpırdamayın," demişti. Hiç *zorlanmadın*.'],
  ['alfabe', 11, 'Alfabe kitabı', 'kitap', '#b03a2e', 'Kenarına bir çocuk *at* çizmiş.', 'Altmış yaşında bir adam ilk kez "*torunum*" yazmıştı.', 'Komşunun kızına veriyorsun. Bir saat sonra *ata* bir de binici çizmiş.'],
  ['civata', 11, 'İlk döküm parçası', 'kulce', '#5a5f66', 'Karabük\'ün ilk *demirinden*. Biçimsiz, ağır.', 'Demir akarken kimse *konuşmamıştı*.'],
  ['kanarya', 11, 'Kanarya zili', 'gunes', '#e8c23a', 'Kafesin zili. *İncecik* bir ses.', 'Kuş sustuğunda herkes koşardı. Hiç *susmadı*.'],
  ['somun', 12, 'Devrim somunu', 'pusula', '#8a9098', 'Bir arabanın *artan* parçası. Kimse söylemedi.', 'Yüz metre gitti. Ama önce *yapıldı*.'],
  ['plak45', 12, 'Kırk beşlik', 'plak', '#1c1a20', 'Bir yüzü *çizik*. Öbür yüzü daha güzel zaten.', 'Bütün mahalle tek bir pencereden *dinlerdi*.'],
  ['kopru_bilet', 12, 'İlk gün bileti', 'kagit', '#d8b048', 'Köprünün ilk günü. Kenarı *terden* yumuşamış.', 'İki kıtanın ortasında durup ikisine de *selam* vermiştin.'],
  ['disket', 13, 'Mavi disket', 'kart', '#2f5ac8', 'Etiketinde "ÖNEMLİ!!!" yazıyor. *Ne* olduğunu kimse bilmiyor.', 'Bir virgül bütün geceyi *mahvetmişti*. Selim yine de gülmüştü.'],
  ['tuslu', 13, 'Tuşlu telefon', 'telefon', '#3a4a5a', 'Şarjı *hâlâ* var. İnanılmaz.', 'İlk aramanı kime yapacağını *bilememiştin*. Kendi numaranı çevirmiştin.'],
  ['anahtarlik', 13, 'Çadır düğmesi', 'pusula', '#c8d0d8', 'Beyaz, plastik, *sıradan*.', 'O çadırda her sabah bir kişi daha *gülmeye* başlamıştı.'],
];
export const ESYALAR = L.map(([id, era, ad, simge, renk, not, hatira, ver]) => ({ id, era, ad, simge, renk, not, hatira, ver }));
export const esyaBul = (id) => ESYALAR.find((x) => x.id === id);
export const cagEsyalari = (era) => ESYALAR.filter((x) => x.era === era);
// Eskidikçe değerlenir: her geçen çağ +1
export const esyaDeger = (x, era) => 1 + Math.max(1, era - x.era);
const o = 'stroke="#1a1410" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const S = {
  igne: (c) => `<path d="M18 82 L78 18 q8 -4 6 6 L22 86Z" fill="${c}" ${o}/><path d="M72 28 l6 -5" ${o}/>`,
  tuy: (c) => `<path d="M20 84 Q30 34 80 14 Q82 56 40 72Z" fill="${c}" ${o}/><path d="M20 84 L70 28 M44 56 l18 2 M54 44 l16 0" fill="none" stroke="#d8c8b8" stroke-width="2.5"/>`,
  kap: (c) => `<path d="M18 36 Q18 80 50 82 Q82 80 82 36Z" fill="${c}" ${o}/><ellipse cx="50" cy="36" rx="32" ry="10" fill="#2a1e1a" ${o}/>`,
  hayvan: (c) => `<path d="M16 60 Q14 38 40 38 L62 36 L60 20 L70 30 L84 26 L80 40 Q84 52 72 54 L70 78 H60 L58 62 H36 L34 78 H24 L22 62Z" fill="${c}" ${o}/><circle cx="72" cy="40" r="2.6" fill="#1a1410"/>`,
  hancer: (c) => `<path d="M50 8 Q62 34 56 60 H44 Q38 34 50 8Z" fill="${c}" ${o}/><path d="M34 60 H66 V67 H34Z M45 67 H55 V90 H45Z" fill="#7a5030" ${o}/>`,
  muhur: (c) => `<rect x="30" y="16" width="40" height="66" rx="8" fill="${c}" ${o}/><path d="M50 48 m0 -4 q8 0 8 8 q0 12 -12 12 q-14 -2 -12 -18 q4 -16 20 -14" fill="none" stroke="#1a1410" stroke-width="4"/>`,
  tablet: (c) => `<rect x="18" y="24" width="64" height="52" rx="12" fill="${c}" ${o}/><path d="M30 38 l8 4 M46 38 l8 4 M62 38 l8 4 M30 50 l8 4 M46 50 l8 4 M30 62 l8 4 M62 56 l8 4" stroke="#6a4a2a" stroke-width="4" stroke-linecap="round"/>`,
  kulce: (c) => `<path d="M14 64 L30 34 H72 L88 64 L74 78 H26Z" fill="${c}" ${o}/><path d="M30 34 L38 52 H64 L72 34 M38 52 L26 78 M64 52 L74 78" fill="none" ${o} opacity=".6"/>`,
  kristal: (c) => `<path d="M50 12 L80 38 L68 84 H32 L20 38Z" fill="${c}" ${o}/><path d="M50 12 L44 42 L20 38 M44 42 L68 84 M44 42 L80 38" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.5"/>`,
  kitap: (c) => `<path d="M20 18 H72 Q82 18 82 28 V84 H30 Q20 84 20 74Z" fill="${c}" ${o}/><path d="M20 74 Q20 66 30 66 H82" fill="none" ${o}/><path d="M36 34 H66 M36 46 H58" stroke="#f0d890" stroke-width="4" stroke-linecap="round"/>`,
  gunes: (c) => `<path d="M50 8 L59 30 L80 20 L70 41 L92 50 L70 59 L80 80 L59 70 L50 92 L41 70 L20 80 L30 59 L8 50 L30 41 L20 20 L41 30Z" fill="${c}" ${o}/><circle cx="50" cy="50" r="13" fill="#fff6d8" fill-opacity=".5" ${o}/>`,
  sikke: (c) => `<circle cx="50" cy="50" r="36" fill="${c}" ${o}/><circle cx="50" cy="50" r="27" fill="none" stroke="#1a1410" stroke-opacity=".5" stroke-width="2.5"/><path d="M36 58 Q36 38 54 38 L64 44 L58 50 Q62 60 50 64Z" fill="#1a1410" fill-opacity=".45"/>`,
  kagit: (c) => `<path d="M22 14 H66 L80 28 V86 H22Z" fill="${c}" ${o}/><path d="M66 14 V28 H80" fill="none" ${o}/><path d="M32 42 h36 M32 54 h36 M32 66 h22" stroke="#1a1410" stroke-opacity=".35" stroke-width="3.5" stroke-dasharray="7 5"/>`,
  kumas: (c) => `<path d="M14 30 Q34 18 52 30 T88 28 L84 70 Q66 82 50 70 T16 74Z" fill="${c}" ${o}/><path d="M18 44 Q36 34 52 44 T86 42 M17 58 Q34 48 51 58 T85 56" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>`,
  pusula: (c) => `<circle cx="50" cy="54" r="32" fill="${c}" ${o}/><circle cx="50" cy="54" r="15" fill="#2a1e1a" ${o}/><path d="M50 22 V12 M44 12 H56" ${o}/><path d="M50 42 L54 54 L50 66 L46 54Z" fill="#f0e0b0"/>`,
  tohum: (c) => `<path d="M50 24 Q82 46 70 74 Q50 92 30 74 Q18 46 50 24Z" fill="${c}" ${o}/><path d="M50 26 Q44 12 56 6 M50 30 Q42 56 48 82 M50 30 Q62 54 56 82" fill="none" stroke="#1a1410" stroke-width="3" stroke-opacity=".6"/>`,
  plak: (c) => `<circle cx="50" cy="50" r="38" fill="${c}" ${o}/><circle cx="50" cy="50" r="28" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/><circle cx="50" cy="50" r="14" fill="#d8503a"/><circle cx="50" cy="50" r="3.5" fill="#f6ecd2"/>`,
  telefon: (c) => `<rect x="30" y="10" width="40" height="80" rx="9" fill="${c}" ${o}/><rect x="37" y="20" width="26" height="22" rx="2" fill="#a8d8a0"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<circle cx="${41 + (i % 3) * 9}" cy="${54 + Math.floor(i / 3) * 10}" r="3" fill="#f0ece0"/>`).join('')}`,
  kart: (c) => `<path d="M16 16 H78 L84 22 V84 H16Z" fill="${c}" ${o}/><rect x="32" y="16" width="34" height="22" fill="#c8d0d8" ${o}/><rect x="26" y="50" width="48" height="34" fill="#f6ecd2" ${o}/><path d="M33 60 h34 M33 70 h24" stroke="#1a1410" stroke-width="3"/>`,
  tas: (c) => `<path d="M46 10 L84 40 L74 84 L40 90 L46 10Z" fill="${c}" ${o}/><path d="M46 10 L60 46 L40 90 M60 46 L84 40 M60 46 L74 84" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2.5"/>`,
};
export const esyaSVG = (x) => `<svg viewBox="0 0 100 100" aria-hidden="true">${S[x.simge](x.renk)}</svg>`;
export const tasSVG = (tam) => `<svg viewBox="0 0 100 100" aria-hidden="true">${tam ? `<path d="M50 8 L86 38 L76 82 L48 92 L16 78 L12 40Z" fill="#4a4456" ${o}/><path d="M50 8 L46 50 L48 92" stroke="#ffd98a" stroke-width="3.5" fill="none"/>` : S.tas('#4a4456')}</svg>`;

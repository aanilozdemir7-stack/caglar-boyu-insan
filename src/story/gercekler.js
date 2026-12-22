// Günlükteki tarih notları: yalnızca yerleşik, genel kabul gören bilgiler.
export const GERCEKLER = {
  1: ['Göbeklitepe\'nin dikilitaşları yaklaşık 11.600 yıl önce dikilmeye başlandı. Stonehenge\'den altı bin yıldan fazla eski.', 'Yakındaki taş ocağında, kayadan tam ayrılmamış yaklaşık 7 metrelik bir sütun hâlâ yatıyor.', 'Genetik çalışmalar, siyez buğdayının ilk kez Karacadağ çevresinde evcilleştirildiğine işaret ediyor.'],
  2: ['Çatalhöyük\'te sokak yoktu. Evlere damdaki bir açıklıktan, merdivenle inilirdi.', 'Ölüler çoğu zaman evlerin tabanının altına, uyku sekilerinin altına gömülürdü.', 'Kazılarda cilalı obsidyenden aynalar bulundu. Bilinen en eski aynalar arasındalar.'],
  3: ['Kültepe\'de yirmi binden fazla kil tablet bulundu. Anadolu\'nun bilinen en eski yazılı belgeleri.', 'Tabletlerin birçoğu kilden zarfların içindeydi. Zarfın üstüne mühür basılırdı.', 'Asurlu kadınlar dokudukları kumaşların fiyatını ve kalitesini mektuplarla kocalarıyla tartışırdı.'],
  4: ['Uluburun batığını 1982\'de Mehmet Çakır adlı bir sünger dalgıcı fark etti. Yükünde yaklaşık 10 ton bakır, 1 ton kalay vardı.', 'Kadeş Antlaşması\'nın Hattuşa\'da bulunan metninin büyütülmüş bir kopyası New York\'ta, Birleşmiş Milletler binasında asılı.', 'Kraliçe Puduhepa, Mısır sarayıyla kendi adına mektuplaşıyordu.'],
  5: ['Van\'daki Menua Kanalı yaklaşık 2.800 yıl önce yapıldı. Bugün Şamran Kanalı adıyla bilinir ve bazı bölümleri hâlâ su taşır.', 'İlk sikkeler Lidya\'da, altın ile gümüşün doğal karışımı olan elektrondan basıldı.', 'Güneş tutulması yüzünden durduğu anlatılan savaşın tarihi, gökbilim hesabıyla MÖ 28 Mayıs 585 olarak kabul edilir.'],
  6: ['"Parşömen" sözcüğü Bergama\'nın eski adı Pergamon\'dan gelir.', 'Coğrafyacı Strabon Amasyalıydı ve kitabında doğduğu kenti anlattı.', 'Hekim Galenos kariyerinin başında Bergama\'da gladyatörlerin yaralarını iyileştirdi.'],
  7: ['532\'deki Nika Ayaklanması\'nda, dönemin tarihçisi Prokopios\'a göre yaklaşık otuz bin kişi öldü.', 'Bugünkü Ayasofya altı yıldan kısa sürede yapıldı ve 537\'de açıldı.', 'Ayasofya\'nın ilk kubbesi açılıştan yaklaşık yirmi yıl sonra, 558\'de çöktü. Yenisi daha yüksek yapıldı.'],
  8: ['Kayseri\'deki Gevher Nesibe Şifahanesi ve tıp medresesi 1206\'da tamamlandı.', '"Pabucu dama atılmak" deyimi, halk anlatısında kötü iş yapan esnafın pabucunun dama atılmasına bağlanır.', 'Kırşehir\'deki Caca Bey Medresesi 1272\'de yapıldı ve gökbilimle ilişkilendirilir.'],
  9: ['İbrahim Müteferrika\'nın bastığı ilk kitap, 1729\'da çıkan Vankulu Lügati\'dir.', 'Lady Mary Montagu, İstanbul\'da gördüğü çiçek aşısını 1717\'de mektuplarında anlattı ve İngiltere\'ye tanıttı.', 'İstanbul\'da Yahudi, Ermeni ve Rum matbaaları Müteferrika\'dan çok önce çalışıyordu.'],
  10: ['Jakar tezgâhının delikli kartları, ilk bilgisayarların veri girişine de ilham verdi.', 'Osmanlı\'ya telgraf 1855\'te, Kırım Savaşı sırasında geldi.', 'Boğaz\'da düzenli vapur işleten Şirket-i Hayriye 1851\'de kuruldu.'],
  11: ['Yeni Türk harfleri 1 Kasım 1928\'de kabul edildi. Millet Mektepleri\'nde yetişkinlere okuma yazma öğretildi.', 'Türkiye\'de kadınlar milletvekili seçme ve seçilme hakkını 5 Aralık 1934\'te kazandı.', 'Karabük Demir Çelik Fabrikaları\'nın temeli 3 Nisan 1937\'de atıldı.'],
  12: ['Devrim otomobilleri 1961\'de yaklaşık dört buçuk ayda yapıldı. Bir tanesi bugün Eskişehir\'de sergileniyor.', 'TRT\'nin ilk televizyon yayını 31 Ocak 1968\'de Ankara\'dan yapıldı.', 'Boğaziçi Köprüsü 30 Ekim 1973\'te, Cumhuriyet\'in ellinci yılının hemen ertesinde açıldı.'],
  13: ['Türkiye internete 12 Nisan 1993\'te ODTÜ\'den bağlandı.', 'Ülkedeki ilk GSM görüşmesi 23 Şubat 1994\'te yapıldı.', 'Klaus Schmidt\'in 1994\'te Göbeklitepe\'yi yeniden incelemesi, taşların gerçek yaşının anlaşılmasını sağladı.'],
  14: ['Bu çağ kurmacadır. Ama Göbeklitepe 2018\'den beri gerçekten UNESCO Dünya Mirası Listesi\'nde.', 'Göbeklitepe\'nin yalnızca küçük bir bölümü kazıldı. Toprağın altında ne olduğunu kimse tam bilmiyor.', 'Uluburun batığından çıkanlar Bodrum Sualtı Arkeoloji Müzesi\'nde sergileniyor.'],
};
const has = (f) => (st) => st.flags.includes(f), cag = (n) => (st) => st.era > n || (st.era === n && st.finished);
// [ad, açıklama, koşul]
export const NISANLAR = [
  ['İlk ateş', 'Taş Devri\'ni tamamla', cag(1)], ['Kile yazan', 'Çivi yazısını öğren', (st) => st.era >= 3 && st.flags.includes('yazi')],
  ['Tunç yürek', 'Hititler çağını tamamla', cag(4)], ['Güneş karardı', 'Demir Çağı\'nı tamamla', cag(5)],
  ['Kubbenin altında', 'Ayasofya\'nın kemerini kurtar', has('kurtardi_kubbe')], ['Usta', 'Ahilikte bir ustalık seç', (st) => ['usta_debbag', 'usta_hekim', 'usta_kervan'].some((f) => st.flags.includes(f))],
  ['Kurşun harfler', 'Matbaada çalış', has('matbaa')], ['Nokta, çizgi', 'İlk Türkçe telgrafı çöz', has('ilk_turkce')],
  ['Tamamlanan', 'On dört çağı bitir', cag(14)], ['Eli yatkın', 'Beş beceri anını başar', (st) => st.ustalik >= 5],
  ['Her işin eri', 'On beş beceri anını başar', (st) => st.ustalik >= 15], ['Dolu heybe', 'Heybende altı eşya taşı', (st) => (st.heybe || []).length >= 6 || st.doluHeybe],
  ['Eli açık', 'Üç eşya armağan et', (st) => (st.armagan || 0) >= 3], ['Söz tutan', 'Yarım Taş bağını yirmiye çıkar', (st) => (st.soy?.bag || 0) >= 20],
  ['Aklın yolu', 'Akılda otuz ize ulaş', (st) => st.akil >= 30], ['Bedenin yolu', 'Bedende otuz ize ulaş', (st) => st.beden >= 30],
  ['Gece kuşu', 'Yirmi gece olayı yaşa', (st) => (st.nightsDone || []).length >= 20], ['Yüzyılların dostu', 'Sırrını üç kişiye söyle', (st) => ['strabon_sir', 'evran_sir', 'nermin_sir', 'aylin_sir', 'zeynep_sir', 'kaan_sir'].filter((f) => st.flags.includes(f)).length >= 3],
];

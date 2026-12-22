# Çağlar Boyu İnsan

Taş Devri'nden yakın geleceğe, bugünkü Türkiye topraklarında geçen interaktif hikâye oyunu.

## Telefona kurmak (Android)

Son sürümün APK dosyası her güncellemede otomatik hazırlanır:

**https://github.com/aanilozdemir7-stack/caglar-boyu-insan/releases/download/son-surum/caglar-boyu-insan.apk**

Linki telefonda aç, dosyayı indir ve kur. İlk kurulumda telefon "bilinmeyen kaynaklardan yükleme" izni ister.

## Proje yapısı

- `src/story/` — senaryolar (her çağ bir dosya; 14 çağın hepsi hazır; 14. çağ kurmaca bir yakın gelecek)
- `src/art/` — kodla çizilen sahneler (`scenes.js`: çağ 1-3, `scenes2.js`: çağ 4-14) ve avatar; `scenes3.js`: yeniden çizilen 1. çağ, ek eşyalar ve açılış panoraması; `shading.js`: ortak ışık/hacim; `people.js`: dönemine uygun kişiler ve başlıklar
- `src/story/yankilar.js` — çağ geçişlerinde rüyada geri dönen kararlar (yalnızca tek çağa ait izler kullanılır)
- `src/fx.js` — kıvılcım, kar, yaprak gibi atmosfer; `src/audio/sfx.js` — kısa sesler ve sahne ortam sesi
- `src/main.js` — oyun akışı (sahne, seçim, checkpoint)
- `src/state.js` — cihaza kayıt
- `android/` — Android uygulama kabı (Capacitor)
- `.github/workflows/android.yml` — APK'yı otomatik üreten iş akışı

## Oyun sistemleri
- **Yarım Taş** (`src/story/yarimtas.js`): 14 çağı bağlayan gizem. Her çağın ikinci akşamından sonra (kaçırılırsa çağ biterken) taşıyıcı gelir; `bag` puanı finali belirler.
- **Heybe** (`src/story/heybe.js`): her çağın sonunda bir eşya seçilir, akşamları açılır; satılır, armağan edilir ya da saklanır.
- **Beceri anları** (`src/beceri.js`, hangi seçime bağlı oldukları `src/story/beceriler.js`): kaybetmek hikâyeyi durdurmaz, geçilebilir.
- **Ek olaylar** (`src/story/olaylar2.js`) ve **Günlük** (`src/gunluk.js`): tarih notları `src/story/gercekler.js` içindedir; yalnızca yerleşik bilgiler yazılır.
- **Test:** `npm test` oyunu 400 kez baştan sona oynar. APK, bu test geçmeden üretilmez.

- **Yan hikâyeler** (`src/story/yanhikaye.js`): her çağda dallanan, birkaç sahnelik bağımsız bir hikâye. Sonuçları günlükte ve sonraki çağların rüyalarında görünür.
- **Sonsuz Yol** (`src/sonsuz.js`, `src/story/karsilasmalar.js`, `src/art/scenes5.js`): enerji bitene kadar süren ayrı kip. Kaydı asıl yolculuktan ayrıdır. "Bugünün yolu" tarihten üretilir.
- **Beceri zorluğu**: Günlük > Ayarlar altında Kolay, Normal, Zor.

## Oyunun sonu
14. çağ bitince "Yolculuk tamamlandı" ekranı açılır: her çağdaki akıl/beden izi gösterilir.
"Ya diğerini seçseydin?" ile herhangi bir çağın başına dönülüp farklı kararlar denenebilir;
bu denemeler kaydedilmez, asıl yolculuk değişmez. Sonunda iki yol yan yana karşılaştırılır.

## Ekran uyumu
Uygulama tam ekran çalışır (çentik/kamera deliği alanı dahil). `MainActivity.java`, Android'in
bildirdiği çentik ve sistem çubuğu boşluklarını `--safe-area-inset-*` CSS değişkenleri olarak
sayfaya verir; iOS'ta aynı değerler `env(safe-area-inset-*)` ile gelir. Bütün yazı ve düğmeler
bu güvenli alanın içinde kalır.

## Müzik
Ses dosyası yok: `src/audio/music.js` her çağın müziğini Web Audio ile anında üretir, her açılışta
ezgi biraz farklı olur. Çağların dizi, tempo, çalgı ve ritim ayarları `src/audio/profiles.js` içinde
(ör. Bizans'ta ison üstünde ilahi, Selçuklu'da Uşşak'ta ney ve bendir, Lale Devri'nde Rast'ta ud ve
kanun, 1930'larda tango, 1970'lerde Anadolu pop). Yangın, deprem, salgın gibi sahnelerde ritim susar,
ezgi seyrekleşir. Sağ üstteki ♪ düğmesi müziği açıp kapatır; tercih kaydedilir. Uygulama arka plana
geçince müzik durur.

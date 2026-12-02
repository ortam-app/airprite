# AIRPIRE — iOS yayın hazırlığı (1.0.0 / build 1)

Durum: iOS test adayı kaynak kodu. İmzalı IPA, TestFlight ve App Review henüz tamamlanmadı.

## Build
Node 24 LTS ile repo kökünde:
```sh
npm ci
npm test
npx expo install --check
npx expo-doctor
npx expo export --platform ios
npx eas-cli login
npx eas-cli build:configure
npx eas-cli build --platform ios --profile production
npx eas-cli submit --platform ios --latest
```
İlk EAS bağlantısı ve Apple imzalama bilgilerini hesap sahibi doğrular. Bundle ID önerisi com.airpire.aviation; müsaitliği ve hesap sahipliği henüz doğrulanmadı. Expo SDK 57 kullanılır. EAS, SDK ile uyumlu derleme imajını otomatik seçer. CI yalnızca kaynak/bundle kontrolleridir, imzalı derleme değildir.

## App Store taslak metinleri (TR)
- Ad: AIRPIRE: Aviation Empire (müsaitliği kontrol edilmeli)
- Alt başlık: Havalimanı ve holding yönet
- Kategori: Games / Simulation ve Strategy
- Açıklama: Kendi havalimanını kur, havayollarıyla anlaş ve küresel bir havacılık şirketi büyüt. Pistleri, terminalleri ve hizmetleri yönet; kurgusal borsa, fon ve dijital varlık piyasalarında stratejik kararlar al. Yeni ülkelerde lisanslar edin, iştirakler satın al ve rakip holdinglerle karşılaştır. Tüm para, şirket ekonomisi ve yatırım işlemleri oyun içi simülasyondur. Gerçek para kazanma, çekme veya yatırım yapma olanağı yoktur.
- Anahtar kelimeler: havalimanı,simülasyon,holding,tycoon,airport,ekonomi,strateji,havacılık
- Gizlilik: https://ortam-app.github.io/airprite/privacy.html
- Destek: https://ortam-app.github.io/airprite/support.html (hesap sahibi düzenli olarak izlemeli; destek iletişim bilgilerini doğrulamalı)

## Review notu (EN)
AIRPIRE is an offline single-player business simulation. All securities, coins and funds are fictional in-game instruments, not real financial services. No real-money exchange, withdrawals, ads, accounts or in-app purchases are enabled in this build. The game is bundled locally; native haptics, save/restore and system sharing are implemented. In-game days advance every 48 foreground minutes (30× real time). No login is required. The app must be tested on real devices before submission.

## Yayından önce kontrol
- [ ] EAS bağımlılık kurulumu, Expo Doctor, native build ve imzalama
- [ ] Gerçek iPhone'da yatay ekran, safe area, VoiceOver, ses/haptik, bütün menüler ve dışa/içe aktarım
- [ ] Çevrimdışı ilk açılış, arka plan/ön plan, çökme sonrası geri yükleme ve uzun süreli performans
- [ ] App Store Connect uygulama kaydı, isim ve bundle ID kontrolü
- [ ] Gerçek cihazdan güncel ekran görüntüleri, yaş derecelendirme anketi, gizlilik beyanı, destek URL doğrulaması
- [ ] Üçüncü taraf SDK gizlilik manifestleri ve required-reason API denetimi
- [ ] TestFlight iç test, geri bildirim ve hataların kapatılması
- [ ] Apple 4.2 kapsamında uygulama niteliği ve kalıcılık değerlendirmesi; WebView tabanlı oyun otomatik kabul garantisi değildir
- [ ] Premium, ayrı yönetici ve online rekabet gelecekte: StoreKit, sunucuda yetki doğrulama ve zaman kotaları; gerçek satın alma eklenmeden yayın metni bunu vaat etmemeli

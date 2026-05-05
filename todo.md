# Sürdürülebilir Yaşam Asistanı - Proje TODO

## Veritabanı Şeması
- [x] Users tablosu (id, openId, name, email, totalPoints, ecoSyncCoins, currentLevel, streakDays, createdAt)
- [x] Tasks tablosu (id, userId, title, description, category, difficulty, points, coinReward, imageUrl, completedAt, status)
- [x] UserPoints tablosu (id, userId, points, reason, createdAt)
- [x] EcoSyncCoins tablosu (id, userId, coins, transactionType, reason, createdAt)
- [x] Posts tablosu (id, userId, title, description, imageUrl, postType, createdAt)
- [x] Likes tablosu (id, postId, userId, createdAt)
- [x] Comments tablosu (id, postId, userId, content, createdAt)
- [x] Follows tablosu (id, followerId, followingId, createdAt)
- [x] Messages tablosu (id, senderId, receiverId, content, isRead, createdAt)
- [x] Badges tablosu (id, userId, badgeType, unlockedAt)
- [x] QRCodeUsage tablosu (id, userId, scooterService, discountLevel, coinSpent, usedAt)
- [x] EternalSeedCup tablosu (id, userId, plantType, currentStage, createdAt, updatedAt)
- [x] TaskVerification tablosu (id, taskId, userId, imageUrl, aiVerificationResult, verifiedAt)

## Anasayfa Ekranı
- [x] Hero bölümü: Animasyonlu puan sayacı (0'dan başlayıp hedef puana kadar)
- [x] Günlük streak ateşi 🔥 gösterimi (gün sayısı ile)
- [x] Seviye ilerleme çubuğu (mevcut seviye → sonraki seviye)
- [x] Motivasyon mesajları (dinamik, seviye/puan bazlı)
- [x] Konfeti efekti (yeni seviye açılınca)
- [x] Hızlı erişim butonları (Görevler, Ödüller, Profil, Feed)
- [x] Günlük görev özeti kartı
- [x] Eco-Sync Coin bakiyesi gösterimi

## Görevler Ekranı
- [x] Kategori sekmesi (♻️ Geri Dönüşüm, ⚡ Enerji, 💧 Su, 🚌 Ulaşım)
- [x] Renkli görev kartları (kategori rengine göre)
- [x] Zorluk seviyesi gösterimi (Kolay, Orta, Zor)
- [x] Puan ve coin ödülü gösterimi
- [x] Görev tamamlama butonu
- [x] Animasyonlu ✓ işareti (tamamlandığında)
- [x] Puan kazanma bildirimi (toast/modal)
- [x] Fotoğraf yükleme seçeneği (AI doğrulama için)
- [x] Tamamlanan görevlerin geçmişi

## AI Doğrulama Sistemi
- [x] Fotoğraf analiz API entegrasyonu
- [x] Geri dönüşüm malzeme tanıması
- [x] Enerji tasarrufu göstergesi tanıması
- [x] Su tasarrufu aktivitesi tanıması
- [x] Ulaşım seçimi doğrulaması
- [x] Doğrulama sonuç bildirimi
- [x] Sahte tamamlama önleme mekanizması
- [x] Doğrulama geçmişi kaydı

## QR Kod İndirim Sistemi
- [x] Coin eşiğine göre seviyelendirme (Bronz 100, Gümüş 250, Altın 500, Platin 1000)
- [x] QR kod oluşturma API
- [x] Büyük, taranabilir QR kod gösterimi
- [x] Geçerlilik geri sayıcısı (24-48 saat)
- [x] İndirim yüzdesi gösterimi
- [x] Scooter hizmet sağlayıcıları (Martı, Voi, Lime)
- [x] QR kod kullanım geçmişi
- [x] Tasarruf edilen miktar gösterimi
- [x] CO2 tasarrufu hesaplaması

## Ödüller Ekranı
- [x] Coin ile talep edilebilir ödüller (Starbucks, fiziksel ürünler, deneyimler)
- [x] Ödül kartları (görsel, açıklama, coin gereksinimi)
- [x] Talep butonu ve onay akışı
- [x] Ödül geçmişi

## Eternal Seed Cup Sistemi
- [x] Üç bitki türü (Çiçek, Ağaç, Bitki)
- [x] Büyüme aşamaları (Filiz Verdi, Büyüyor, Çiçek Açtı, Olgunlaştı)
- [x] İnteraktif kart gösterimi
- [x] Aşama ilerleme animasyonu
- [x] Durum değişikliği bildirimi
- [x] Seed Cup koleksiyonu sayfası

## Sosyal Profil Sayfası
- [x] Kullanıcı avatar ve bilgileri
- [x] Rozet koleksiyonu gösterimi
- [x] Toplam puan ve tamamlanan görevler
- [x] Eco-Sync Coin seviyesi
- [x] Eternal Seed Cup durumu
- [x] Takipçi/Takip edilen sayısı
- [x] Takip et/Takipten çık butonu
- [ ] Profil düzenleme seçeneği

## Takip Sistemi
- [x] Diğer kullanıcıları takip etme
- [x] Takipten çıkma
- [x] Takipçi listesi
- [x] Takip edilen listesi
- [x] Takip bildirimi

## Gönderi ve Paylaşım Akışı (Feed)
- [ ] Görev tamamlama paylaşımı
- [ ] Rozet kazanma paylaşımı
- [ ] Eternal Seed Cup büyüme paylaşımı
- [ ] Fotoğraf/metin paylaşımı
- [ ] Paylaşım silme seçeneği
- [ ] Paylaşım düzenleme seçeneği
- [ ] Zaman damgası gösterimi
- [ ] Takip ettiğim kişilerin paylaşımlarını gösterme

## Beğeni ve Yorum Sistemi
- [ ] 🌱 Eko-beğeni butonu
- [ ] Beğeni sayısı gösterimi
- [ ] Yorum yapma seçeneği
- [ ] Yorum listesi gösterimi
- [ ] Yorum silme seçeneği
- [ ] Yorum bildirimi
- [ ] Beğeni bildirimi

## Doğrudan Mesajlaşma (DM)
- [ ] DM listesi ekranı
- [ ] Bire bir sohbet ekranı
- [ ] Mesaj gönderme
- [ ] Mesaj geçmişi
- [ ] Okundu/Okunmadı göstergesi
- [ ] Yazıyor göstergesi
- [ ] Mesaj bildirimi

## Keşfet Ekranı
- [ ] Benzer ilgi alanlarına sahip kullanıcı önerileri
- [ ] Popüler paylaşımlar
- [ ] Kategoriye göre filtreleme
- [ ] Kullanıcı profili önizlemesi
- [ ] Hızlı takip butonu

## Görev Meydan Okuması (Challenge)
- [ ] Arkadaşı meydan okuma
- [ ] Meydan okuma bildirimi
- [ ] Meydan okuma kabul/reddetme
- [ ] Meydan okuma tamamlama
- [ ] Bonus puan ödülü
- [ ] Meydan okuma geçmişi

## Liderlik Tablosu
- [x] Haftalık puan sıralaması
- [x] Takip ettiğim kişiler arasında sıralama
- [x] Kendi sıram vurgulu gösterimi
- [x] Kullanıcı profili bağlantısı
- [x] Aylık/Yıllık seçeneği

## Rozet Sistemi
- [x] 🛴 Scooter Meraklısı (10 sürüş)
- [x] 🌍 Yeşil Gezgin (50 sürüş)
- [x] ♻️ Geri Dönüşüm Ustası (50 geri dönüşüm görevi)
- [x] ⚡ Enerji Tasarrufu Şampiyonu (30 enerji görevi)
- [x] 💧 Su Koruyucu (30 su görevi)
- [x] 🚌 Toplu Taşıma Savunucusu (30 ulaşım görevi)
- [x] 🏆 Lider (Leaderboard'da ilk 10)
- [x] 🌱 Seed Collector (10 Eternal Seed Cup)
- [x] Rozet kilit açılması animasyonu
- [x] Rozet gösterimi ve açıklama

## Erişilebilirlik Denetçisi Programı
- [ ] Denetçi başvurusu
- [ ] Denetçi statüsü gösterimi
- [ ] Diğer kullanıcıların görevlerini doğrulama
- [ ] Doğrulama/Reddetme seçeneği
- [ ] Denetçi bonus puanı
- [ ] Denetçi sıralaması

## Bildirim Sistemi
- [x] Yeni indirim seviyesine ulaşma bildirimi
- [x] Günlük görev hatırlatması
- [x] Eternal Seed Cup durum değişikliği bildirimi
- [x] Takip bildirimi
- [x] Beğeni bildirimi
- [x] Yorum bildirimi
- [x] DM bildirimi
- [x] Meydan okuma bildirimi
- [x] Bildirim merkezi
- [x] Bildirim ayarları

## Tasarım ve Stil
- [ ] Renk paleti (Yeşil #22c55e, Turuncu #f97316, Mavi #0ea5e9, Kahverengi #a0845c)
- [ ] Animasyonlar (Framer Motion)
- [ ] Responsive tasarım (mobil, tablet, desktop)
- [ ] Dark/Light tema desteği
- [ ] Erişilebilirlik (WCAG uyumlu)
- [ ] Sesli komut desteği (opsiyonel)

## Test ve Optimizasyon
- [ ] Vitest unit testleri
- [ ] E2E testler
- [ ] Performans optimizasyonu
- [ ] SEO optimizasyonu
- [ ] Mobil uyumluluğu testi
- [ ] Erişilebilirlik testi

## Dağıtım
- [ ] Checkpoint oluştur
- [ ] Canlı ortamda test et
- [ ] Kullanıcı geri bildirimi topla
- [ ] Son optimizasyonlar


## Developer Kısmı - Eklenmesi Gerekenler

### Pazarlama (Marketing)
- [ ] Hedef kitle analizi & kime hitap edecek (Öğrenci, Çalışan, Aile, Gençler, Emekliler)
- [ ] Kampanya planlaması "Sağlıyor by harita seni 500 puan" %25 indirim
- [ ] Sosyal medya stratejisi
- [ ] Sorumlu yayını oyunlaştırma
- [ ] Gamifier S.V 19.31 kafasında sıya da katılıyoruz (Slogan) ile Getro Çomlelet

### Teknik Detaylar
- [ ] Teknik detayların altyapıda nesnesi
- [ ] Kullanıcı Seri dönemim yaptım dedesinde nen! Kanıtlı
- [ ] Uygulamaya açılışı ondan tıp başen abış Şeması ve ortada neler değişer
- [ ] Teknik altyapı ⚙️
- [ ] Sorun su hesaplaması
- [ ] EWH elektrik tasarısı ortalama kaç litre su tasarrufu (elektrik-su başlantısı, kumle çarımı lorem)
- [ ] Blokzincir API (Başka bir sistemden veri alma) entegre edilebilir. Uygulamı (mevcut)

### Sosyal Özellikler
- [ ] Takip sistemi (Follow/Unfollow)
- [ ] Sosyal feed (Gönderi, beğeni, yorum)
- [ ] Doğrudan mesajlaşma (DM)
- [ ] Görev meydan okuması (Challenge)
- [ ] Liderlik tablosu (Leaderboard)
- [ ] Rozet sistemi (Badge unlock)
- [ ] Erişilebilirlik denetçisi programı


## Atık Yönetimi Sistemi
- [ ] Atık kategorileri (Organik, Plastik, Kağıt, Metal, Cam, Elektronik, Tehlikeli)
- [ ] Atık giriş ekranı (Kategori seçimi, miktar, fotoğraf)
- [ ] Atık takibi ve istatistikleri
- [ ] Atık geri dönüşüm ipuçları
- [ ] Yerel geri dönüşüm merkezleri haritası
- [ ] Atık yönetimi API'leri
- [ ] Atık yönetimi bildirimleri

## Renk Paleti Güncellemesi (Yeşil-Mavi)
- [ ] Anasayfa renklerini güncelle (yeşil-mavi gradient)
- [ ] Görevler ekranı renklerini güncelle
- [ ] QR kod sayfası renklerini güncelle
- [ ] Ödüller sayfası renklerini güncelle
- [ ] Sosyal feed renklerini güncelle
- [ ] Profil sayfası renklerini güncelle
- [ ] Navigation bar renklerini güncelle
- [ ] Tüm butonları yeşil-mavi tema ile güncelle
- [ ] Tüm kartları yeşil-mavi tema ile güncelle
- [ ] Gradient arka planları yeşil-mavi ile güncelle


## Demo Sayfası - Interaktif Showcase (Sunucuda Canlı Demo)
- [ ] Demo sayfası route'u oluştur (/demo)
- [ ] Demo Dashboard bileşeni yap - tüm özellikleri göster
- [ ] Görevler Demo - interaktif görev tamamlama
- [ ] Rozetler Demo - rozet açılması animasyonu
- [ ] Liderlik Demo - sıralama tablosu
- [ ] Feed Demo - gönderi ve yorumlar
- [ ] Profil Demo - kullanıcı bilgileri ve istatistikler
- [ ] Puan Sistemi Demo - puan kazanma animasyonu
- [ ] Seviye İlerleme Demo - seviye atlama animasyonu
- [ ] Sosyal Özellikler Demo - klan ve arkadaş sistemi
- [ ] Demo verilerini sunucuya bağla
- [ ] Demo sayfasını anasayfadan link'le
- [ ] Demo sayfası responsive tasarım
- [ ] Demo sayfası performans optimizasyonu


## Test Bulguları ve İyileştirmeler (5 Mayıs 2026)

### Acil Sorunlar (Yayınlamadan Önce)
- [x] QR İndirim sayfası route'unu tanımla (/qr)
- [x] Mock data yerine gerçek tRPC queries bağla (Profil, Leaderboard, Feed, Badges)
- [ ] Görev tamamlama fonksiyonalitesi test et
- [ ] Fotoğraf yükleme ve AI doğrulama test et

### Kısa Vadeli İyileştirmeler
- [ ] Bildirim sistemi gerçek zamanlı çalışıp çalışmadığı kontrol et
- [ ] Feed beğeni/yorum fonksiyonalitesi test et (Vitest/E2E testleri ekle)
- [ ] Takip sistemi test et (takip et/takipten çık) - Vitest testleri ekle
- [ ] Ödül talep etme işlemi test et

### Uzun Vadeli İyileştirmeler
- [ ] WCAG erişilebilirlik uyumluluğu kontrol et (keyboard, focus, contrast, semantics)
- [x] Meta tags ekle (title, description, keywords)
- [ ] Sitemap.xml oluştur
- [ ] Lighthouse audit yap
- [ ] Penetrasyon testi yap
- [ ] Performance profiling yap
- [ ] SEO optimizasyonu tamamla (canonical, robots.txt, page-specific metadata)

# Kombi Takip: Ürün Gereksinim Dokümanı (PRD)

**Sürüm:** 2.0 · **Tarih:** Aralık 2026 · **Ekip:** Aytuğ Oğuz, Onur Oğuz
**Canlı prototip:** https://aytugoguz.github.io/kombi-takip/

## 1. Problem

Nisan 2026'dan beri konut doğalgazında il bazlı kademeli tarife uygulanıyor. Aylık tüketim ilin sınırını aşarsa ayın **tamamı** Kademe-2 fiyatından (toptan fiyatı yaklaşık %70 daha yüksek) faturalanıyor. Kullanıcı:

- sınıra ne kadar yaklaştığını ay içinde bilmiyor, faturayı gördüğünde öğreniyor,
- soğuk havanın tüketimini ne kadar artıracağını öngöremiyor,
- kombisini nasıl ayarlaması gerektiğini deneme yanılmayla buluyor.

## 2. Hedef kullanıcı

| Persona | Durum | İhtiyaç |
|---|---|---|
| **Emekli / dar bütçeli hane** (birincil) | Termostatsız düz kombi, faturayı dert ediyor | "Bu ay sınırı aşar mıyım, günde ne kadar yakabilirim?" sorusuna basit cevap |
| **Çalışan aile** | Oda termostatı var | Termostatı kaç dereceye çekerse ne kadar tasarruf edeceğini görmek |
| **Teknolojiye yatkın kullanıcı** | Programlı termostat | Saat programının tüketime etkisini ölçmek |

Ortak nokta: kombiyle ısınan, kademe sınırını aşmak istemeyen konut abonesi. Türkiye'de yaklaşık 21 milyon konut abonesi bu tarifeye tabi.

## 3. Çözüm ve yapay zekânın katkısı

1. **Görüntüden sayaç okuma:** Fotoğraftan endeks okunur (Gemini görüntü modeli; anahtarsız kullanımda cihaz içi Tesseract OCR). Elle yazma hatasını ve zahmeti azaltır.
2. **Faturadan bilgi çıkarma:** PDF/fotoğraftan dönem, m³ ve tutar çıkarılır; birim fiyatlar otomatik güncellenir. Kişisel bilgiler istenmez ve kaydedilmez.
3. **Hava durumuna dayalı tüketim tahmini (çekirdek):** Kullanıcının okumalarından `tüketim = a·gün + b·ΣHDD` modeli öğrenilir (HDD: ısıtma derece-gün, taban 18 °C). 16 günlük hava tahminiyle dönem sonu tüketimi ve fatura öngörülür. Düz ortalamadan farkı: havanın soğuyacağını önceden hesaba katar.
4. **Anormallik tespiti:** Hava koşullarına göre beklenenden belirgin yüksek tüketimde uyarı (açık pencere, kaçak, ayar hatası).
5. **Kişisel tasarruf koçu:** Kombi profili, termostat ayarı ve tüketim durumuna göre Türkçe, uygulanabilir öneriler (LLM).

## 4. Kapsam (MVP, prototipte çalışıyor)

- Kurulum sihirbazı: il (konumdan otomatik veya listeden), fatura okuma günü, kombi profili
- 81 il için BOTAŞ kademe sınırları; kullanıcı düzeltebilir
- Gösterge paneli: dönem tüketimi, kademe halkası, günlük izin verilen m³, ay sonu tahmini, son 30 gün grafiği
- Sayaç okumaları, faturalar, ayar günlüğü: ekle / düzenle / sil
- Termostat programı (isteğe bağlı) ve açıklama kartı
- Yedekleme, geri yükleme, kategori bazlı silme, tamamen sıfırlama
- Web (PWA) ve Android APK; koyu/açık tema

**Kapsam dışı (şimdilik):** dağıtım şirketi sistemlerine bağlantı, akıllı termostat kontrolü, çok kullanıcılı hesap.

## 5. Başarı ölçütleri

| Ölçüt | Hedef |
|---|---|
| Dönem sonu tahmin hatası (MAPE) | 10 okumadan sonra %15'in altında |
| Kamerayla okuma doğruluğu | Gemini ile %95+, cihaz içi OCR ile %80+ (kullanıcı onayıyla düzeltilir) |
| Kademe-2'ye düşen kullanıcı oranı | Uyarı alan kullanıcılarda il ortalamasının altında |
| Haftalık aktif okuma | Kullanıcı başına haftada en az 3 okuma |

## 6. Gizlilik ve güvenlik

- Sunucu ve hesap yok; veriler yalnızca cihazda (localStorage / Android SharedPreferences).
- Hava durumu için yalnızca il koordinatı Open-Meteo'ya gider.
- Yapay zekâ özellikleri isteğe bağlı; kullanıcının kendi API anahtarıyla, yalnızca seçtiği görüntü Google Gemini'ye gönderilir. Faturadan ad, adres, abone no çıkarılmaz.
- Kullanıcı tüm verisini tek tuşla silebilir. APK, depo sırlarında tutulan anahtarla imzalanır.

## 7. Atölyede yapılacaklar

1. Gerçek kullanıcı verisiyle tahmin modelinin doğrulanması ve HDD tabanının il bazında ayarlanması
2. İnternetsiz çalışan, sayaç rakamlarına özel küçük bir görüntü modeli (anahtar gerektirmeyen okuma)
3. Kademe sınırlarının BOTAŞ duyurularından otomatik güncellenmesi
4. 5–10 haneyle kullanılabilirlik testi (özellikle ileri yaş kullanıcılar)

## 8. Riskler

| Risk | Önlem |
|---|---|
| Kullanıcı düzenli okuma yapmaz | Günlük hatırlatma, kameradan tek dokunuşla okuma |
| Az veriyle model zayıf | İlk günlerde ortalama tabanlı tahmin, veri arttıkça hava modeli |
| Kademe sınırları değişir | Kullanıcı düzeltmesi + güncelleme mekanizması |
| API anahtarı zorluğu | Tüm temel özellikler anahtarsız çalışır |

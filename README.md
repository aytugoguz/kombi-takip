<div align="center">

<img src="web/icon.svg" width="96" alt="Kombi Takip simgesi">

# Kombi Takip

**Yapay zekâ destekli doğalgaz tüketim asistanı**

Sayacınızı okuyun, ilinizin kademe sınırını aşıp aşmayacağınızı hava durumuna göre önceden görün, faturanızı ay bitmeden tahmin edin.

[![Web'de aç](https://img.shields.io/badge/Web'de_aç-Kombi_Takip-3b82f6?style=for-the-badge)](https://aytugoguz.github.io/kombi-takip/)
[![APK indir](https://img.shields.io/badge/Android-APK_indir-22c55e?style=for-the-badge&logo=android&logoColor=white)](https://github.com/aytugoguz/kombi-takip/releases/latest/download/KombiTakip.apk)
[![APK](https://github.com/aytugoguz/kombi-takip/actions/workflows/apk.yml/badge.svg)](https://github.com/aytugoguz/kombi-takip/actions/workflows/apk.yml)
[![Lisans: MIT](https://img.shields.io/badge/Lisans-MIT-lightgrey)](LICENSE)

</div>

---

📋 Ürün gereksinim dokümanı: [docs/PRD.md](docs/PRD.md)

## Problem

Türkiye'de Nisan 2026'dan beri konut doğalgazında **il bazlı kademeli tarife** uygulanıyor. Aylık tüketim ilin sınırını 1 m³ bile aşarsa, o ayın **tüm** tüketimi toptan fiyatı yaklaşık %70 daha yüksek olan Kademe-2'den faturalanıyor. Kullanıcıların çoğu ise sınıra yaklaştığını ancak fatura geldiğinde öğreniyor.

## Çözüm

Kombi Takip, kullanıcının düzenli girdiği sayaç okumalarını ilin dış sıcaklık verisiyle birleştirir ve dönem sonunu önceden tahmin eder. Risk varsa **günde en fazla kaç m³** kullanılabileceğini söyler ve kombi tipine özel öneri verir.

| Yapay zekânın katkısı | Nasıl |
|---|---|
| 📷 **Sayaç okuma** | Fotoğraftan endeks okuma: Gemini görüntü modeli veya cihaz içi OCR (Tesseract, internetsiz) |
| 📄 **Fatura okuma** | PDF/fotoğraftan dönem, m³ ve tutar çıkarımı; kimlik ve adres bilgileri alınmaz |
| 🌡️ **Hava durumuna dayalı tahmin** | `tüketim = a·gün + b·ΣHDD` regresyonu (HDD: ısıtma derece-gün), 16 günlük hava tahmini ile dönem sonu projeksiyonu |
| ⚠️ **Anormallik tespiti** | Hava koşullarına göre beklenenden %60+ yüksek tüketimde uyarı (açık pencere, kaçak, ayar değişikliği) |
| 💬 **Kişisel koç** | Kombi profili ve tüketim verisine göre Türkçe tasarruf önerileri (LLM) |

## Özellikler

- **81 il** için BOTAŞ kademe sınırları hazır; konumdan otomatik il bulma
- **3 kullanım profili:** düz kombi (termostatsız), oda termostatlı, programlı termostat
- Sayaç okumaları, faturalar ve ayar günlüğü için **ekleme, düzenleme, silme**
- Fatura girildikçe birim fiyatların otomatik güncellenmesi
- Yedekleme / geri yükleme, tek tuşla tüm verileri sıfırlama
- Koyu ve açık tema, büyük ve okunaklı yazılar
- Günlük sayaç okuma hatırlatması (Android)

## Gizlilik

- Hesap ve sunucu **yoktur**; tüm veriler yalnızca kullanıcının cihazında saklanır.
- Hava durumu için yalnızca ilin koordinatı [Open-Meteo](https://open-meteo.com)'ya gönderilir.
- Yapay zekâ özellikleri isteğe bağlıdır; açıksa yalnızca kullanıcının seçtiği fotoğraf/fatura, kullanıcının kendi API anahtarıyla doğrudan Google Gemini'ye gider.

## Kurulum

**Web:** [aytugoguz.github.io/kombi-takip](https://aytugoguz.github.io/kombi-takip/) adresini açın. Telefonda tarayıcı menüsünden "Ana ekrana ekle" ile uygulama gibi kurulur.

**Android:** [KombiTakip.apk](https://github.com/aytugoguz/kombi-takip/releases/latest/download/KombiTakip.apk) dosyasını indirip açın. APK her sürümde aynı anahtarla imzalanır; güncellemeleri silmeden üstüne kurabilirsiniz.

## Teknik yapı

```
web/                 Tek dosyalık web uygulaması (HTML + CSS + JS, bağımlılıksız) ve PWA dosyaları
app/                 Android kabuğu (WebView, kamera, dosya, bildirim köprüsü)
.github/workflows/   apk.yml: imzalı APK derleme ve yayınlama · pages.yml: web sürümünü yayınlama
```

- Arayüz: saf JavaScript, framework yok; veriler `localStorage` / Android `SharedPreferences`
- Tahmin: en küçük kareler regresyonu, ısıtma derece-gün (taban 18 °C)
- OCR: Tesseract.js (cihaz içi) · Gemini 2.5 Flash (isteğe bağlı)
- CI/CD: GitHub Actions; imza anahtarı depo sırlarında (Secrets) tutulur, kodda yer almaz

## Yol haritası

- [ ] Kademe sınırlarının BOTAŞ duyurularından otomatik güncellenmesi
- [ ] Bina yalıtımı ve metrekareye göre tüketim karşılaştırması
- [ ] Cihaz içinde çalışan sayaç okuma modeli (internetsiz, anahtarsız)

## Ekip

**Aytuğ Oğuz** · **Onur Oğuz**
Yapay Zekâ Akademisi 2026 proje başvurusu.

## Lisans

[MIT](LICENSE)

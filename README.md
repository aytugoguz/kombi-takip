# Kombi Takip

Doğalgaz sayacını, faturaları ve kombi ayarlarını takip eden Android uygulaması. Hava durumu dışında internetsiz çalışır, veriler yalnızca telefonda tutulur.

## İndir ve kur
**[KombiTakip.apk'yı indir](https://github.com/aytugoguz/kombi-takip/releases/latest/download/KombiTakip.apk)**

1. Bağlantıyı telefonda aç, `KombiTakip.apk` iner.
2. Dosyaya dokun. Telefon izin isterse **bilinmeyen kaynaklardan yüklemeye** izin ver.
3. Play Protect sorarsa **Yükle**'ye dokun.

Güncellemeler aynı bağlantıdan iner; **silmeden üstüne kur**, verilerin kalır.

## Neler yapar
- **Sayaç okuma:** Endeksi elle gir ya da kamerayla okut (8 haneli mekanik sayaçlar için).
- **Fatura:** PDF faturayı yükle, tüketim ve tutar otomatik okunur.
- **Kademe takibi:** Aylık limitlere göre ne kadar kaldığını gösterir.
- **Hava ve tüketim:** Ayarlar'dan şehrini gir, günlük sıcaklıkla tüketimi karşılaştırır.
- **Hatırlatma:** Her akşam sayaç okuma bildirimi.
- **Yedek:** Verileri dosyaya aktar / geri yükle.

## İlk kurulumda
- **Ayarlar → Şehir:** Hava durumu için şehrini yaz ve kaydet.
- **Kademe limitleri:** Varsayılanlar Kırklareli içindir; farklı bir ildeysen kendi limitlerini gir.

## Geliştirici notu
`app/src/main/assets/www/index.html` arayüz, `app/src/main/java/...` Android tarafı. Her değişiklikte GitHub Actions APK'yı derleyip Releases'e koyar.

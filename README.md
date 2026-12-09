# Kombi Takip

Doğalgaz sayacı ve kombi tüketimini takip eden Android uygulaması.

## APK nasıl alınır?
1. Üstteki **Actions** sekmesine gir.
2. En üstteki yeşil tikli çalışmaya tıkla.
3. Sayfanın altındaki **Artifacts** bölümünden **KombiTakip-apk** dosyasını indir.
4. İnen zip'i aç, içindeki `.apk` dosyasını telefona yükle.

Her dosya değişikliğinde APK otomatik olarak yeniden derlenir.

## Klasörler
- `app/src/main/assets/www/index.html` → uygulamanın arayüzü
- `app/src/main/java/...` → Android tarafı (bildirim, kaydetme)
- `.github/workflows/apk.yml` → otomatik APK derleme ayarı

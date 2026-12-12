# GTA VI — Leonida İnteraktif Harita & Koleksiyon Takipçisi

GTA VI’nın resmi **11K (`11.738 × 16.384 px`)** Leonida haritası üzerinde oyun içi bulduğun tüm öğeleri farklı simgelerle işaretleyebileceğin, **varsayılan spoilersız mod** destekli, tamamen çevrimdışı çalışan **standalone Windows masaüstü (`.exe`)** uygulaması.

## Özellikler

* **11K Deep-Zoom Karo Motoru (Tiled Map):** 5 ayrı yakınlaştırma katmanında 992 adet `512×512` WebP karo ile en küçük cadde, bina ve kavşaklara kadar sıfır bulanıklıkla akıcı 60fps yakınlaştırma.
* **15 Farklı Kategori & Özgün SVG Simgeler:**
  * **Ekipman, Araç & Değerli Eşyalar:** Konteyner, Özel Araç, Lüks Saat, Özel Silah, Gizli Paket & Kasa
  * **Koleksiyon Öğeleri:** Koleksiyon Heykeli, Koleksiyon Kartı, Sokak Sanatı, Hazine / Dalış, Nadir Obje, Kitap / Dergi
  * **Keşif, Aktivite & Sırlar:** Keşif / Anıt, Dublör Atlayışı, Gizem / Sır
  * **Özel İşaretçi (Custom):** 10 farklı sembol, 9 neon renk ve özel etiket seçimi
* **🛡️ Spoiler Koruması (Varsayılan: Spoiler KAPALI):**
  * Oyun içi özel terimleri ve koleksiyon isimlerini gizleme
  * İlçe/bölge isimlerini gizleyip yalnızca `A1–M9` harita karesi gösterme
  * `⚠️ Spoiler İçerir` etiketli pinleri bulanıklaştırma veya gizleme
  * İsteğe bağlı **🌫️ Harita Sis Perdesi (Fog of War)** ile keşfedilen bölgeleri açma
* **Tam Takip & Yedekleme:** Bulundu / Sonra Bakılacak durumu, gereksinim etiketleri, notlar, haritada konum taşıma, yerel kalıcı kayıt ve **JSON Dışa / İçe Aktarma**.

## Kurulum & Geliştirme

```bash
npm install
```

* **Masaüstü (Electron) geliştirme:** `npm run electron:start`
* **Standalone Windows `.exe` oluşturma:** `npm run build:exe` (çıktı: `release/GTA6-Leonida-Map.exe`)
* **Web geliştirme sunucusu:** `npm run dev`

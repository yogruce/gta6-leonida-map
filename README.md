# GTA VI — Leonida İnteraktif Harita & Koleksiyon Takipçisi

GTA VI’nın resmi **11K (`11.738 × 16.384 px`)** Leonida haritası üzerinde oyun içi bulduğun tüm öğeleri farklı simgelerle işaretleyebileceğin, **varsayılan spoilersız mod** destekli, tamamen çevrimdışı çalışan **standalone Windows masaüstü** uygulaması.

## ⚡ Tek Tıkla Kurulum (Windows)

Aşağıdaki butona tıkla, indirilen dosyayı çalıştır — kurulum sihirbazı olmadan otomatik kurulur, masaüstüne ve Başlat Menüsüne kısayol ekler ve doğrudan açılır:

[![Tek Tıkla Kurulum İndir](https://img.shields.io/badge/%E2%AC%87%EF%B8%8F_TEK_TIKLA_KURULUM_(Windows)-GTA6--Leonida--Map--Setup.exe-ff3e9d?style=for-the-badge)](https://github.com/yogruce/gta6-leonida-map/releases/latest/download/GTA6-Leonida-Map-Setup.exe)

[![Portable Sürüm İndir](https://img.shields.io/badge/%F0%9F%93%A6_KURULUMSUZ_PORTABLE-GTA6--Leonida--Map.exe-06b6d4?style=for-the-badge)](https://github.com/yogruce/gta6-leonida-map/releases/latest/download/GTA6-Leonida-Map.exe)

> **Not:** Uygulama imzasız açık kaynak bir proje olduğu için ilk açılışta Windows SmartScreen uyarısı çıkarsa **"Ek bilgi" → "Yine de çalıştır"** diyerek devam edebilirsin.

### PowerShell ile Tek Satırda Kurulum (Alternatif)

```powershell
$p="$env:TEMP\GTA6-Leonida-Map-Setup.exe"; Invoke-WebRequest "https://github.com/yogruce/gta6-leonida-map/releases/latest/download/GTA6-Leonida-Map-Setup.exe" -OutFile $p; Start-Process $p
```

---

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

## Kaynak Koddan Derleme

```bash
npm install
```

* **Masaüstü (Electron) geliştirme:** `npm run electron:start`
* **Tek Tıkla Kurulum (`Setup.exe`):** `npm run build:setup`
* **Portable (`.exe`):** `npm run build:exe`
* **Her İkisi Birden:** `npm run build:all`

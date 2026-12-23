# Selepas pelancaran: Google Search Console dan Bing

Ini perlu dibuat oleh pemilik akaun. Jangan ubah rekod DNS pengesahan Search Console yang sedia ada.

## Google Search Console (https://search.google.com/search-console)

1. Pilih property `speedycarwash.com.my`.
2. **Sitemaps**: hantar `https://speedycarwash.com.my/sitemap.xml`. Status sepatutnya "Success".
3. **URL inspection** > **Request indexing** (beberapa sehari, ada had). Mula dengan:
   - `https://speedycarwash.com.my/`
   - `https://speedycarwash.com.my/ms/`
   - `https://speedycarwash.com.my/services/`
   - `https://speedycarwash.com.my/ms/harga/`
   - `https://speedycarwash.com.my/outlets/`
   - `https://speedycarwash.com.my/about-us/`
4. **Pages** (selepas 1 hingga 2 minggu): semak sebab halaman tidak diindeks.
5. **Core Web Vitals** dan **HTTPS**: semak sebulan sekali.

## Bing Webmaster Tools (https://www.bing.com/webmasters)

Bing juga menyokong sesetengah carian AI.

1. Log masuk, pilih **Import from Google Search Console**.
2. Pastikan sitemap di atas tersenarai.

## Uji data berstruktur

- https://search.google.com/test/rich-results
- https://validator.schema.org

Uji laman utama, satu halaman cawangan, satu halaman servis, FAQ dan halaman App.

## Rutin

**Setiap minggu**
- Balas ulasan Google (lihat `reviews-plan.md`).
- Siarkan satu gambar atau kemas kini di Google Business Profile.

**Setiap bulan**
- Search Console: lihat carian yang membawa orang ke laman, dan halaman yang ada ralat.
- Pastikan harga, waktu buka dan nombor telefon sama di laman, Google dan Facebook.
- Kemas kini rating di laman (`lib/google-reviews.ts`).
- Tanya staf 2 soalan pelanggan yang baru, untuk FAQ atau blog.
- Tanya beberapa AI "best car wash in Kota Kinabalu" dan "Speedy Car Wash" dan catat jawapannya.

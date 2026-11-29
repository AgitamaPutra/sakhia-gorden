# Sakhia Gorden Bali

Website berbasis React dan Vite. Galeri berisi 12 foto dari [website Sakhia](https://beresweb.my.id/demoweb/sakhia/), ditambah 16 foto dan 7 video yang dikirim klien pada 29 November 2026. Foto dan poster video disimpan di `src/photos` dalam format WebP; video MP4 H.264/AAC berada di `public/videos`. Pemetaan nama file asli kiriman klien ada di `src/photos/client-sources.json`.

## Menjalankan proyek

Butuh Node.js 20.19+ atau 22.12+.

```sh
npm ci
npm run dev
```

Untuk membuat build statis di `dist` dan memeriksanya secara lokal:

```sh
npm run build
npm run preview
```

## Alur demo

- Panduan gorden menampilkan rekomendasi dan foto berdasarkan kebutuhan ruangan.
- Galeri foto dan video dapat difilter berdasarkan jenis media atau kategori ruangan, disimpan sebagai inspirasi, dan diteruskan ke konsultasi WhatsApp.
- Video hanya dimuat saat dibuka, menggunakan pemutar dengan kontrol, poster, dan dukungan pemutaran inline di ponsel. Video tidak diputar otomatis. Navigasi tombol panah tetap tersedia; saat pemutar video aktif, tombol panah digunakan untuk kontrol video.
- Permintaan estimasi bisa memuat hingga enam jendela. Pilihan dari panduan gorden diteruskan ke formulir. Pengunjung meninjau ringkasan sebelum membuka WhatsApp Sakhia.
- Harga, ketersediaan bahan, dan jadwal dikonfirmasi oleh Sakhia melalui WhatsApp. Formulir berjalan di browser.

Ubah katalog, galeri lama, FAQ, dan nomor WhatsApp di `src/content.js`. Media kiriman klien ada di `src/clientMedia.js`. Meta `noindex` untuk versi demo ada di `index.html`.

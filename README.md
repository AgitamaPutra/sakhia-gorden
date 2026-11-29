# Sakhia Gorden Bali

Website demo berbasis React dan Vite. Foto pemasangan bersumber dari [website Sakhia](https://beresweb.my.id/demoweb/sakhia/), disimpan di `src/photos` dalam format WebP.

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
- Galeri dapat diperbesar dan dinavigasi dengan tombol atau panah keyboard.
- Permintaan estimasi bisa memuat hingga enam jendela. Pilihan dari panduan gorden diteruskan ke formulir. Pengunjung meninjau ringkasan sebelum membuka WhatsApp Sakhia.
- Harga, ketersediaan bahan, dan jadwal dikonfirmasi oleh Sakhia melalui WhatsApp. Formulir berjalan di browser.

Ubah isi katalog, galeri, FAQ, dan nomor WhatsApp di `src/content.js`. Label demo dan meta `noindex` ada di `src/App.jsx` dan `index.html`.

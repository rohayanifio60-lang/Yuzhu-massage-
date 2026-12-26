# Yuzhu massage

Website profil dan pemesanan layanan pijat panggilan 24 jam bergaya aplikasi Android yang modern, cepat, dan responsif untuk seluruh wilayah DKI Jakarta.

- **Brand**: Yuzhu massage
- **Domain Kustom**: `www.yuzhumassage.my.id` (otomatis menerima redirect dari `yuzhumassage.my.id`)
- **WhatsApp Resmi**: `081401610376` (`6281401610376`)
- **Jam Layanan**: Buka Setiap Hari · 24 Jam

## Prinsip Konten

Website ini tidak menampilkan daftar nominal atau tarif di seluruh halaman. Semua informasi layanan, ketersediaan terapis, dan konfirmasi jadwal terhubung langsung ke WhatsApp resmi.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Pengujian, Type Check, dan Build

```bash
npm run lint
npm test
npm run build
```

## Deploy ke GitHub Pages (Penting!)

1. Buka **Settings → Pages** di repositori GitHub Anda.
2. Pada bagian **Build and deployment → Source**, ubah dari **Deploy from a branch** menjadi **GitHub Actions**.
   *(Jika masih "Deploy from a branch", GitHub akan menimpa hasil build dengan file sumber mentah `/src/main.tsx` sehingga halaman tampil kosong.)*
3. Dorong perubahan ke branch `main`. Workflow `.github/workflows/deploy-pages.yml` akan otomatis menjalankan test, build ke folder `dist/`, memvalidasi aset & `CNAME`, lalu mempublikasikannya.
4. Pastikan **Custom domain** di Settings → Pages terisi `www.yuzhumassage.my.id` (sesuai isi `CNAME` dan `public/CNAME`).

## Struktur Proyek

- `src/data/` — Data layanan, wilayah Jakarta, artikel lengkap, dan konstanta bisnis.
- `src/utils/` — Logika murni (normalisasi nomor WA, format pesan otomatis, filter wilayah) beserta unit test.
- `src/components/` — Komponen modular (header minimal, bottom navigation HP, kartu layanan, modal/bottom sheet booking, detail layanan, artikel wilayah, footer).
- `public/` — Aset statis (`CNAME`, `favicon.svg`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `404.html`, `og-hero.jpg`).
- `.github/workflows/` — Otomasi CI (`ci.yml`) dan deploy GitHub Pages (`deploy-pages.yml`).

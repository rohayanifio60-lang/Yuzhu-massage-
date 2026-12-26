# Yuzhu massage

Website profil dan pemesanan layanan pijat panggilan 24 jam bergaya aplikasi Android yang modern, cepat, dan responsif untuk seluruh wilayah DKI Jakarta.

- **Brand**: Yuzhu massage
- **Domain Kustom**: `yuzhumassage.my.id`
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

## Deploy ke GitHub Pages

1. Dorong perubahan ke branch `main`.
2. Aktifkan **GitHub Pages** dengan sumber **GitHub Actions** di pengaturan repositori.
3. Workflow `.github/workflows/deploy-pages.yml` akan otomatis membuild aplikasi dan menyalin aset gambar beserta file `CNAME` (`yuzhumassage.my.id`) ke folder `dist/`.
4. Atur DNS domain `yuzhumassage.my.id` (A record ke IP GitHub Pages: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) di penyedia domain Anda.

## Struktur Proyek

- `src/data/` — Data layanan, wilayah Jakarta, artikel lengkap, dan konstanta bisnis.
- `src/utils/` — Logika murni (normalisasi nomor WA, format pesan otomatis, filter wilayah) beserta unit test.
- `src/components/` — Komponen modular (header minimal, bottom navigation HP, kartu layanan, modal/bottom sheet booking, detail layanan, artikel wilayah, footer).
- `public/` — Aset statis (`CNAME`, `favicon.svg`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `404.html`, `og-hero.jpg`).
- `.github/workflows/` — Otomasi CI (`ci.yml`) dan deploy GitHub Pages (`deploy-pages.yml`).

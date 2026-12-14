# Kayla Gordyn Magelang — Website Preview

Website company profile, katalog layanan, galeri inspirasi interior, serta kanal konsultasi WhatsApp untuk **Kayla Gordyn** (*Gordyn Magelang*), spesialis gorden custom, vitrase, window blinds, wallpaper, dan wallfoam di Mertoyudan, Kabupaten Magelang.

> **Status Proyek:** Konsep *Website Preview* — seluruh struktur, komponen, aset visual lokal, dan konfigurasi statis dirancang siap di-deploy ke **Cloudflare Pages** serta kompatibel untuk pengembangan lanjutan melalui **GitHub** dan **Google AI Studio**.

---

## 1. Project Overview

Website ini berfokus pada:
- **Brand Presentation:** Menampilkan identitas bisnis lokal Kayla Gordyn dengan estetika *Warm Minimalist × Modern Interior Showcase × Editorial Design*.
- **Product & Service Showcase:** Memperkenalkan enam kategori utama (Custom Curtains & Gordyn, Vitrase, Window Blinds, Wallpaper & Wallfoam, Curtain Rails & Accessories, serta Installation & Repair Services).
- **Local Business Credibility:** Menyajikan rangkuman tema apresiasi ulasan Google Maps secara jujur tanpa testimoni fiktif, dilengkapi lokasi toko dan wilayah layanan di Magelang.
- **WhatsApp Lead Generation:** Setiap tombol CTA serta formulir konsultasi interaktif menyusun pesan otomatis terenkode ke nomor WhatsApp bisnis (`+6285867812815`).

### Struktur Halaman
- `/` — **Home** (Hero editorial, indikator kepercayaan, pengenalan brand, mosaik layanan unggulan, koleksi visual, keunggulan, 4 tahap proses layanan, reputasi pelanggan, wilayah layanan, dan CTA).
- `/portfolio` — **Portfolio / Gallery** (Filter 7 kategori inspirasi, tata letak editorial asimetris, penanda *Visual Inspiration — Illustrative Photography*, serta Lightbox interaktif).
- `/services` — **Services** (Katalog lengkap bergantian kiri-kanan, manfaat, variasi produk, alur layanan, dan akordeon FAQ).
- `/about` — **About** (Profil Kayla Gordyn, 5 prinsip pendekatan layanan, rangkaian produk, dan nilai utama).
- `/blog` & `/blog/:slug` — **Blog / Interior Notes** (3 artikel edukatif berbahasa Indonesia lengkap dengan halaman bacaan penuh).
- `/contact` — **Contact** (Informasi kontak, jam operasional, formulir konsultasi WhatsApp otomatis tanpa backend, dan tombol petunjuk arah Google Maps).

---

## 2. Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Routing:** React Router DOM v7 + Static HTML Route Entry Generator (`scripts/generate-static-routes.mjs`) + Cloudflare `_redirects`
- **Styling:** Modern Vanilla CSS Design System (`src/styles/global.css`) — tanpa ketergantungan framework CSS eksternal yang berat
- **Icons:** Lucide React
- **Typography:** Cormorant Garamond (Editorial Serif) & DM Sans (Modern Sans-Serif)
- **Linting:** Oxlint (`npm run lint`)

---

## 3. Cara Menjalankan Secara Lokal

Pastikan Node.js (versi 20+ direkomendasikan) telah terpasang:

```bash
# 1. Pasang seluruh dependensi
npm install

# 2. Jalankan server pengembangan (HMR)
npm run dev

# 3. Jalankan pemeriksaan kode (linter)
npm run lint

# 4. Bangun bundle produksi & pratinjau hasil build
npm run build
npm run preview
```

---

## 4. Cara Mengubah Informasi Bisnis

Seluruh informasi utama bisnis disimpan secara terpusat di [`src/data/siteConfig.ts`](./src/data/siteConfig.ts):

- Nama brand (`brandName`, `businessName`, `alternateName`)
- Nomor telepon & WhatsApp (`contact.phoneDisplay`, `contact.whatsappNumber`)
- Alamat lengkap & tautan pencarian Google Maps (`contact.addressFull`, `contact.googleMapsQueryUrl`)
- Jam operasional (`contact.openingHours`, `contact.openingHoursShort`)
- Rating Google Maps & jumlah ulasan (`reputation.googleRating`, `reputation.reviewCount`)
- Daftar area layanan (`serviceAreas`) dan catatan konfirmasi survei (`surveyDisclaimer`)
- Domain resmi untuk canonical URL & JSON-LD (`canonicalBaseUrl` — isi mis. `'https://kaylagordyn.com'` saat domain final sudah aktif)
- Tautan media sosial resmi (`socialLinks`)

Untuk mengubah ringkasan tema ulasan pelanggan atau poin keunggulan, edit [`src/data/reviews.ts`](./src/data/reviews.ts).

---

## 5. Cara Mengganti Gambar dengan Foto Proyek Asli

Seluruh foto disimpan secara lokal di folder [`public/images/`](./public/images/) agar website tidak bergantung pada URL pihak ketiga:

1. Siapkan foto dokumentasi proyek asli dalam format `.jpg` atau `.webp` (disarankan lebar maks. `1600px`, ukuran `< 250 KB`).
2. Simpan ke `public/images/` (Anda dapat menimpa nama file yang ada atau menambahkan nama file baru).
3. Buka [`src/data/gallery.ts`](./src/data/gallery.ts):
   - Perbarui properti `image` dan `alt` pada item terkait.
   - Ubah `isIllustrative: true` menjadi `isIllustrative: false` apabila foto tersebut sudah merupakan dokumentasi pemasangan asli Kayla Gordyn (label *"Visual Inspiration — Illustrative Photography"* pada kartu tersebut akan otomatis disembunyikan).

---

## 6. Cara Menambah atau Mengubah Produk & Layanan

Buka [`src/data/services.ts`](./src/data/services.ts):

- **`homeFeaturedCategories`**: Mengatur 6 kartu kategori unggulan yang tampil pada halaman Beranda (`/`).
- **`serviceCatalogSections`**: Mengatur detail kategori layanan pada halaman Services (`/services`), mencakup judul, deskripsi, daftar `benefits`, daftar `variations`, foto, dan template pesan WhatsApp.
- **`serviceProcessSteps`**: Mengatur tahapan proses layanan (`01`–`04`).
- **`serviceFAQs`**: Mengatur daftar tanya-jawab (FAQ) di halaman Services.

Template pesan WhatsApp untuk berbagai tombol dapat disesuaikan di [`src/utils/whatsapp.ts`](./src/utils/whatsapp.ts).

---

## 7. Cara Menambah Artikel Blog

1. Buka [`src/data/articles.ts`](./src/data/articles.ts) dan tambahkan objek `BlogArticle` baru ke dalam array `blogArticles` dengan `slug` unik (mis. `'panduan-merawat-vitrase-agar-awet'`), `title`, `category`, `excerpt`, `heroImage`, `sections`, dan `keyTakeaway`.
2. (Opsional namun direkomendasikan untuk SEO/Open Graph statis) Tambahkan entri `route: 'blog/<slug-baru>'` beserta `title`, `description`, dan `image` ke daftar `routes` di [`scripts/generate-static-routes.mjs`](./scripts/generate-static-routes.mjs) agar file `dist/blog/<slug-baru>/index.html` ikut dibuat saat `npm run build`.

---

## 8. Cara Build Production

Jalankan perintah:

```bash
npm run build
```

Proses ini akan:
1. Memeriksa tipe TypeScript (`tsc -b`).
2. Membangun aset produksi teroptimasi ke direktori `dist/` (`vite build`).
3. Menghasilkan file HTML statis untuk setiap rute halaman & artikel (`node scripts/generate-static-routes.mjs`) sekaligus menyalin `public/_redirects`, `public/_headers`, `public/robots.txt`, dan `public/images/` ke `dist/`.

---

## 9. Konfigurasi Cloudflare Pages & Google AI Studio

Proyek ini 100% statis (tanpa Node.js runtime server, tanpa database, dan tanpa environment secret wajib).

### Pengaturan Cloudflare Pages
- **Framework preset:** `Vite`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/` (atau sesuaikan jika berada di subfolder monorepo)

File [`public/_redirects`](./public/_redirects) (`/* /index.html 200`) dan pre-generated route HTML memastikan seluruh URL halaman maupun detail artikel dapat diakses langsung tanpa error `404`.

### Kompatibilitas Google AI Studio
- Menggunakan arsitektur standar React + TypeScript + Vite dengan pemisahan folder `components/`, `pages/`, `layouts/`, `data/`, `utils/`, dan `styles/` yang modular serta bebas konfigurasi proprietary.

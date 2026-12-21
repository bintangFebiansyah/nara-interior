# Panduan Deployment Vercel — NARA Living & Space

Dokumen ini menjelaskan langkah persiapan dan deployment manual website statis **NARA Living & Space** ke Vercel.

> **Penting:** Repository ini menggunakan `output: 'static'` pada Astro. Tidak diperlukan Vercel adapter, server runtime, database, atau CMS untuk MVP.

---

## 1. Persiapan Git Repository

1. Pastikan seluruh perubahan lokal sudah diperiksa dan di-commit ke branch utama (`main`) atau branch preview Anda:
   ```bash
   git status
   ```
2. Verifikasi secara lokal sebelum push menggunakan Node.js `>=22.23.4` (sesuai `.nvmrc` dan `package.json`):
   ```bash
   npm run check
   npm run build
   ```
3. Push repository ke Git provider yang terhubung dengan Vercel (GitHub, GitLab, atau Bitbucket).

---

## 2. Import Project ke Vercel

1. Masuk ke dashboard [Vercel](https://vercel.com) dan pilih **Add New… → Project**.
2. Pilih repository `nara-living-space` / `nara-living-space-starter` dari akun Git Anda lalu klik **Import**.

---

## 3. Root Directory

- Jika file `package.json` dan `astro.config.mjs` berada langsung di root repository, biarkan **Root Directory** sebagai `./` (default).
- Jika repository diletakkan dalam subfolder (monorepo), arahkan **Root Directory** ke folder yang berisi `package.json` dan `astro.config.mjs`.

---

## 4. Build, Output & Node Settings

Vercel otomatis mendeteksi proyek Astro statis. Pastikan pengaturan berikut sesuai:

| Pengaturan | Nilai |
|---|---|
| **Framework Preset** | `Astro` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm ci` (atau default `npm install` sesuai `package-lock.json`) |
| **Node.js Version** | `22.x` (sesuai `.nvmrc` `22.23.4` dan `engines.node >=22.23.4`) |

File `vercel.json` **tidak diperlukan** untuk konfigurasi static MVP ini karena `astro.config.mjs` sudah menetapkan `output: 'static'` dan `trailingSlash: 'always'`.

---

## 5. Environment Variables

Tambahkan environment variables berikut di **Project Settings → Environment Variables** (untuk *Preview* dan/atau *Production*):

| Variabel | Wajib untuk Demo? | Keterangan & Format |
|---|---|---|
| `PUBLIC_SITE_URL` | Opsional saat preview, **wajib sebelum rilis SEO final** | Origin domain produksi dengan protokol, tanpa trailing slash (contoh: `https://naralivingspace.example`). Mengaktifkan `<link rel="canonical">`, `hreflang` ID/EN, dan `og:url`. |
| `PUBLIC_NARA_WHATSAPP_NUMBER` | Opsional saat demo, **wajib untuk mengaktifkan WhatsApp** | Nomor WhatsApp bisnis format internasional **digit saja** tanpa `+`, spasi, atau tanda baca (contoh Indonesia: `6281234567890`). Bila kosong, website menampilkan fallback mode demo tanpa membuat link palsu. |

> **Catatan:** Karena kedua variabel memakai prefix `PUBLIC_`, perubahan nilai pada Vercel mengharuskan **redeploy** agar nilai baru ikut ter-embed dalam build statis.

---

## 6. Preview Deployment Flow

1. Setiap push ke branch selain branch production atau Pull Request akan menghasilkan **Vercel Preview Deployment**.
2. Uji URL Preview pada desktop dan mobile untuk memastikan:
   - Semua rute ID (`/`, `/about/`, `/services/`, `/projects/`, `/projects/[slug]/`, `/process/`, `/contact/`) dan padanan `/en/...` terbuka langsung dengan status `200`.
   - Tidak ada broken image atau horizontal overflow.
   - Switcher bahasa ID/EN, filter proyek (`All` / `Residential` / `Commercial`), serta form konsultasi & fallback/link WhatsApp berjalan sesuai konfigurasi environment.

---

## 7. Production Release Checklist

Sebelum mempromosikan ke Production:

- [ ] `PUBLIC_SITE_URL` sudah diisi dengan domain final.
- [ ] `PUBLIC_NARA_WHATSAPP_NUMBER` sudah diisi dengan nomor resmi (atau sengaja dibiarkan kosong bila masih mode demonstrasi portofolio).
- [ ] `public/robots.txt` diperbarui bila sitemap XML ditambahkan setelah domain final aktif.
- [ ] Status NARA sebagai *Concept Portfolio* atau data studio terverifikasi sudah sesuai tujuan publikasi.
- [ ] Seluruh halaman ID & EN lolos pemeriksaan manual di Preview Deployment.

---

## 8. Verifikasi Halaman & Rollback Dasar

- **Verifikasi setelah deploy:** Buka langsung URL root (`/`), `/en/`, satu halaman detail proyek (`/en/projects/quiet-japandi-residence/`), halaman kontak (`/contact/`), dan uji satu URL acak untuk memastikan `/404.html` tampil dengan rapi.
- **Rollback di Vercel:** Jika ditemukan masalah setelah rilis, buka tab **Deployments** di dashboard Vercel → pilih deployment sebelumnya yang stabil → klik menu `···` → **Instant Rollback** (atau **Promote to Production**).

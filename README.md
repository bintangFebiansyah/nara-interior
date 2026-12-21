# NARA Living & Space

Website company profile dan portofolio konseptual bilingual (**Bahasa Indonesia** default `/` dan **English** `/en/`) untuk **NARA Living & Space** — *Thoughtful Spaces for Living & Working.*

Dibangun menggunakan **Astro 7**, **TypeScript** (`strictest`), dan **Tailwind CSS 4** dengan output sepenuhnya statis (`dist/`) siap deploy ke **Vercel**.

---

## Persyaratan & Perintah Lokal

- **Node.js:** `>=22.23.4` (lihat `.nvmrc`)
- **Package Manager:** `npm` (dengan `package-lock.json`)

```bash
# Install dependencies
npm install

# Jalankan development server lokal
npm run dev

# Type-checking Astro & TypeScript
npm run check

# Build output statis ke dist/
npm run build

# Pratinjau hasil build statis lokal
npm run preview
```

> **Catatan Windows / Sandbox:** Pada beberapa lingkungan terbatas, nonaktifkan telemetri Astro saat menjalankan CLI dengan `ASTRO_TELEMETRY_DISABLED=1`.

---

## Rute yang Tersedia

| Halaman | Bahasa Indonesia (Default) | English |
|---|---|---|
| Home | `/` | `/en/` |
| About | `/about/` | `/en/about/` |
| Services | `/services/` | `/en/services/` |
| Portfolio Listing | `/projects/` | `/en/projects/` |
| Project Detail (6 konsep) | `/projects/[slug]/` | `/en/projects/[slug]/` |
| Our Process | `/process/` | `/en/process/` |
| Contact & Consultation | `/contact/` | `/en/contact/` |
| 404 Not Found | `/404.html` | — |

Keenam *Concept Projects*: `quiet-japandi-residence`, `warm-family-living`, `urban-compact-home` (Residential) dan `collaborative-office-suite`, `contemporary-workplace`, `welcoming-office-reception` (Commercial).

---

## Environment Variables

Lihat `.env.example`:

- `PUBLIC_SITE_URL` — Origin domain produksi (contoh: `https://example.com`) untuk mengaktifkan tag `<link rel="canonical">`, `hreflang`, dan `og:url`.
- `PUBLIC_NARA_WHATSAPP_NUMBER` — Nomor WhatsApp resmi format internasional digit saja (contoh: `628...`). Jika belum diisi, CTA dan formulir menampilkan mode demo yang jelas tanpa membuat tautan `wa.me` palsu.

---

## Output Build & Status QA

- **Output build:** Folder `dist/` berisi 25 halaman HTML statis (`output: 'static'`, `trailingSlash: 'always'`).
- **Status QA Terverifikasi:**
  - `astro check` (`0` errors, `0` warnings, `0` hints).
  - `astro build` berhasil membangun seluruh 25 halaman statis.
  - Audit HTML statis pada `dist/`: `1` `<h1>` per halaman, semantic landmarks lengkap, `title` & `meta description` unik di seluruh 25 rute, `alt` dan `width`/`height` gambar terisi, `404.html` menyertakan `noindex, nofollow`, serta `0` tautan rusak.
  - Verifikasi unit helper WhatsApp (validasi nomor bisnis, normalisasi telepon pengunjung, encoding pesan dengan karakter `&`, `+`, tanda baca) dan mapping rute `i18n`.
  - Uji `astro preview` HTTP `200` pada rute ID & EN.
- **Catatan Keterbatasan Demo & QA:**
  - NARA Living & Space adalah **brand konseptual**; seluruh proyek diberi label *Concept Project* / *Concept Visualization* dengan visual AI/ilustrasi lokal, tanpa data klien nyata, testimoni, atau kontak aktif.
  - Pengujian visual & interaksi langsung di browser Chrome (DevTools / Lighthouse) belum dijalankan pada lingkungan lokal karena remote debugging Chrome tidak aktif. Lakukan tinjauan visual desktop/mobile melalui `npm run preview` atau **Vercel Preview Deployment** sebelum rilis produksi.

---

## Deployment Manual ke Vercel

Ikuti panduan lengkap langkah demi langkah di [DEPLOYMENT.md](./DEPLOYMENT.md). Secara ringkas:

1. Push repository ke Git provider Anda.
2. Import proyek ke Vercel dengan **Framework Preset: Astro**, **Build Command: `npm run build`**, dan **Output Directory: `dist`**.
3. Isi `PUBLIC_SITE_URL` dan `PUBLIC_NARA_WHATSAPP_NUMBER` bila sudah siap tayang.
4. Uji **Preview Deployment** terlebih dahulu sebelum mempromosikan ke Production.

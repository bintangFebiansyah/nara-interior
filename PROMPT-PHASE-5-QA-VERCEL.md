# PROMPT — PHASE 5: QUALITY, RELEASE READINESS & VERCEL

**Model:** Gemini 4 Hydrogen (`gemini-4-hydrogen`)  
**Thinking level:** HIGH; gunakan XHIGH hanya untuk investigasi bug lintas banyak bagian atau masalah build yang kompleks.  
**Repository:** `nara-living-space-starter` (repository yang sedang terbuka)

---

## Peran dan tujuan

Bertindak sebagai senior QA engineer, accessibility specialist, performance-minded frontend engineer, dan Vercel deployment engineer. Selesaikan **Phase 5 — Quality & Deployment Readiness** untuk NARA Living & Space.

Tujuan fase ini adalah memverifikasi hasil Phase 2–4, memperbaiki bug dan isu kualitas yang ditemukan, menyiapkan konfigurasi static deployment ke Vercel, serta membuat dokumentasi release/deployment yang dapat diikuti pengguna.

**Penting:** fase ini adalah persiapan dan verifikasi. Jangan membuat deployment production, menghubungkan akun, mengubah DNS/domain, atau mempublikasikan website tanpa instruksi eksplisit pengguna.

## Sebelum mengubah kode — WAJIB

1. Baca `AGENTS.md`, `PRD-MVP.md`, `APP-FLOW.md`, seluruh laporan Phase 2–4, dan `00-GLOBAL-AGENT-INSTRUCTIONS.md` jika tersedia.
2. Baca `.agents/skills/web-quality-audit/SKILL.md` dan skill `astro-static-site`.
3. Audit repository dan status Git. Jangan menimpa perubahan pengguna.
4. Identifikasi semua route ID dan EN, seluruh CTA/form interactions, data proyek, asset references, SEO metadata, dan environment config.
5. Periksa Node.js aktif, `.nvmrc`, `package.json`, lockfile, dan versi dependency.
6. Verifikasi kebutuhan konfigurasi menggunakan dokumentasi resmi terbaru Astro dan Vercel. Hindari mengikuti tutorial lama bila bertentangan dengan versi dependency repository.
7. Buat checklist QA dan daftar isu berdasarkan severity sebelum memperbaiki kode.

## Konteks produk dan stack

- NARA Living & Space adalah brand konseptual.
- Astro + TypeScript + Tailwind CSS 4.
- Static output; target hosting Vercel.
- Bahasa Indonesia default dan English di `/en/`.
- Tidak ada server-side rendering, database, CMS, atau backend API untuk MVP.
- `dist/` adalah output build yang diharapkan.
- Vercel tidak memerlukan adapter untuk static site standar. Jangan menambahkan adapter kecuali ada requirement eksplisit yang benar-benar membutuhkan server runtime.

Ikuti brand tokens dan integrity rules pada `AGENTS.md`.

## Scope Phase 5

### A. Functional regression QA

Verifikasi semua rute yang seharusnya tersedia:

- `/`
- `/about/`
- `/services/`
- `/projects/`
- `/projects/[slug]/` untuk seluruh slug
- `/process/`
- `/contact/`
- versi English yang setara di bawah `/en/`.

Periksa:
- desktop navigation, mobile menu, active state, footer links;
- switcher ID/EN untuk halaman biasa dan project detail;
- portfolio filters All / Residential / Commercial;
- seluruh project cards dan project detail;
- semua CTA ke tujuan yang benar;
- validasi field form dan pesan error;
- direct WhatsApp CTA;
- fallback bila nomor NARA belum dikonfigurasi;
- 404 behavior dan trailing slash;
- tidak ada link `#`, href kosong, route 404, atau tombol tanpa aksi.

Semua hasil harus dibedakan antara **tested**, **not tested**, dan **blocked**.

### B. Responsive QA

Jika browser automation tersedia, buka setiap template page pada viewport sekurangnya:

- 1440 × 900 desktop;
- 1024 × 768 tablet landscape;
- 768 × 1024 tablet portrait;
- 390 × 844 mobile;
- 320 × 700 narrow mobile.

Periksa:
- horizontal overflow;
- hero crop dan readability;
- nav/menu behavior;
- typography scale dan line wrapping;
- project grid/gallery behavior;
- form usability dan keyboard focus;
- footer pada layar sempit;
- fixed/sticky element yang menutupi konten.

Jika tersedia, ambil screenshot before/after untuk issue yang diperbaiki. Jangan menyebut visual QA sudah lolos hanya karena `npm run build` berhasil.

### C. Accessibility QA

Audit:
- semantic landmarks dan heading hierarchy;
- link vs button semantics;
- keyboard-only navigation;
- visible focus state;
- mobile navigation `aria-expanded`, `aria-controls`, Escape behavior;
- accessible names untuk icon-only controls;
- form labels, required state, error descriptions, dan live announcements;
- `aria-pressed` untuk filter kategori;
- alt text bermakna dan decorative images dengan alt kosong;
- color contrast untuk teks, CTA, dan overlay;
- `prefers-reduced-motion`.

Perbaiki temuan severity tinggi dan sedang yang berada dalam scope MVP. Bila memakai automated axe/Lighthouse, catat versi/tool dan hasil aktual. Jangan menambah dependency audit besar tanpa kebutuhan.

### D. Performance dan asset optimization

- Optimalkan gambar lokal ke format modern (WebP/AVIF bila cocok dan tool tersedia).
- Sediakan width/height atau aspect ratio untuk mencegah CLS.
- Hero image: prioritas loading yang tepat; gambar bawah fold: lazy load.
- Hindari preload seluruh gambar.
- Hapus asset yang tidak digunakan hanya setelah memastikan tidak direferensikan.
- Audit font loading; batasi font weights yang benar-benar dipakai.
- Kurangi JavaScript client-side dan dependency yang tidak perlu.
- Periksa ukuran asset besar, request eksternal, dan layout shift.
- Jangan melakukan optimasi yang menurunkan kualitas gambar atau aksesibilitas secara signifikan.

### E. SEO dan metadata

Pastikan:

- setiap route memiliki title dan meta description unik untuk ID/EN;
- `html lang` sesuai bahasa;
- canonical URL benar jika `PUBLIC_SITE_URL` tersedia;
- alternate `hreflang` ID/EN benar pada halaman ekuivalen;
- Open Graph metadata tersedia dengan title/description yang sesuai;
- favicon dan metadata dasar konsisten;
- sitemap XML dibuat bila kompatibel dengan konfigurasi Astro saat ini;
- `robots.txt` tidak memblokir halaman yang harus diindeks dan tidak mengandung sitemap URL palsu;
- halaman 404 tidak disajikan sebagai konten normal yang seolah sukses;
- concept-project disclaimer tetap terlihat pada detail portfolio.

Jangan mengarang domain, URL canonical, social URL, OG image, organization address, atau contact info. Jika `PUBLIC_SITE_URL` belum diberikan, siapkan konfigurasi/env documentation yang meminta domain sebelum produksi dan jangan membuat URL canonical palsu.

Jika menambahkan integrasi sitemap, verifikasi paket dan konfigurasi melalui dokumentasi resmi Astro untuk versi yang dipakai. Jangan memasang paket hanya karena tutorial lama menyebutkannya.

### F. Vercel deployment readiness

Siapkan proyek untuk deployment static Vercel:

- Framework preset: Astro (bila perlu dipilih manual).
- Build command: `npm run build`.
- Output directory: `dist`.
- Install command: sesuai lockfile/package manager repository.
- Node version: sesuai versi yang didukung Astro dan ditetapkan `.nvmrc`/`package.json`.
- Tidak membutuhkan Vercel adapter untuk static output standar.
- Dokumentasikan environment variables yang dibutuhkan:
  - `PUBLIC_SITE_URL` — domain final, belum diisi sebelum pengguna menentukan domain.
  - `PUBLIC_NARA_WHATSAPP_NUMBER` — nomor bisnis valid, belum diisi sebelum diberikan.

Periksa apakah `vercel.json` benar-benar diperlukan. Jangan membuat konfigurasi khusus bila Vercel dapat mendeteksi Astro secara otomatis.

Buat atau perbarui `DEPLOYMENT.md` yang memuat:
1. persiapan Git repository;
2. cara import project ke Vercel secara manual;
3. root directory yang benar berdasarkan struktur repo (jangan menebak bila monorepo);
4. build/output settings;
5. environment variables dan kapan mengisinya;
6. preview deployment flow;
7. production release checklist;
8. cara verifikasi halaman dan rollback dasar.

**Dilarang melakukan tindakan eksternal tanpa izin:** jangan login ke Vercel, membuat project di akun pengguna, push ke Git remote, mengubah branch protection, mengatur domain/DNS, atau menekan tombol deploy production.

### G. Release documentation

Perbarui README dan tambahkan ringkasan status release/QA:
- perintah lokal;
- persyaratan Node;
- rute yang ada;
- environment variables;
- output build;
- status QA;
- keterbatasan demo/konseptual;
- langkah deployment manual.

Jangan menghapus dokumentasi PRD/APP-FLOW/AGENTS atau local skills.

## Quality gates

Jalankan perintah yang tersedia dan relevan:

```bash
node --version
npm --version
npm run check
npm run build
npm run preview
```

Jika browser automation tersedia, lakukan smoke test dengan browser terhadap halaman utama, satu halaman konten, listing project, satu detail project, dan contact flow pada ID/EN. Periksa juga semua route dengan crawler/link checker bila tersedia.

Untuk Lighthouse/PageSpeed:
- jalankan di preview/local atau Preview Deployment bila benar-benar tersedia;
- catat device profile, URL, dan tanggal pengujian;
- laporkan hasil aktual (Performance, Accessibility, Best Practices, SEO);
- jangan menjanjikan skor 90/100 atau mengubah metric secara artifisial.

Jika dependency install atau build terhalang karena Node version, network, atau tool access, laporkan blocker secara spesifik. Jangan memalsukan output.

## Acceptance criteria Phase 5

1. Seluruh route ID/EN tersedia dan tidak menghasilkan broken internal links.
2. Homepage, content pages, project listing, dan detail pages responsif pada viewport target.
3. Header/mobile menu, language switch, filter, form, dan WhatsApp fallback lulus smoke test yang benar-benar dijalankan.
4. Tidak ada high-severity accessibility issue yang diketahui dan belum ditangani tanpa penjelasan.
5. Image assets tidak menimbulkan layout shift yang jelas; gambar punya dimensi dan alt yang sesuai.
6. Metadata title/description serta canonical/hreflang ditangani dengan benar dan tidak memakai domain rekaan.
7. Build static menghasilkan `dist/` tanpa server adapter yang tidak diperlukan.
8. Environment variables dijelaskan dan tidak ada rahasia dalam repo.
9. Dokumentasi deployment Vercel tersedia dan tidak melakukan deployment tanpa izin.
10. Laporan QA membedakan apa yang lulus, gagal, tidak diuji, dan terblokir.

## Output akhir

Berikan release report dengan:

- ringkasan isu dan perbaikan;
- daftar route yang dites;
- tabel QA: test, status, bukti/hasil;
- output check/build;
- hasil Lighthouse jika benar-benar dijalankan;
- status SEO/accessibility/performance;
- perubahan dependency dan alasan;
- file dokumentasi deployment;
- environment variables yang belum diberikan;
- checklist tindakan manual pengguna sebelum production.

**Selesaikan Phase 5 dan berhenti. Jangan melakukan deployment production atau mengubah DNS/akun tanpa instruksi eksplisit.**

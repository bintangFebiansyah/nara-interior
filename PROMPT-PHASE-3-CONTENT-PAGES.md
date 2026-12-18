# PROMPT — PHASE 3: CONTENT PAGES & PORTFOLIO

**Model:** Gemini 4 Hydrogen (`gemini-4-hydrogen`)  
**Thinking level:** HIGH  
**Repository:** `nara-living-space-starter` (repository yang sedang terbuka)

---

## Peran dan tujuan

Bertindak sebagai senior Astro/TypeScript engineer, information architect, dan content designer untuk website studio interior. Implementasikan **Phase 3 — Content Pages** setelah Phase 2 selesai dan ditinjau.

Tujuan fase ini adalah mengubah semua route non-home dari placeholder menjadi halaman informatif yang utuh, serta membangun sistem portfolio statis yang memiliki enam concept projects, halaman listing, filter dasar yang boleh ditunda ke Phase 4, dan halaman detail proyek ID/EN.

## Sebelum mengubah kode — WAJIB

1. Baca `AGENTS.md`, `PRD-MVP.md`, `APP-FLOW.md`, `PHASE-1-STATUS.md`, dan laporan akhir Phase 2.
2. Baca `00-GLOBAL-AGENT-INSTRUCTIONS.md` jika tersedia.
3. Baca skill lokal yang relevan:
   - `.agents/skills/nara-brand-system/SKILL.md`
   - `.agents/skills/astro-static-site/SKILL.md`
4. Audit semua page/layout/component/data yang dibuat Phase 2. Pertahankan tampilan homepage dan komponen reusable yang sudah benar.
5. Periksa status Git, jangan menimpa perubahan pengguna, dan jangan menghapus pekerjaan Phase 2.
6. Buat rencana implementasi dan daftar route yang harus dihasilkan sebelum coding.

## Konteks produk dan brand

NARA Living & Space adalah brand fiktif untuk demonstrasi portofolio. Identitas yang harus tetap konsisten:

- Tagline: **Thoughtful Spaces for Living & Working.**
- Positioning: Mid-range / Professional.
- Target: Residential & Commercial.
- Personality: Warm Professional.
- Direction: Warm Contemporary / Japandi.
- Logo: Minimalist Wordmark / Refined Hybrid.
- ID default; English berada di bawah `/en/`.
- Colors: Ivory `#F5F1E9`, Sand `#D8C8B4`, Walnut `#6B5142`, Sage `#87917D`, Charcoal `#292824`.
- Fonts: Cormorant Garamond (display/heading), DM Sans (body/UI).
- Stack: Astro + TypeScript + Tailwind CSS 4, static output, Vercel.

Baca global instructions dan file proyek sebagai sumber detail. Jangan mengubah positioning atau brand tokens.

## Scope Phase 3

### A. Halaman About

Bangun halaman:

- `/about/`
- `/en/about/`

Konten minimum:
- pengenalan NARA dan cakupan Residential & Commercial;
- filosofi desain: thoughtful, functional, context-aware;
- pendekatan design & build dari discovery hingga handover;
- nilai/pendekatan perusahaan yang dirumuskan sebagai prinsip, bukan klaim rekam jejak;
- CTA ke Contact.

Jangan membuat sejarah perusahaan, founder, alamat studio, jumlah desainer, pengalaman bertahun-tahun, atau kisah klien yang tidak diberikan pengguna.

### B. Halaman Services

Bangun halaman:

- `/services/`
- `/en/services/`

Lima kategori layanan wajib:

1. Residential Interior Design.
2. Commercial / Office Interior Design.
3. Interior Design & Build.
4. Renovation.
5. Custom Furniture.

Setiap service harus menjelaskan dalam ID dan EN:
- siapa yang cocok menggunakan layanan;
- kebutuhan/masalah ruang yang ditangani;
- cakupan pekerjaan secara realistis;
- output/hasil yang dapat dipahami pelanggan;
- CTA menuju konsultasi.

Jangan mempublikasikan harga, timeline pasti, jaminan, warranty, atau janji teknis yang tidak disepakati.

### C. Portfolio listing

Bangun halaman:

- `/projects/`
- `/en/projects/`

Kebutuhan:
- tampilkan semua proyek konseptual;
- tampilkan kategori Residential dan Commercial secara jelas;
- kartu proyek memiliki image, category, title, concise description, dan badge `Concept Project` / `Concept Visualization`;
- susun layout editorial bervariasi, jangan hanya grid kartu identik;
- sediakan struktur HTML/data yang siap dipasangi filter interaktif pada Phase 4;
- jika filter sudah diselesaikan lebih awal, pastikan tetap sederhana, accessible, dan memenuhi behavior PRD; jangan memasukkan library filter besar.

### D. Enam concept projects

Buat tepat enam contoh data awal, seimbang:

**Residential (3):**
1. Quiet Japandi Residence — ruang keluarga/hunian dengan material natural dan suasana tenang.
2. Warm Family Living — ruang keluarga yang mengutamakan kenyamanan, sirkulasi, dan aktivitas bersama.
3. Urban Compact Home — solusi interior untuk ruang hunian terbatas dengan storage dan fungsi yang terencana.

**Commercial (3):**
4. Collaborative Office Suite — ruang kerja dengan area fokus dan kolaborasi.
5. Contemporary Workplace — interior kantor yang fungsional dan tertata.
6. Welcoming Office Reception — area penerimaan dan ruang tunggu yang profesional namun hangat.

Nama di atas adalah arahan konsep; agent boleh memperhalus judul jika tetap menjaga makna dan tidak menyerupai nama klien nyata.

Untuk setiap data proyek, simpan informasi terstruktur dan bertipe, minimal:

- `slug` yang stabil dan URL-safe;
- `category` (`residential` atau `commercial`);
- localized `title` dan `summary` untuk `id` dan `en`;
- localized `concept`/project overview;
- `projectType` atau `spaceType`;
- `designStyle`;
- `roomTypes`;
- `materialPalette`;
- `designApproach` atau key design decisions;
- localized image alt text;
- daftar gambar hero/gallery;
- `conceptLabel` yang tampil eksplisit.

Jangan mengarang fakta lapangan seperti alamat, kota proyek, nama pemilik, ukuran real, budget, tahun commissioning, klien, atau foto hasil proyek. Jika menyebut ukuran atau lokasi untuk tujuan desain, itu juga harus jelas sebagai spesifikasi konsep, bukan fakta proyek yang telah terjadi. Pilihan paling aman: jangan isi data itu.

### E. Project detail pages

Buat static detail routes:

- `/projects/[slug]/`
- `/en/projects/[slug]/`

Gunakan `getStaticPaths()` sesuai pola Astro versi yang dipasang. Pastikan keenam project ter-generate pada kedua bahasa. Setiap detail page minimal memuat:

- breadcrumb atau back-to-projects link;
- label `Concept Project` / `Concept Visualization` yang terlihat;
- project title dan ringkasan;
- project category dan space type;
- concept overview;
- design direction/material palette;
- gallery yang memiliki alt text ID/EN;
- CTA `Konsultasikan Proyek Serupa` / `Discuss a Similar Project` ke contact page.

Gunakan satu sumber data utama untuk listing, homepage featured projects, dan project detail. Hindari menyalin record proyek pada beberapa file berbeda.

### F. Our Process

Bangun halaman:

- `/process/`
- `/en/process/`

Jelaskan urutan proses secara jujur dan mudah dipahami:

1. Consultation & Discovery.
2. Concept & Space Planning.
3. Design Development & Approval.
4. Build & Installation.
5. Final Review & Handover.

Jangan menjanjikan jumlah revisi, durasi, garansi, milestone pembayaran, atau aftercare tertentu tanpa data yang diberikan. CTA mengarah ke Contact.

### G. Contact page — content/layout stage

Bangun halaman:

- `/contact/`
- `/en/contact/`

Pada Phase 3, fokus pada struktur konten dan layout contact page:
- judul dan ajakan konsultasi;
- langkah sederhana apa yang sebaiknya disiapkan pelanggan sebelum konsultasi;
- informasi jalur konsultasi yang akan diaktifkan pada Phase 4;
- placeholder kontak dari satu sumber konfigurasi, ditandai jelas sebagai belum diisi.

**Jangan membuat nomor telepon, email, alamat, jam operasional, atau akun media sosial palsu.** Jangan menampilkan form dengan submit yang tampak aktif tetapi belum berfungsi. Form interaktif dan WhatsApp deep link dikerjakan Phase 4. Bila belum ada nomor yang dikonfigurasi, gunakan keterangan yang jelas bahwa kanal kontak belum diaktifkan untuk demo.

## Arsitektur data dan i18n

- Gunakan satu sumber data bertipe untuk seluruh enam proyek. Pilih cara paling sederhana yang kompatibel dengan struktur saat ini (misalnya TypeScript data module atau Astro content collection bila sudah digunakan dan memang memberi manfaat).
- Gunakan localized fields untuk `id` dan `en` agar data tidak terduplikasi.
- Pertahankan route mapping ID/EN. Language switch pada detail proyek harus menuju slug setara dalam bahasa lain.
- Jika mapping slug bahasa berbeda, implementasikan relasi eksplisit; jangan menebak slug dengan string concatenation.
- Pastikan link antarhalaman, breadcrumbs, CTA, header, dan footer memakai path benar dengan trailing slash sesuai konfigurasi.
- Perbarui featured projects di homepage agar membaca sumber data proyek yang sama.
- Jangan melakukan SSR; seluruh detail proyek harus dibuat saat build.

## Arah visual

- Pertahankan visual Phase 2 dan design tokens NARA.
- Gunakan editorial grid, whitespace, image-led storytelling, dan komposisi bervariasi.
- Project detail harus terasa seperti case-study konseptual, bukan product listing e-commerce.
- Gunakan rasio gambar konsisten sesuai kebutuhan layout, bukan memaksa semua gambar ke rasio yang sama.
- Semua visual konsep harus jelas bukan dokumentasi pekerjaan klien nyata.
- Jangan menambahkan testimonials page atau testimoni contoh. PRD secara eksplisit melarang testimoni fiktif; trust section memakai Why NARA dan Process.

## Di luar scope Phase 3

- Interaksi filter portfolio final (Phase 4), kecuali markup/data yang siap untuknya.
- Form validation dan WhatsApp message generation (Phase 4).
- Penyimpanan inquiry di server, database, CMS, auth, booking, atau pembayaran (out of scope MVP).
- Final production SEO, Lighthouse audit, dan Vercel deployment (Phase 5).

## Acceptance criteria Phase 3

1. Semua rute About, Services, Projects listing, Project Detail, Process, dan Contact tersedia pada ID dan EN.
2. Ada tepat enam concept projects: tiga Residential dan tiga Commercial.
3. Setiap project detail static-generated untuk kedua bahasa.
4. Listing, homepage, dan detail page menggunakan sumber data proyek yang sama.
5. Seluruh project memiliki label konseptual yang jelas.
6. Tidak ada klaim proyek nyata, testimoni palsu, klien, alamat, harga, atau pengalaman yang direkayasa.
7. Navigasi antarhalaman dan language switch tidak menghasilkan broken route.
8. Semua gambar mempunyai alt text terlokalisasi yang sesuai dan dimensi/aspect ratio.
9. Halaman memiliki desain yang konsisten tetapi section/layout tidak monoton.
10. Tidak ada form atau CTA aktif yang berpura-pura berfungsi tanpa implementasi.
11. `npm run check` dan `npm run build` lulus bila environment memenuhi prasyarat.

## Verifikasi

```bash
npm run check
npm run build
```

Jika browser automation tersedia, uji:
- setiap route ID dan EN;
- keenam project detail;
- language switch dari listing dan detail;
- semua breadcrumb, CTA, navigasi, dan footer links;
- responsive behavior pada mobile/tablet/desktop;
- gambar gagal dimuat, alt text, keyboard focus, serta console errors.

Jangan mengklaim route sudah diuji jika belum benar-benar dibuka.

## Output akhir

Berikan:
- halaman dan route yang diimplementasikan;
- bentuk data model proyek dan alasan pemilihannya;
- daftar keenam concept projects;
- file utama yang dibuat/diubah;
- hasil check/build dan browser QA aktual;
- kontak/aset yang masih placeholder;
- pekerjaan yang tersisa untuk Phase 4.

**Berhenti setelah Phase 3. Jangan lanjut ke Phase 4 atau Phase 5.**

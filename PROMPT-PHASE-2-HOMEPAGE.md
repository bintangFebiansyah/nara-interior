# PROMPT — PHASE 2: CORE LAYOUT & HOMEPAGE

**Model:** Gemini 4 Hydrogen (`gemini-4-hydrogen`)  
**Thinking level:** HIGH  
**Repository:** `nara-living-space-starter` (repository yang sedang terbuka)

---

## Peran dan tujuan

Bertindak sebagai senior frontend engineer sekaligus senior editorial web designer. Implementasikan **Phase 2 — Core Layout & Homepage** untuk NARA Living & Space berdasarkan repository yang sedang terbuka.

Tujuan fase ini adalah menghasilkan homepage bilingual yang terasa seperti website studio interior sungguhan: hangat, profesional, visual-oriented, editorial, responsif, dan mempunyai hierarki visual yang kuat. Jangan hanya membuat kumpulan section generik atau template kartu yang seragam.

## Sebelum mengubah kode — WAJIB

1. Baca `AGENTS.md`, `PRD-MVP.md`, `APP-FLOW.md`, `PHASE-1-STATUS.md`, serta `00-GLOBAL-AGENT-INSTRUCTIONS.md` bila file prompt pack tersebut ada di repository.
2. Baca skill lokal:
   - `.agents/skills/nara-brand-system/SKILL.md`
   - `.agents/skills/astro-static-site/SKILL.md`
3. Periksa status Git dan jangan menimpa perubahan pengguna.
4. Audit implementasi saat ini, khususnya:
   - `src/layouts/BaseLayout.astro`
   - `src/components/layout/SiteHeader.astro`
   - `src/components/layout/SiteFooter.astro`
   - `src/pages/index.astro`
   - `src/pages/en/index.astro`
   - `src/data/brand.ts`
   - `src/data/navigation.ts`
   - `src/styles/global.css`
   - `public/images/hero-concept.svg`
5. Periksa versi Node dari `.nvmrc` dan `package.json`. Jangan mengubah `engines` untuk menutupi versi runtime yang tidak memenuhi syarat.
6. Buat rencana singkat lalu implementasikan fase ini saja.

## Konteks brand yang wajib dipertahankan

- NARA Living & Space — perusahaan interior konseptual untuk demonstrasi portofolio.
- Tagline: **Thoughtful Spaces for Living & Working.**
- Positioning: Mid-range / Professional.
- Target: Residential & Commercial.
- Brand personality: Warm Professional.
- Visual direction: Warm Contemporary / Japandi.
- Logo: Minimalist Wordmark dengan tipografi Refined Hybrid.
- Experience: Balanced — elegan dengan micro-interaction yang secukupnya.
- Hero direction: Full-width Editorial.
- Bahasa Indonesia default (`/`), English alternatif (`/en/`).

### Design tokens

- Ivory `#F5F1E9`
- Sand `#D8C8B4`
- Walnut `#6B5142`
- Sage `#87917D`
- Charcoal `#292824`
- Cormorant Garamond untuk display/heading.
- DM Sans untuk body/UI.

Jangan mengganti tokens atau font tanpa alasan dan tanpa mempertahankan brand direction.

## Copywriting hero yang sudah disetujui — gunakan persis

### Bahasa Indonesia

- Eyebrow: `INTERIOR DESIGN & BUILD`
- Headline: `Merancang Ruang. Mewujudkan Kenyamanan.`
- Subheadline: `Kami merancang ruang yang selaras dengan kebutuhan, karakter, dan aktivitas Anda—menghadirkan keseimbangan antara estetika, kenyamanan, dan fungsi.`
- Primary CTA: `Konsultasikan Proyek` → `/contact/`
- Secondary CTA: `Lihat Portofolio` → `/projects/`
- Tagline brand: `Thoughtful Spaces for Living & Working.`

### English

- Eyebrow: `INTERIOR DESIGN & BUILD`
- Headline: `Designed with Purpose. Crafted with Care.`
- Subheadline: `We design spaces around your needs, character, and everyday routines—bringing together aesthetics, comfort, and functionality.`
- Primary CTA: `Discuss Your Project` → `/en/contact/`
- Secondary CTA: `Explore Projects` → `/en/projects/`
- Tagline brand: `Thoughtful Spaces for Living & Working.`

## Scope Phase 2

### A. Shared layout

Audit and refine, without rewriting unnecessarily:

- Minimalist NARA wordmark header.
- Desktop primary navigation: Home, About, Services, Projects, Process, Contact.
- Language switcher `ID | EN`, menjaga rute setara bila tersedia.
- Primary consultation CTA.
- Mobile menu yang aksesibel: tombol menu memiliki accessible name, `aria-expanded` dan `aria-controls` benar, dapat ditutup dengan Escape, dan tertutup setelah navigasi dipilih.
- Active navigation state memakai `aria-current="page"` dengan tepat.
- Footer bilingual dengan navigasi penting, tagline, dan disclosure bahwa NARA adalah brand konseptual.
- Skip link, semantic landmarks, focus-visible, dan mobile tap targets tetap terjaga.

Jangan menambah kontak, alamat, social links, atau nomor telepon fiktif. Jangan memunculkan link yang belum memiliki tujuan.

### B. Homepage lengkap untuk ID dan EN

Implementasikan urutan section sesuai PRD:

1. **Navigation bar** — shared layout.
2. **Hero full-width editorial** — foto/visual menjadi fokus, headline dan CTA terbaca dengan kontras cukup. Buat komposisi matang pada desktop dan mobile. Jangan memaksakan teks kecil di atas gambar yang ramai.
3. **About NARA preview** — filosofi, pendekatan, dan pengantar layanan; jangan mengklaim pengalaman bertahun-tahun atau rekam jejak nyata.
4. **Services overview** — lima area layanan:
   - Residential Interior Design
   - Commercial / Office Interior Design
   - Interior Design & Build
   - Renovation
   - Custom Furniture
5. **Featured Projects** — tampilkan 3 teaser concept projects sebagai data bertipe yang akan diperluas pada Phase 3. Pastikan Residential dan Commercial terwakili. Idealnya gunakan satu sumber data proyek yang dapat diperluas, misalnya `src/data/projects.ts`, bukan menanam data berulang dalam markup.
6. **Why NARA** — prinsip layanan yang dapat dinyatakan sebagai filosofi/pendekatan: thoughtful planning, functional spaces, attention to detail, coordinated design-to-build. Jangan ubah prinsip menjadi klaim statistik atau jaminan.
7. **Our Process preview** — tahap ringkas yang realistis: Consultation & Discovery → Concept & Space Planning → Design Development → Build & Installation → Final Review & Handover.
8. **Consultation CTA** — arahkan ke halaman Contact; WhatsApp/form akan diaktifkan pada Phase 4.
9. **Footer**.

Buat konten ID dan EN sepadan. Jangan menampilkan placeholder yang belum berfungsi seperti tombol palsu, filter palsu, atau form kosong.

### C. Gaya visual dan UX

- Warm Contemporary / Japandi: natural, calm, understated, editorial.
- Gunakan layout dengan ritme bervariasi: full-bleed visual, editorial text split, asymmetric project feature, whitespace, dan typography hierarchy.
- Hindari semua section menjadi tiga kartu identik.
- Gunakan Cormorant Garamond untuk headline besar; DM Sans untuk detail dan body.
- Walnut untuk CTA utama; periksa kontras teks di atas Ivory/Sand.
- Gunakan motion subtle dan purposeful saja. Hormati `prefers-reduced-motion`.
- Pastikan layout terasa dirancang untuk mobile, bukan hanya ditumpuk dari desktop.

### D. Gambar dan aset

- Periksa `public/images/hero-concept.svg` terlebih dahulu. Itu adalah visual konseptual sementara, bukan foto proyek riil.
- Jika environment menyediakan image-generation tool, boleh buat satu visual hero original bertema warm contemporary/Japandi tanpa teks, logo, watermark, atau klaim bahwa itu proyek nyata.
- Jika tool tidak tersedia, gunakan aset lokal konseptual yang ada dan buat layout yang mudah diganti dengan foto final nanti.
- Jangan menggunakan URL foto eksternal acak, gambar Pinterest, atau foto dari website studio lain.
- Set dimensi/aspect ratio dan alt text untuk gambar. Hero boleh eager/high priority; gambar di bawah fold lazy-load.

## Di luar scope Phase 2

Jangan implementasikan penuh:

- halaman About, Services, Projects listing, Project Detail, Process, dan Contact (Phase 3);
- filter portfolio final, consultation form validation, WhatsApp deep link (Phase 4);
- sitemap/canonical/SEO audit final, Lighthouse/performance audit, atau Vercel production deployment (Phase 5).

Homepage boleh memiliki teaser/CTA ke halaman-halaman tersebut, tetapi jangan membuat fungsi yang belum dikerjakan.

## Acceptance criteria Phase 2

1. `/` dan `/en/` menampilkan homepage lengkap dan kontennya sepadan.
2. Semua section homepage yang tercantum di PRD tersedia dalam kedua bahasa.
3. Header, mobile nav, language switcher, dan footer bekerja tanpa tautan rusak.
4. Hero benar-benar full-width editorial dan CTA tepat menuju rute lokal.
5. Featured project cards berasal dari data terstruktur, memiliki label Concept Project, dan menuju route yang memang sudah tersedia atau diberi CTA ke listing `/projects/` sampai detail Phase 3 dibuat. Jangan buat link detail yang 404.
6. Tidak ada testimonials palsu atau klaim pengalaman/hasil bisnis yang tidak dapat diverifikasi.
7. Tidak ada layout horizontal overflow pada lebar mobile 320px ke atas.
8. Keyboard focus jelas; mobile menu dapat digunakan tanpa pointer.
9. Tidak ada error TypeScript/Astro yang disebabkan perubahan.
10. Semua tombol dan link benar-benar mempunyai aksi atau destination.

## Verifikasi

Jalankan bila Node runtime memenuhi syarat:

```bash
npm run check
npm run build
```

Jika tersedia browser automation:

- buka `/` dan `/en/`;
- periksa lebar sekitar 1440px, 1024px, 768px, 390px, dan 320px;
- uji menu mobile, bahasa, semua CTA, dan scroll homepage;
- periksa console errors, broken images, overflow, dan focus state.

Jika tidak bisa menjalankan browser atau build, nyatakan keterbatasannya. Jangan mengklaim lolos.

## Output yang saya harapkan

Selesaikan Phase 2 dan berikan laporan:

- section yang selesai;
- daftar file utama yang diubah/dibuat;
- keputusan desain penting;
- hasil `npm run check` dan `npm run build` (hanya jika benar-benar dijalankan);
- browser QA aktual atau hal yang belum diuji;
- asset yang masih sementara;
- sisa pekerjaan yang memang harus masuk Phase 3.

**Berhenti setelah Phase 2. Jangan lanjut mengerjakan Phase 3–5.**

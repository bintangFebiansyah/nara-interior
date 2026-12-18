# Product Requirements Document (PRD) — NARA Living & Space MVP

- **Produk:** Website company profile dan portofolio NARA Living & Space
- **Dokumen:** PRD MVP
- **Status:** Draft siap menjadi dasar implementasi
- **Versi:** 1.0
- **Bahasa utama:** Bahasa Indonesia
- **Bahasa alternatif:** English

---

## 1. Ringkasan produk

NARA Living & Space adalah brand perusahaan interior fiktif yang digunakan sebagai proyek portofolio untuk memperlihatkan kemampuan pembuatan website bisnis. Website mempresentasikan perusahaan interior dengan layanan menyeluruh untuk hunian dan ruang komersial, mulai dari perencanaan desain sampai pengerjaan dan pemasangan.

Website berperan sebagai **trust builder dan business showcase**: pengunjung dapat memahami identitas NARA, melihat layanan, meninjau proyek konseptual, memahami proses kerja, lalu menghubungi perusahaan melalui WhatsApp atau formulir konsultasi.

Website MVP dibuat sebagai situs statis multi-page agar sederhana, cepat, mudah dipelihara, dan mudah di-deploy ke Vercel.

## 2. Latar belakang dan masalah

Calon pelanggan jasa interior biasanya perlu menjawab beberapa pertanyaan sebelum menghubungi penyedia jasa:

1. Apakah perusahaan menangani kebutuhan rumah dan kantor?
2. Jenis layanan apa saja yang tersedia?
3. Seperti apa pendekatan desain dan contoh hasil pekerjaan?
4. Bagaimana tahapan pengerjaan proyek?
5. Bagaimana cara memulai konsultasi?

Website harus menjawab pertanyaan ini dengan navigasi yang jelas, konten yang meyakinkan, dokumentasi visual yang kuat, dan CTA yang mudah ditemukan.

## 3. Tujuan produk

### 3.1 Tujuan utama

- Membangun kesan profesional dan meningkatkan kepercayaan calon pelanggan.
- Memperlihatkan gambaran layanan interior Residential dan Commercial.
- Menampilkan proyek-proyek konseptual dalam format portofolio yang menarik.
- Mengarahkan pengunjung untuk memulai konsultasi melalui WhatsApp.
- Menyediakan formulir konsultasi yang mengubah detail kebutuhan menjadi pesan WhatsApp terstruktur.
- Menjadi demonstrasi kualitas desain dan implementasi frontend untuk portofolio developer.

### 3.2 Indikator keberhasilan MVP

- Semua halaman utama dapat dibuka tanpa broken link.
- Pengunjung dapat menemukan informasi layanan dan proyek dengan maksimal beberapa langkah navigasi.
- Pengunjung dapat berpindah antara Bahasa Indonesia dan English pada halaman yang setara.
- Filter Residential / Commercial / All pada halaman proyek bekerja.
- Halaman detail proyek menampilkan informasi dan galeri yang konsisten.
- Form konsultasi memvalidasi input dan menghasilkan pesan WhatsApp yang terformat.
- Layout nyaman digunakan pada mobile, tablet, dan desktop.
- Build produksi berhasil dan deployment Vercel aktif.
- Tidak ada klaim perusahaan, testimoni, angka pengalaman, atau proyek klien nyata yang direkayasa.

## 4. Target pengguna

### Persona A — Pemilik rumah

Mencari jasa desain, renovasi, custom furniture, kitchen set, atau pengerjaan interior rumah. Membutuhkan inspirasi visual, gambaran layanan, dan cara konsultasi yang mudah.

### Persona B — Pemilik atau pengelola bisnis

Mencari jasa interior kantor atau ruang komersial. Membutuhkan informasi layanan yang jelas, pendekatan pengerjaan, serta contoh proyek ruang kerja.

### Persona C — Pengunjung portofolio developer

Menilai kemampuan developer dalam membangun website bisnis yang terstruktur, responsif, bilingual, memiliki visual identity konsisten, dan memiliki alur konversi yang jelas.

## 5. Positioning dan brand identity

| Elemen | Keputusan |
|---|---|
| Brand | NARA Living & Space |
| Tagline | Thoughtful Spaces for Living & Working. |
| Positioning | Mid-range / Professional |
| Target pasar | Residential & Commercial |
| Cakupan | Desain, design & build, renovasi, custom furniture, pemasangan |
| Brand personality | Warm Professional |
| Design direction | Warm Contemporary / Japandi |
| Experience | Balanced — elegant dan interactive secukupnya |
| Logo | Minimalist Wordmark |
| Logo typography | Refined Hybrid — serif untuk NARA, sans-serif spaced untuk LIVING & SPACE |

### 5.1 Color tokens

| Token | Hex | Penggunaan |
|---|---|---|
| Ivory | `#F5F1E9` | Background utama |
| Sand | `#D8C8B4` | Section alternatif, permukaan lembut |
| Walnut | `#6B5142` | Brand, tombol utama, aksen |
| Sage | `#87917D` | Aksen pendukung |
| Charcoal | `#292824` | Teks utama, kontras |

Proporsi awal yang disarankan: Ivory 50%, Sand 20%, Charcoal 15%, Walnut 10%, Sage 5%. Proporsi ini merupakan panduan, bukan batas yang kaku.

### 5.2 Typography

- **Cormorant Garamond:** display, heading, dan headline editorial.
- **DM Sans:** body copy, navigasi, tombol, form, metadata, dan elemen UI.
- Logo wordmark memakai pendekatan refined hybrid yang konsisten dengan dua karakter tipografi tersebut.

### 5.3 Prinsip visual

- Foto interior menjadi elemen visual utama.
- Gunakan whitespace yang cukup dan grid yang konsisten.
- Hindari tampilan template generik, terlalu banyak card seragam, gradient dekoratif yang tidak relevan, atau animasi berlebihan.
- Motion bersifat subtle dan tidak mengganggu aksesibilitas.
- Gunakan foto berlisensi, aset buatan sendiri, atau visual konseptual yang memang boleh digunakan. Jangan mengambil gambar portofolio studio lain tanpa izin.

## 6. Ruang lingkup MVP

### 6.1 Halaman dan rute

Bahasa Indonesia menjadi default tanpa prefix; English menggunakan prefix `/en/`.

| Halaman | Bahasa Indonesia | English |
|---|---|---|
| Home | `/` | `/en/` |
| About | `/about/` | `/en/about/` |
| Services | `/services/` | `/en/services/` |
| Portfolio listing | `/projects/` | `/en/projects/` |
| Project detail | `/projects/[slug]/` | `/en/projects/[slug]/` |
| Our Process | `/process/` | `/en/process/` |
| Contact | `/contact/` | `/en/contact/` |

**Testimonials:** jangan membuat halaman atau kutipan testimoni fiktif. Untuk MVP, tampilkan bagian “Why NARA” dan “Our Process” sebagai materi kepercayaan. Halaman testimonials dapat ditambahkan setelah ada testimoni autentik dan izin publikasi.

### 6.2 Homepage sections

Urutan awal:

1. Navigation bar — wordmark, menu, language switcher ID/EN, CTA.
2. Hero — full-width editorial photography, headline, subheadline customer-oriented, CTA utama dan sekunder.
3. About NARA — pengenalan dan filosofi.
4. Services — ringkasan layanan utama.
5. Featured Projects — proyek Residential dan Commercial pilihan.
6. Why Choose NARA — prinsip desain, fungsionalitas, detail, dan alur design & build; hindari klaim yang belum terbukti.
7. Our Process — ringkasan tahapan kerja.
8. Consultation CTA — WhatsApp dan formulir.
9. Footer — navigasi, layanan, kontak, media sosial bila data tersedia, dan catatan demo konseptual.

### 6.3 Copywriting hero yang disepakati

**ID**

- Eyebrow: `INTERIOR DESIGN & BUILD`
- Headline: `Merancang Ruang. Mewujudkan Kenyamanan.`
- Subheadline (customer-oriented): `Kami merancang ruang yang selaras dengan kebutuhan, karakter, dan aktivitas Anda—menghadirkan keseimbangan antara estetika, kenyamanan, dan fungsi.`
- Primary CTA: `Konsultasikan Proyek`
- Secondary CTA: `Lihat Portofolio`

**EN**

- Eyebrow: `INTERIOR DESIGN & BUILD`
- Headline: `Designed with Purpose. Crafted with Care.`
- Subheadline: `We design spaces around your needs, character, and everyday routines—bringing together aesthetics, comfort, and functionality.`
- Primary CTA: `Discuss Your Project`
- Secondary CTA: `Explore Projects`

Tagline resmi brand tetap `Thoughtful Spaces for Living & Working.` dan tidak perlu diulang sebagai headline utama.

### 6.4 Layanan yang ditampilkan

- Residential Interior Design
- Commercial / Office Interior Design
- Interior Design & Build
- Renovation
- Custom Furniture

### 6.5 Portfolio MVP

- Kategori: All, Residential, Commercial.
- Filter berjalan di client-side karena jumlah data MVP kecil.
- Setiap kartu proyek membuka halaman detail.
- Mulai dengan sekitar 6 proyek konseptual: 3 Residential dan 3 Commercial.
- Data proyek minimal: slug, title, category, location label (bila fiktif harus jelas konseptual), concept summary, design style, room type, material palette, hero image, gallery, dan localized copy.
- Setiap proyek harus diberi label **Concept Project** atau **Concept Visualization**.
- Jangan menulis nama klien, alamat proyek, biaya riil, testimoni, atau hasil bisnis seolah-olah fakta nyata.

### 6.6 Consultation form dan WhatsApp

Sediakan dua jalur:

1. Tombol WhatsApp langsung dengan pesan pembuka.
2. Form konsultasi yang memvalidasi input di browser, menyusun detail menjadi pesan, lalu membuka tautan WhatsApp dengan pesan terisi.

Field yang disarankan:

- Nama (wajib)
- Nomor WhatsApp pengunjung (wajib)
- Jenis proyek: Residential / Commercial (wajib)
- Kebutuhan layanan (wajib)
- Jenis ruang (opsional)
- Lokasi proyek (wajib)
- Estimasi anggaran (opsional)
- Deskripsi kebutuhan (wajib)

**Batasan penting:** MVP tidak menyimpan atau mengirim data ke database. Nomor WhatsApp NARA harus dimasukkan ke konfigurasi sebelum website dipublikasikan. Jangan mengklaim form tersimpan di server. Beri pesan yang jelas bila nomor WhatsApp belum dikonfigurasi.

## 7. Fitur fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-01 | Semua halaman utama dapat dinavigasi melalui header/footer | Must |
| FR-02 | Website menyediakan ID dan EN dengan ID sebagai default | Must |
| FR-03 | Language switch mempertahankan halaman yang setara bila tersedia | Must |
| FR-04 | Portfolio dapat difilter All / Residential / Commercial | Must |
| FR-05 | Kartu proyek membuka detail proyek | Must |
| FR-06 | Project detail menampilkan ringkasan dan galeri gambar | Must |
| FR-07 | CTA WhatsApp menghasilkan deep link dengan pesan pembuka | Must |
| FR-08 | Form konsultasi memiliki validasi client-side | Must |
| FR-09 | Form mengubah input menjadi pesan WhatsApp terformat | Must |
| FR-10 | Layout responsif pada mobile, tablet, desktop | Must |
| FR-11 | Setiap halaman memiliki title, description, canonical, dan OG metadata | Must |
| FR-12 | Ada sitemap dan robots.txt | Should |
| FR-13 | Ada alt text yang bermakna untuk gambar konten | Must |
| FR-14 | Animasi menghormati `prefers-reduced-motion` | Must |
| FR-15 | Ada halaman 404 yang konsisten dengan brand | Should |

## 8. Non-functional requirements

### Performance

- Gunakan Astro untuk memaksimalkan output HTML statis dan meminimalkan JavaScript client-side.
- Optimalkan gambar: gunakan WebP/AVIF bila sesuai, ukuran responsif, dimensi eksplisit, dan lazy loading untuk gambar non-hero.
- Hindari library besar untuk interaksi sederhana.
- Targetkan Core Web Vitals yang baik; verifikasi dengan Lighthouse/PageSpeed sebelum rilis.

### Accessibility

- Semantic HTML dan struktur heading yang benar.
- Kontras teks dan tombol yang memadai.
- Navigasi keyboard dan focus state terlihat.
- Label input terhubung dengan field; error ditampilkan dengan jelas.
- Gunakan alt text untuk gambar yang memiliki makna; dekoratif memakai alt kosong.
- Sediakan dukungan reduced motion.

### SEO dan sharing

- Metadata per halaman dan per bahasa.
- Canonical URL dan hreflang yang sesuai.
- Open Graph/Twitter card metadata.
- Sitemap XML dan robots.txt.
- URL slug konsisten, readable, dan tidak bergantung pada query parameter untuk halaman konten.

### Maintainability

- TypeScript strict sejauh memungkinkan.
- Konten proyek dan terjemahan dipisahkan dari komponen UI.
- Komponen reusable untuk header, footer, CTA, project card, section heading, dan form.
- Jangan membuat abstraction generik berlebihan untuk website kecil.

## 9. Teknologi dan arsitektur yang direkomendasikan

| Area | Keputusan |
|---|---|
| Framework | Astro (rilis stabil saat implementasi) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Rendering | Static Site Generation (`output: 'static'`) |
| Hosting | Vercel |
| Content | File lokal / Astro content collections atau typed data |
| Forms | Client-side validation → WhatsApp deep link |
| Database | Tidak digunakan di MVP |
| CMS | Tidak digunakan di MVP |
| UI framework | Tidak perlu React/Vue kecuali kebutuhan interaksi membenarkannya |

Astro dipilih karena website ini dominan konten, foto, dan halaman statis. Dokumentasi Astro menyebut situs statis adalah mode default dan dapat di-deploy ke Vercel tanpa adapter. Tailwind CSS 4 dapat ditambahkan melalui `npx astro add tailwind` pada versi Astro yang mendukung integrasi Vite plugin tersebut.

Referensi resmi:

- Astro deploy to Vercel: https://docs.astro.build/en/guides/deploy/vercel/
- Astro Tailwind styling: https://docs.astro.build/en/guides/styling/
- Astro i18n routing: https://docs.astro.build/en/guides/internationalization/

### 9.1 Struktur folder awal yang disarankan

```text
nara-living-space/
├── .agents/
│   └── skills/
├── public/
│   ├── fonts/
│   ├── images/
│   │   ├── projects/
│   │   └── brand/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── projects/
│   │   └── forms/
│   ├── content/
│   │   └── projects/
│   ├── data/
│   │   ├── navigation.ts
│   │   ├── services.ts
│   │   └── translations.ts
│   ├── layouts/
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── services.astro
│   │   ├── projects/
│   │   ├── process.astro
│   │   ├── contact.astro
│   │   └── en/
│   ├── styles/
│   │   └── global.css
│   └── utils/
│       └── whatsapp.ts
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── AGENTS.md
└── README.md
```

Struktur final boleh disesuaikan saat scaffold, tetapi pemisahan content, data, components, dan pages harus dipertahankan.

## 10. Batasan / out of scope MVP

- Admin dashboard atau CMS.
- Login dan autentikasi.
- Database dan backend API.
- Penyimpanan inquiry di server.
- Booking kalender atau penjadwalan konsultasi.
- Pembayaran online, invoice, atau e-commerce.
- Kalkulator estimasi harga yang mengikat.
- Live chat selain WhatsApp.
- Blog dan sistem artikel.
- Multi-cabang atau multi-tenant.
- Testimoni rekaan, logo klien fiktif yang diklaim nyata, penghargaan, sertifikasi, angka pengalaman, dan klaim keberhasilan yang tidak dapat dibuktikan.

## 11. Acceptance criteria MVP

MVP dapat dianggap selesai bila:

1. Halaman ID dan EN untuk seluruh halaman inti tersedia dan saling terhubung.
2. Navigasi desktop dan mobile bekerja dengan keyboard dan pointer.
3. Language switch mengarah ke halaman setara atau fallback yang jelas.
4. Portfolio filter menampilkan proyek sesuai kategori dan memiliki empty state bila diperlukan.
5. Semua kartu proyek membuka detail yang benar.
6. Semua gambar memiliki ukuran, format, dan alt text yang sesuai.
7. Form menunjukkan error untuk field wajib yang tidak valid.
8. Submit form menghasilkan pesan WhatsApp yang mencakup input utama dengan URL encoding benar.
9. Tombol WhatsApp langsung menggunakan nomor konfigurasi dan tidak mengarah ke nomor placeholder.
10. Metadata, canonical, hreflang, sitemap, robots, dan 404 diperiksa.
11. Tidak ada horizontal overflow pada lebar mobile umum.
12. `npm run build` berhasil.
13. Deployment Vercel berhasil dan semua rute static dapat dibuka langsung melalui URL.
14. Tidak ada konten yang menyesatkan pengunjung mengenai status NARA sebagai brand konseptual.

## 12. Tahapan pengerjaan

### Phase 1 — Foundation

- Scaffold Astro + TypeScript.
- Tambahkan Tailwind CSS 4.
- Definisikan design tokens, global typography, base layout, dan route structure.
- Siapkan bilingual content mapping.

### Phase 2 — Core layout & homepage

- Header, mobile navigation, footer.
- Hero full-width editorial.
- About, service overview, featured projects, why NARA, process, CTA.

### Phase 3 — Content pages

- About, Services, Projects listing, Project detail, Process, Contact.
- Siapkan konsep 6 proyek.

### Phase 4 — Interaction

- Language switcher.
- Project category filters.
- WhatsApp CTA dan consultation form.
- Micro-interaction dengan reduced-motion support.

### Phase 5 — Quality & deployment

- Responsive QA, accessibility, SEO, image optimization.
- Build check.
- Connect Git repository to Vercel.
- Test production deployment dan direct routes.

## 13. Keputusan yang masih perlu diisi saat implementasi

- Nomor WhatsApp resmi yang akan dipakai pada demo / deployment.
- Email, alamat, jam operasional, dan akun media sosial (gunakan placeholder yang jelas sampai ada data).
- Sumber final foto atau visual konseptual setiap proyek.
- Apakah form tetap hanya menghasilkan WhatsApp message atau memakai layanan form eksternal di tahap lanjutan.
- Domain final dan konfigurasi analytics (opsional).

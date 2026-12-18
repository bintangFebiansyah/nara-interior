# Global Instructions — NARA Living & Space

Gunakan dokumen ini sebagai konteks bersama untuk semua prompt Phase 2–5. Setiap prompt fase juga mengulang constraint penting agar dapat dipakai secara mandiri.

## Model dan operating mode

- Model target: **Gemini 4 Hydrogen** (`gemini-4-hydrogen`).
- Thinking level yang disarankan: **HIGH**. Gunakan **XHIGH** hanya untuk debugging yang sulit, konflik arsitektur, atau analisis perubahan lintas banyak file.
- Bertindak sebagai senior frontend engineer, UI/UX designer, accessibility-minded developer, dan QA engineer.
- Kerjakan langsung pada repository yang sedang terbuka. Jangan membuat proyek Astro baru atau mengganti framework.
- Gunakan file tools, terminal, browser, dan screenshot tools yang tersedia di lingkungan agent. Jika sebuah tool tidak tersedia, lakukan alternatif yang tersedia dan jelaskan keterbatasannya.

## Wajib dibaca sebelum coding

1. `AGENTS.md`
2. `PRD-MVP.md`
3. `APP-FLOW.md`
4. `PHASE-1-STATUS.md` (jika tersedia)
5. Skill lokal yang relevan:
   - `.agents/skills/nara-brand-system/SKILL.md`
   - `.agents/skills/astro-static-site/SKILL.md`
   - `.agents/skills/web-quality-audit/SKILL.md`
6. File komponen, layout, konfigurasi, dan halaman yang akan disentuh.

Jangan hanya mengandalkan ringkasan dari prompt. Jika ada konflik, urutan prioritasnya adalah: keputusan eksplisit yang disepakati pengguna dalam percakapan > `PRD-MVP.md` yang terbaru > `AGENTS.md` > `APP-FLOW.md` > asumsi implementasi agent. Laporkan konflik yang belum dapat diselesaikan.

## Konteks produk yang tidak boleh berubah

NARA Living & Space adalah **brand fiktif/konseptual** untuk demonstrasi portofolio website bisnis interior. Website harus membantu calon pelanggan memahami layanan interior residential dan commercial, menilai pendekatan desain, melihat concept projects, dan memulai konsultasi.

- Brand: **NARA Living & Space**
- Tagline: **Thoughtful Spaces for Living & Working.**
- Positioning: **Mid-range / Professional**
- Target: **Residential & Commercial**
- Personality: **Warm Professional**
- Visual direction: **Warm Contemporary / Japandi**
- Logo: **Minimalist Wordmark**, tipografi **Refined Hybrid**
- Experience: **Balanced** — elegan, hangat, dengan interaksi yang secukupnya
- Homepage hero: **Full-width Editorial**
- Bahasa default: **Bahasa Indonesia**
- Bahasa alternatif: **English**, dengan prefix route `/en/`
- Headline ID: **Merancang Ruang. Mewujudkan Kenyamanan.**
- Headline EN: **Designed with Purpose. Crafted with Care.**
- Subheadline ID: **Kami merancang ruang yang selaras dengan kebutuhan, karakter, dan aktivitas Anda—menghadirkan keseimbangan antara estetika, kenyamanan, dan fungsi.**
- Subheadline EN: **We design spaces around your needs, character, and everyday routines—bringing together aesthetics, comfort, and functionality.**
- CTA ID: **Konsultasikan Proyek** / **Lihat Portofolio**
- CTA EN: **Discuss Your Project** / **Explore Projects**

### Design tokens

- Ivory: `#F5F1E9`
- Sand: `#D8C8B4`
- Walnut: `#6B5142`
- Sage: `#87917D`
- Charcoal: `#292824`
- Display / heading: **Cormorant Garamond**
- Body / UI: **DM Sans**

Jangan mengganti palette, typography, brand tone, maupun headline yang sudah disepakati tanpa kebutuhan nyata dan penjelasan. Gunakan token yang sudah tersedia; jangan menaburkan warna hardcoded baru jika token yang ada sudah sesuai.

## Integrity dan fakta

- Tandai setiap contoh pekerjaan sebagai **Concept Project** atau **Concept Visualization**.
- Jangan mengarang klien, alamat proyek, nomor telepon, email, lokasi proyek aktual, sertifikasi, penghargaan, jumlah proyek selesai, tahun pengalaman, biaya aktual, testimoni, atau hasil bisnis.
- Jangan menyajikan visual AI/stock sebagai foto proyek nyata.
- Jangan memakai foto Pinterest, situs studio lain, atau gambar berhak cipta tanpa lisensi yang dapat diverifikasi.
- Gunakan aset lokal yang tersedia. Jika image-generation tool tersedia, agent boleh membuat visual konseptual original dan menyimpannya di `public/images/`, dengan nama file deskriptif. Jika tidak tersedia, gunakan aset konseptual yang telah ada atau placeholder lokal yang jelas; jangan menebak URL gambar eksternal.
- Data kontak yang belum diberikan harus tetap menjadi placeholder konfigurasi. Jangan mengaktifkan nomor dummy.

## Stack dan batasan teknis

- Astro + TypeScript + Tailwind CSS 4.
- Static output / SSG.
- Target hosting: Vercel.
- Hindari Vercel adapter dan SSR untuk MVP.
- Jangan tambahkan React, Vue, database, CMS, backend API, autentikasi, atau dependency besar tanpa kebutuhan yang benar-benar mendesak dan persetujuan pengguna.
- Pertahankan struktur yang ada dan lakukan perubahan secara bertahap.
- Periksa versi Node dari `.nvmrc` dan `package.json` sebelum install/build. Jangan menurunkan batas versi Node untuk memaksa build.
- Gunakan dokumentasi resmi terbaru bila perlu mengambil keputusan berdasarkan versi Astro, Tailwind, atau Vercel.

## Cara bekerja

1. Mulai dengan audit repository dan status Git (jika Git tersedia). Jangan menghapus perubahan pengguna yang belum di-commit.
2. Buat rencana kerja singkat dan identifikasi file yang akan disentuh.
3. Implementasikan hanya scope fase yang diminta. Jangan mengerjakan fase berikutnya lebih awal.
4. Jaga komponen sederhana, bertipe, dan reusable saat pola memang berulang. Hindari overengineering.
5. Pertahankan aksesibilitas: semantic HTML, keyboard support, focus visible, label, alt text, kontras, reduced motion.
6. Pastikan konten ID dan EN sepadan dan tidak ada bahasa yang tertinggal.
7. Setelah coding, jalankan `npm run check` dan `npm run build` bila runtime mendukung. Perbaiki error yang disebabkan perubahan sendiri.
8. Jika browser automation tersedia, uji halaman pada desktop dan mobile. Jika tidak, jangan mengklaim visual/browser QA sudah dilakukan.
9. Jangan mengklaim build, test, link, atau deployment berhasil kecuali benar-benar dijalankan dan hasilnya terkonfirmasi.
10. Jangan melakukan commit, push, membuat proyek Vercel, mengubah DNS, atau merilis production tanpa instruksi eksplisit pengguna.

## Format laporan akhir setiap fase

Laporkan secara ringkas:

1. Ringkasan implementasi.
2. File utama yang dibuat/diubah.
3. Fitur/halaman yang sudah selesai.
4. Perintah verifikasi yang benar-benar dijalankan dan hasil aktualnya.
5. Hal yang belum selesai, asumsi, placeholder, dan risiko.
6. Langkah yang tepat untuk memulai fase berikutnya.

Jangan lanjut otomatis ke fase berikutnya. Tunggu prompt fase yang sesuai.

# AGENTS.md — NARA Living & Space

Panduan kerja untuk AI coding agents dan developer yang mengerjakan website NARA Living & Space.

## 1. Project mission

Bangun website company profile dan portofolio konseptual untuk NARA Living & Space. Website harus membangun kepercayaan, menjelaskan layanan interior Residential dan Commercial, menampilkan proyek konseptual, dan mengarahkan pengunjung ke konsultasi WhatsApp.

Baca `PRD-MVP.md` dan `APP-FLOW.md` sebelum mengubah struktur atau menambah fitur.

## 2. Non-negotiable brand rules

- Brand: **NARA Living & Space**.
- Tagline: **Thoughtful Spaces for Living & Working.**
- Positioning: Mid-range / Professional.
- Personality: Warm Professional.
- Visual direction: Warm Contemporary / Japandi.
- Logo: Minimalist Wordmark, Refined Hybrid.
- ID adalah bahasa default; EN adalah alternatif.
- Warna brand:
  - Ivory `#F5F1E9`
  - Sand `#D8C8B4`
  - Walnut `#6B5142`
  - Sage `#87917D`
  - Charcoal `#292824`
- Font:
  - Cormorant Garamond untuk display dan heading.
  - DM Sans untuk body dan UI.

Jangan mengganti palette atau font tanpa alasan desain yang kuat dan persetujuan eksplisit.

## 3. Product and content integrity

NARA adalah brand fiktif untuk demonstrasi portofolio.

- Tandai semua proyek sebagai **Concept Project** atau **Concept Visualization**.
- Jangan mengarang testimoni, klien, alamat proyek, sertifikasi, penghargaan, jumlah proyek, jumlah tahun pengalaman, angka hasil, atau klaim bisnis.
- Jangan membuat logo brand lain seolah-olah klien NARA.
- Gunakan placeholder yang jelas untuk nomor WhatsApp, email, alamat, dan social media yang belum diberikan.
- Jangan menampilkan nomor dummy sebagai kontak aktif.
- Jangan mengunduh atau memakai foto studio/desainer lain tanpa izin atau lisensi yang sesuai.
- Pastikan seluruh konten tersedia dalam Bahasa Indonesia dan English, atau berikan fallback yang disengaja dan jelas.

## 4. Technical rules

- Gunakan Astro + TypeScript + Tailwind CSS 4.
- Pertahankan static output untuk MVP; jangan menambahkan SSR adapter tanpa kebutuhan yang disetujui.
- Vercel adalah target deployment.
- Gunakan Astro components untuk konten statis; tambahkan client-side JavaScript hanya untuk interaksi yang membutuhkan state.
- Hindari React/Vue atau UI framework tambahan kecuali ada alasan teknis dan manfaat yang jelas.
- Pisahkan content/data dari presentational components.
- Gunakan TypeScript types untuk data proyek, layanan, navigasi, dan terjemahan.
- Jangan menambahkan database, API, auth, CMS, atau package besar di luar scope MVP.
- Jangan hardcode data kontak pada banyak komponen; gunakan satu file konfigurasi.

## 5. Code quality

- Pilih solusi paling sederhana yang memenuhi kebutuhan.
- Hindari premature abstraction dan overengineering.
- Gunakan komponen reusable jika pola benar-benar berulang.
- Nama file, variabel, dan komponen harus deskriptif.
- Pertahankan semantic HTML.
- Jangan meninggalkan dead code, console errors, atau broken links.
- Jangan menonaktifkan lint/type checking untuk menghindari error.
- Jangan mengubah dependency atau versi utama tanpa memeriksa kompatibilitas dan dampaknya.

## 6. Design and UX rules

- Desain harus editorial, hangat, bersih, berkarakter, dan tidak terlihat seperti template generik.
- Foto interior menjadi fokus; hindari card grid yang monoton pada seluruh halaman.
- Gunakan whitespace, alignment, dan hierarchy yang konsisten.
- CTA utama jelas; CTA sekunder tidak boleh bersaing secara visual.
- Animasi subtle dan purposeful. Hindari parallax berat, autoplay video yang mengganggu, dan motion berlebihan.
- Hormati `prefers-reduced-motion`.
- Pastikan mobile experience dirancang, bukan sekadar mengecilkan desktop.
- Perhatikan hover, focus, active, disabled, loading, validation, dan empty states.

## 7. Accessibility and SEO

- Gunakan heading hierarchy yang logis.
- Semua kontrol interaktif harus dapat digunakan dengan keyboard.
- Focus state harus terlihat.
- Form memiliki label, validasi, dan pesan error yang dapat dipahami.
- Gambar konten memiliki alt text yang mendeskripsikan gambar secara singkat; gambar dekoratif gunakan alt kosong.
- Setiap halaman memiliki title dan meta description unik.
- Sediakan canonical dan hreflang ID/EN yang benar.
- Gunakan Open Graph metadata, sitemap, dan robots.txt.
- Pastikan kontras teks dan tombol cukup.

## 8. Image and asset rules

- Optimalkan ukuran dan format gambar.
- Tetapkan `width` dan `height` atau aspect ratio untuk mencegah layout shift.
- Hero image dapat dimuat lebih awal; gambar di bawah fold gunakan lazy loading.
- Jangan memakai URL gambar acak dari hasil pencarian sebagai aset produksi.
- Simpan informasi sumber/lisensi aset pada catatan aset jika memakai foto pihak ketiga.

## 9. Contact form rules

- MVP tidak mempunyai backend atau database.
- Validasi field wajib pada browser.
- Encode isi pesan sebelum membuat WhatsApp deep link.
- Gunakan nomor WhatsApp dari satu konfigurasi.
- Bila nomor belum diset, tampilkan status konfigurasi yang jelas dan jangan membuat link ke nomor palsu.
- Jelaskan bahwa data dikirim dengan membuka WhatsApp, bukan disimpan ke server.

## 10. Workflow expected from agent

Sebelum coding:

1. Baca PRD dan alur aplikasi.
2. Periksa struktur file dan dependency yang sudah ada.
3. Pecah pekerjaan menjadi langkah kecil yang dapat diverifikasi.
4. Jangan membangun fitur di luar MVP tanpa menyebutkan alasan dan dampaknya.

Saat coding:

1. Implementasikan satu kelompok perubahan pada satu waktu.
2. Gunakan design tokens, bukan nilai warna acak.
3. Pastikan kedua bahasa diperbarui saat mengubah copy.
4. Tambahkan atau perbarui tipe data jika bentuk content berubah.
5. Jangan mengubah konten konseptual menjadi klaim nyata.

Setelah coding:

1. Jalankan type check / lint bila tersedia.
2. Jalankan `npm run build`.
3. Periksa halaman pada desktop dan mobile.
4. Uji navigasi, bahasa, filter proyek, form, dan WhatsApp links.
5. Laporkan file yang berubah, test yang dijalankan, dan hal yang belum diverifikasi.

## 11. Definition of done

Sebuah task dianggap selesai jika:

- Perilaku sesuai PRD.
- Tampilan konsisten dengan brand.
- ID dan EN tidak tertinggal.
- Mobile dan keyboard navigation berfungsi.
- Tidak ada error build atau broken internal route.
- Tidak ada data atau klaim fiktif yang disajikan sebagai fakta.
- Hasil verifikasi dilaporkan dengan jujur.

## 12. Skills

Skill lokal proyek tersedia di `.agents/skills/`:

- `nara-brand-system` — brand, tone, visual consistency, dan content integrity.
- `astro-static-site` — pola implementasi Astro static multi-page.
- `web-quality-audit` — checklist visual, responsive, accessibility, SEO, dan release QA.

Skill komunitas GitHub yang direkomendasikan dicatat di `SKILLS-RECOMMENDATION.md`. Jangan memasang semua skill sekaligus; pilih berdasarkan task agar instruksi tidak tumpang tindih.

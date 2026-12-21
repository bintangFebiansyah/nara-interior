# Prompt — Pre-Phase 5: UI Refinement & Demo Content

> **Tujuan:** Melakukan perbaikan terarah pada website NARA Living & Space setelah Phase 4 dan sebelum memulai Phase 5 (Quality Assurance & Vercel Deployment).
>
> **Penting:** Kerjakan hanya ruang lingkup pada prompt ini. Jangan mulai Phase 5, jangan melakukan deployment, dan jangan menambahkan fitur baru di luar permintaan.

---

## Instruksi untuk AI Agent

Kamu bertindak sebagai Senior Frontend Engineer sekaligus UI Quality Engineer. Project ini adalah website portofolio konseptual **NARA Living & Space**, dibangun menggunakan Astro, TypeScript, dan Tailwind CSS 4, dengan deployment target Vercel.

Sebelum mengubah kode:

1. Baca `AGENTS.md` di root repository.
2. Baca `PRD-MVP.md`, `APP-FLOW.md`, dan instruksi global agent yang tersedia.
3. Baca skill lokal yang relevan di `.agents/skills/`, terutama `nara-brand-system`, `astro-static-site`, dan `web-quality-audit`.
4. Periksa implementasi aktual pada komponen button/CTA, konfigurasi kontak, halaman Contact, serta footer. Jangan menebak nama file atau struktur yang belum diperiksa.
5. Periksa `git status` dan pertahankan seluruh perubahan pengguna yang belum di-commit. Jangan melakukan reset, clean, atau menimpa perubahan yang tidak terkait.

Jika instruksi dalam prompt ini berbeda dengan implementasi aktual, pertahankan arsitektur yang sudah digunakan selama tidak bertentangan dengan requirement di bawah. Jangan mengganti framework atau menambahkan dependency hanya untuk menyelesaikan tugas ini.

## Konteks brand yang harus dipertahankan

- Brand: NARA Living & Space.
- Tagline: **Thoughtful Spaces for Living & Working.**
- Positioning: Mid-range / Professional.
- Brand personality: Warm Professional.
- Visual direction: Warm Contemporary / Japandi.
- Logo: Minimalist Wordmark, refined hybrid.
- Bahasa: Bilingual; Bahasa Indonesia adalah default, English adalah alternatif.
- Color tokens:
  - Ivory: `#F5F1E9`
  - Sand: `#D8C8B4`
  - Walnut: `#6B5142`
  - Sage: `#87917D`
  - Charcoal: `#292824`
- Typography: Cormorant Garamond untuk display/heading dan DM Sans untuk body/interface.

Gunakan token atau CSS variable yang sudah tersedia. Hindari hardcode warna baru apabila token brand yang sesuai sudah ada.

---

# Task 1 — Perbaiki kontras teks seluruh tombol

## Masalah yang terlihat

Pada Hero Section dengan background gelap, tombol primary memiliki background ivory/sand yang terang tetapi teksnya juga putih/terlalu terang. Akibatnya label tombol hampir tidak terbaca pada kondisi default sebelum hover. Masalah ini terlihat pada tombol **Konsultasikan Proyek**. Jangan hanya memperbaiki screenshot atau hover state.

## Requirement

1. Audit seluruh komponen dan pemakaian button/CTA di website, bukan hanya tombol pada Hero.
2. Pastikan setiap tombol mempunyai foreground/background yang kontras pada state:
   - default/normal (wajib diperbaiki terlebih dahulu),
   - hover,
   - focus-visible/keyboard,
   - active/pressed,
   - disabled (jika ada).
3. Untuk tombol terang di atas section gelap, gunakan teks gelap yang terbaca, misalnya Charcoal `#292824` atau Walnut yang sudah diuji kontrasnya, bukan teks putih.
4. Untuk tombol Walnut di atas section terang, gunakan teks Ivory `#F5F1E9` atau warna terang yang kontras.
5. Untuk tombol secondary/outline di atas background gelap, pertahankan teks terang dan border yang cukup terlihat. Di atas background terang, gunakan teks gelap dan border yang sesuai.
6. Periksa class utility yang mungkin menimpa warna, seperti `text-white`, `text-primary`, opacity, group-hover, atau class hover-only. Pastikan warna teks tidak bergantung pada hover agar baru terlihat setelah pointer diarahkan.
7. Jangan mengubah label, ukuran, posisi, atau hierarki CTA kecuali diperlukan untuk memperbaiki kontras.
8. Jangan membuat seluruh tombol menggunakan satu warna jika konteks background berbeda. Gunakan variant/class yang konsisten dan sesuai konteks.
9. Pastikan focus indicator tetap terlihat dan tidak dihapus.
10. Targetkan WCAG 2.2 AA untuk teks tombol normal (rasio kontras minimal 4.5:1). Verifikasi kombinasi warna aktual dengan alat/perhitungan kontras, jangan hanya memperkirakan.

### Ekspektasi spesifik Hero

- Primary CTA: background Ivory atau Sand; label harus Charcoal/Walnut gelap yang memenuhi kontras.
- Secondary CTA: transparan/outline; label terang di atas background Charcoal.
- Kedua label terlihat jelas sejak halaman pertama kali dirender, tanpa hover.

---

# Task 2 — Isi informasi kontak menggunakan data dummy yang aman

## Masalah yang terlihat

Pada halaman Contact, terdapat panel konfigurasi yang menampilkan teks berulang seperti **“Belum dikonfigurasi untuk mode demo”** untuk WhatsApp, email, alamat studio, jam operasional, dan media sosial. Untuk kebutuhan showcase, panel ini harus berisi contoh informasi perusahaan yang lebih meyakinkan dan terstruktur.

## Data simulasi yang digunakan

Gunakan satu sumber data terpusat (ikuti pola data/config yang sudah ada; jangan membuat duplikasi data di banyak komponen):

| Field | Nilai demo |
|---|---|
| WhatsApp | `+62 000-0000-0000` |
| Email | `hello@nara-demo.example` |
| Alamat | `Medan, Sumatera Utara, Indonesia` |
| Jam operasional | `Senin–Jumat, 09.00–17.00 WIB` dan `Sabtu, 09.00–14.00 WIB` |
| Instagram | `@nara.living.demo` |

Catatan keamanan dan kejujuran:

- Ini adalah data fiktif untuk demonstrasi, bukan data kontak perusahaan sungguhan.
- Pertahankan pemberitahuan yang jelas bahwa NARA merupakan brand konseptual dan informasi kontak adalah data simulasi.
- Jangan mengklaim alamat jalan, nomor telepon aktif, email aktif, akun sosial aktif, pengalaman kerja, atau identitas klien nyata.
- Nomor `+62 000-0000-0000` adalah placeholder nonaktif. **Jangan** membuat link `wa.me`, `tel:`, atau tombol WhatsApp yang mengarah ke nomor tersebut.
- Domain `.example` adalah alamat contoh. Jangan membuat link `mailto:` yang seolah-olah berfungsi untuk email tersebut.
- Handle Instagram hanya boleh ditampilkan sebagai teks demo; jangan menautkannya ke akun pihak lain atau mengarang URL profil aktif.
- Bila CTA kontak tersedia, jelaskan bahwa kanal demo belum terhubung atau arahkan ke formulir konsultasi lokal yang memang berfungsi. Jangan memberi kesan bahwa pesan terkirim ke bisnis nyata.

## Tampilan yang diharapkan

Ganti baris status konfigurasi dengan label dan nilai yang rapi, misalnya:

- NOMOR WHATSAPP — `+62 000-0000-0000` (Data demo · tidak aktif)
- EMAIL STUDIO — `hello@nara-demo.example` (Data demo)
- ALAMAT STUDIO — `Medan, Sumatera Utara, Indonesia` (Lokasi demo)
- JAM OPERASIONAL — tampilkan dua baris jadwal di atas
- MEDIA SOSIAL — `Instagram · @nara.living.demo` (Akun demo · tidak aktif)

Pertahankan transparansi demo, tetapi jangan mengulang kalimat “Belum dikonfigurasi untuk mode demo” pada setiap field.

Pastikan seluruh konten ini tersedia dalam Bahasa Indonesia dan English, mengikuti sistem bilingual yang sudah ada. Terjemahkan label dan keterangan demo dengan wajar.

---

# Task 3 — Sederhanakan footer pada tampilan mobile

## Masalah yang terlihat

Pada screenshot mobile, footer menampilkan hampir semua bagian footer desktop secara vertikal, termasuk navigasi lengkap, daftar layanan, dan informasi panjang. Hasilnya terlalu panjang dan memenuhi layar HP.

## Requirement

1. **Desktop/tablet:** pertahankan footer lengkap yang sudah ada. Jangan menghapus atau merusak kolom desktop.
2. **Mobile:** tampilkan footer versi ringkas. Prioritaskan:
   - wordmark NARA,
   - tagline singkat,
   - deskripsi maksimal satu atau dua kalimat pendek (opsional),
   - tautan inti saja: Beranda, Proyek, Kontak,
   - copyright.
3. Sembunyikan daftar layanan lengkap, navigasi sekunder yang panjang, serta blok informasi kontak berulang dari footer mobile. Informasi lengkap tetap tersedia pada halaman terkait dan footer desktop.
4. Jangan menyembunyikan informasi menggunakan teknik yang membuatnya tetap mengambil ruang kosong pada mobile.
5. Gunakan breakpoint Tailwind yang sesuai dengan pola project. Hindari duplikasi markup yang tidak perlu; bila memang memakai dua layout, pastikan hanya satu yang terlihat/terbaca pada breakpoint masing-masing.
6. Pastikan ukuran tap target tautan mobile nyaman, urutan fokus keyboard logis, dan tidak ada horizontal overflow.
7. Pastikan footer tetap selaras dengan warna Ivory/Sand, Walnut, dan tipografi NARA.
8. Jangan menambahkan accordion atau interaksi baru kecuali benar-benar diperlukan. Sasaran utama adalah footer mobile yang ringkas dan sederhana.

### Perkiraan urutan footer mobile

1. NARA wordmark + `LIVING & SPACE`
2. `Thoughtful Spaces for Living & Working.`
3. Tautan ringkas: `Beranda · Proyek · Kontak`
4. `© {tahun berjalan} NARA Living & Space. Concept portfolio.`

Versi English harus menggunakan label dan copyright copy yang sesuai.

---

# Task 4 — Regression check terbatas

Setelah tiga task selesai:

1. Periksa halaman utama dan halaman Contact dalam Bahasa Indonesia dan English.
2. Periksa minimal viewport 1440px, 768px, 390px, dan 320px.
3. Verifikasi label semua CTA tetap terbaca tanpa hover.
4. Verifikasi hover/focus/active tidak membuat teks kehilangan kontras.
5. Verifikasi data kontak demo tampil konsisten dan tidak mengarah ke kanal komunikasi aktif yang palsu.
6. Verifikasi footer desktop tetap lengkap dan footer mobile menjadi ringkas.
7. Verifikasi tidak ada horizontal scroll pada viewport mobile.
8. Jalankan script repository yang relevan, minimal `npm run check` dan `npm run build` jika environment dan dependency tersedia.
9. Jika command gagal karena dependency, Node.js, atau masalah environment, laporkan output/error yang sebenarnya. Jangan mengklaim lulus.
10. Jangan memulai SEO/performance/accessibility audit menyeluruh atau deployment; itu ruang lingkup Phase 5.

---

# Acceptance Criteria

Pekerjaan dianggap selesai hanya jika semua kondisi berikut terpenuhi:

- [ ] Label tombol primary Hero terbaca jelas pada default state tanpa hover.
- [ ] Semua button/CTA telah diperiksa pada default, hover, focus-visible, dan active state.
- [ ] Kombinasi warna teks/background tombol memenuhi WCAG AA untuk teks normal.
- [ ] Informasi Contact tidak lagi menampilkan placeholder “Belum dikonfigurasi untuk mode demo” secara berulang.
- [ ] Lima jenis informasi kontak menggunakan data dummy yang telah ditentukan.
- [ ] Data demo diberi keterangan bahwa informasi tidak aktif/fiktif.
- [ ] Tidak ada link WhatsApp, telepon, email, atau media sosial palsu yang tampak aktif.
- [ ] Footer desktop tetap lengkap seperti sebelumnya.
- [ ] Footer mobile hanya menampilkan identitas brand dan navigasi inti.
- [ ] Bahasa Indonesia dan English tetap konsisten.
- [ ] Tidak ada regresi pada layout utama dan halaman Contact.
- [ ] Hasil `npm run check` dan `npm run build` dicatat secara jujur.

---

# Batasan

- Jangan mulai Phase 5.
- Jangan deploy ke Vercel.
- Jangan mengubah stack, package manager, routing strategy, atau menambah backend/database.
- Jangan menambahkan CMS atau dashboard admin.
- Jangan mengganti foto/ilustrasi, copywriting utama, layout Hero, atau design direction kecuali perubahan kecil mutlak dibutuhkan untuk task di atas.
- Jangan menghapus fitur yang sudah selesai pada Phase 2–4.
- Jangan membuat testimoni, klien, proyek nyata, sertifikasi, angka pengalaman, atau klaim bisnis palsu.
- Jangan melakukan refactor besar yang tidak berhubungan dengan tiga perbaikan.

# Format laporan akhir agent

Setelah implementasi, laporkan:

1. **Ringkasan perubahan** untuk Task 1, Task 2, dan Task 3.
2. **Daftar file yang diubah** beserta alasan singkat.
3. **Tabel verifikasi warna tombol**: variant, background, text color, contrast ratio, dan hasil WCAG.
4. **Konfirmasi data kontak demo** serta penjelasan bahwa tautan kontak nonaktif.
5. **Perbedaan footer desktop vs mobile**.
6. **Hasil regression check** pada viewport dan bahasa yang diuji.
7. **Hasil command** `npm run check` dan `npm run build` (lulus/gagal/tidak dapat dijalankan).
8. **Known issues** yang masih tersisa.
9. Konfirmasi eksplisit: `Pre-Phase 5 refinements selesai; Phase 5 belum dimulai.`

Jangan menyatakan task selesai apabila acceptance criteria penting belum terpenuhi. Jika ada requirement yang tidak dapat dipenuhi, jelaskan kendala dan jangan menutupinya.

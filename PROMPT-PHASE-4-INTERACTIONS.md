# PROMPT — PHASE 4: INTERACTIONS & CONSULTATION FLOW

**Model:** Gemini 4 Hydrogen (`gemini-4-hydrogen`)  
**Thinking level:** HIGH (gunakan XHIGH hanya jika menemukan debugging yang sulit)  
**Repository:** `nara-living-space-starter` (repository yang sedang terbuka)

---

## Peran dan tujuan

Bertindak sebagai senior Astro/TypeScript frontend engineer dengan fokus pada progressive enhancement, aksesibilitas, dan integrasi WhatsApp yang aman. Implementasikan **Phase 4 — Interaction** sesuai PRD dan APP-FLOW.

Fase ini harus mengubah semua CTA dan kontrol interaktif menjadi perilaku nyata. Website tetap static; tidak ada backend, database, CMS, penyimpanan inquiry, atau autentikasi.

## Sebelum mengubah kode — WAJIB

1. Baca `AGENTS.md`, `PRD-MVP.md`, `APP-FLOW.md`, laporan Phase 2 dan Phase 3, dan `00-GLOBAL-AGENT-INSTRUCTIONS.md` jika tersedia.
2. Baca skill lokal:
   - `.agents/skills/nara-brand-system/SKILL.md`
   - `.agents/skills/astro-static-site/SKILL.md`
3. Baca `.agents/skills/web-quality-audit/SKILL.md` untuk checklist interaksi/accessibility.
4. Audit implementasi saat ini:
   - `src/utils/i18n.ts`
   - `src/data/` termasuk model proyek dan translation dictionaries
   - `src/components/layout/SiteHeader.astro`
   - portfolio listing serta detail project ID/EN
   - seluruh CTA dan halaman Contact ID/EN
   - `.env.example`, `src/env.d.ts`, dan `package.json`.
5. Periksa status Git dan jangan menimpa pekerjaan pengguna.
6. Buat daftar interaksi, state, empty/error state, dan route yang perlu diuji sebelum coding.

## Konteks yang harus dipertahankan

- NARA Living & Space adalah brand konseptual.
- Warm Professional; Warm Contemporary / Japandi.
- Bahasa default ID (`/`), English (`/en/`).
- Stack Astro + TypeScript + Tailwind CSS 4; static output; deploy target Vercel.
- Tidak ada backend/database/CMS/auth pada MVP.
- Contact channel resmi belum diberikan. Jangan menebak nomor WhatsApp.

Ikuti seluruh design tokens dan integrity rules dalam `AGENTS.md` dan global instructions.

## Scope Phase 4

### A. Language switcher ID/EN

Selesaikan behavior:

1. Dari route Indonesia, EN menuju route English yang setara.
2. Dari route English, ID menuju route Indonesia yang setara.
3. Pada project detail, language switch harus tetap membuka detail project yang sama dalam bahasa lain.
4. Bila halaman terjemahan setara benar-benar tidak tersedia, fallback secara eksplisit ke homepage bahasa tujuan atau halaman listing yang paling relevan. Jangan menghasilkan URL 404.
5. Gunakan satu helper/route mapping yang konsisten. Jangan membangun path dengan string manipulation yang rapuh.
6. Jangan paksa redirect otomatis berdasarkan browser locale; kedua versi harus dapat diakses langsung dan diindeks.
7. Bila persetujuan desain sebelumnya memilih bahasa manual, state/persistensi pilihan boleh dilakukan dengan cara minimal, tetapi jangan membuat localStorage mengunci pengunjung atau search crawler pada satu bahasa.

### B. Portfolio filters

Implementasikan filter client-side:

- All
- Residential
- Commercial

Kebutuhan:
- semua project terlihat secara default;
- tombol kategori mempunyai state aktif visual dan `aria-pressed` yang benar;
- filter bekerja tanpa reload penuh;
- jumlah/hasil tidak perlu dibuat-buat;
- empty state localized bila kategori kosong;
- project links tetap dapat dibuka keyboard;
- jika JavaScript gagal/tidak aktif, semua project tetap terlihat. Jangan membuat halaman kosong karena filter belum dijalankan.
- jangan menambahkan library filter besar.

Jika memungkinkan, gunakan pendekatan progressive enhancement: tampilkan semua project terlebih dahulu; aktifkan kontrol filter setelah script terpasang.

### C. WhatsApp configuration dan helper

Buat satu sumber konfigurasi terpusat. Gunakan environment variable:

```env
PUBLIC_NARA_WHATSAPP_NUMBER=
```

Aturan:
- nilai harus berupa nomor internasional dalam digit saja (untuk Indonesia, gunakan kode negara 62; jangan awali dengan `+`, spasi, atau tanda baca dalam value final);
- nomor tersebut harus berasal dari pengguna, jangan mengisi nomor contoh/fiktif;
- bila kosong/tidak valid, CTA tidak boleh membuat link `wa.me` palsu;
- tampilkan notice bilingual yang jelas bahwa kanal WhatsApp belum diaktifkan pada demo;
- jangan hardcode nomor di komponen;
- gunakan satu utility untuk validasi nomor, normalisasi, dan membangun URL WhatsApp;
- gunakan `encodeURIComponent` untuk isi pesan;
- hindari memasukkan data sensitif atau tidak diperlukan pada pesan.

Direct WhatsApp CTA:
- pesan pembuka ID/EN yang singkat dan kontekstual;
- link aktif hanya jika nomor terkonfigurasi dengan benar;
- `target` / `rel` dan perilaku buka tab baru ditangani dengan aman;
- CTA detail project boleh menambahkan nama project dan label concept, namun jangan menyiratkan project tersebut pekerjaan klien yang riil.

### D. Consultation form

Bangun form pada `/contact/` dan `/en/contact/` dengan field dari PRD:

| Field | Wajib? |
|---|---|
| Nama | Ya |
| Nomor WhatsApp pengunjung | Ya |
| Jenis proyek: Residential / Commercial | Ya |
| Layanan yang dibutuhkan | Ya |
| Jenis ruang | Tidak |
| Lokasi proyek | Ya |
| Estimasi anggaran | Tidak |
| Deskripsi kebutuhan | Ya |

Implementasikan:
- label yang terhubung dengan setiap input;
- field required dengan validasi browser/client-side;
- validasi nomor pengunjung dengan toleransi format input yang wajar, kemudian normalisasi untuk pesan;
- pesan error bilingual, spesifik per field, diumumkan dengan `aria-live`/`aria-describedby` yang tepat;
- menjaga input user bila validasi gagal;
- form tidak mengirim request server dan tidak menulis data ke database;
- saat valid, susun pesan WhatsApp terformat dan URL-encode seluruh pesannya;
- jika nomor NARA belum terkonfigurasi, cegah submit ke nomor dummy dan beri status yang mudah dipahami;
- berikan privacy note: data form tidak disimpan pada website; pesan akan dibuka di WhatsApp dan pengguna harus menekan Send sendiri;
- setelah membuka WhatsApp, jangan menampilkan klaim bahwa inquiry sudah diterima perusahaan.

Susunan pesan minimum:

```text
Halo NARA Living & Space, saya ingin berkonsultasi mengenai proyek interior.

Nama: [name]
Nomor WhatsApp: [phone]
Jenis proyek: [Residential / Commercial]
Layanan: [service]
Jenis ruang: [room, optional]
Lokasi proyek: [location]
Estimasi anggaran: [budget, optional]
Kebutuhan: [description]

Mohon informasi mengenai langkah konsultasi selanjutnya. Terima kasih.
```

Siapkan versi English dengan field labels yang setara.

### E. Navigation and micro-interactions

- Pastikan mobile navigation memiliki behavior yang sudah ditentukan di Phase 2.
- Tambahkan hover/focus/active states yang konsisten.
- Gunakan animasi ringan hanya bila menambah pemahaman/feedback.
- Hormati `prefers-reduced-motion`.
- Hindari scroll hijacking, autoplay, parallax berat, dan animasi yang menghambat interaksi.
- Gunakan semantic controls, bukan `div` clickable.

## Safety, privacy, dan scope boundaries

- Jangan menambahkan Google Forms, Formspree, email API, webhook, backend, database, analytics tracking, atau pihak ketiga pengumpul form tanpa persetujuan eksplisit.
- Jangan mengirim form secara otomatis ke nomor dummy.
- Jangan menyimpan detail inquiry di localStorage/sessionStorage.
- Jangan menampilkan data user di URL selain yang memang diperlukan untuk membuka pesan WhatsApp.
- Jangan mengklaim pesan diterima, dibaca, atau tersimpan oleh NARA. Pengunjung tetap perlu mengirim pesan melalui WhatsApp.
- Nomor WhatsApp perusahaan yang belum disediakan harus tetap kosong.

## Acceptance criteria Phase 4

1. Language switch berfungsi pada halaman utama, listing, dan project detail.
2. Language switch tidak menghasilkan broken routes untuk halaman yang tersedia.
3. Filter All/Residential/Commercial bekerja dan state aktif dapat diketahui screen reader.
4. Tanpa JS, project listing tetap memperlihatkan semua item.
5. Direct WhatsApp CTA membuat link yang benar jika nomor terkonfigurasi.
6. Jika nomor kosong/tidak valid, tidak ada link `wa.me` palsu; status demo dijelaskan dalam ID dan EN.
7. Form memiliki validasi untuk seluruh field wajib dan error dapat diakses.
8. Valid form menghasilkan pesan terformat yang di-encode dengan benar.
9. Submit tidak mengirim data ke server/database.
10. Ada privacy note yang menjelaskan handoff ke WhatsApp.
11. Tidak ada console error atau interaction yang inert.
12. Layout dan interaksi berfungsi di mobile, tablet, desktop, keyboard, dan reduced motion.

## Verifikasi

Jalankan:

```bash
npm run check
npm run build
```

Jika browser automation tersedia, uji minimal:
- switch bahasa dari homepage, listing, detail project, dan contact;
- filter All, Residential, Commercial;
- semua field wajib kosong, format telepon invalid, dan form valid;
- nomor NARA kosong, nomor NARA valid melalui environment lokal yang tidak di-commit;
- URL hasil encoding termasuk karakter `&`, `+`, tanda baca, dan aksara Bahasa Indonesia;
- keyboard navigation, screen reader labels, mobile menu, dan reduced motion.

Jangan memasukkan nomor sungguhan atau rahasia ke log. Hapus nilai uji lokal sebelum menyerahkan hasil. Jangan mengklaim integration WhatsApp live telah diuji jika belum benar-benar membuka link dari browser.

## Output akhir

Laporkan:
- interaksi yang telah aktif;
- helper/config yang dibuat;
- field dan aturan validasi form;
- bagaimana fallback bekerja ketika WhatsApp belum dikonfigurasi;
- file yang berubah;
- hasil check/build dan browser QA aktual;
- batasan yang masih tersisa.

**Berhenti setelah Phase 4. Jangan lanjut ke Phase 5.**

# NARA Living & Space — Gemini 4 Hydrogen Agent Prompts

Paket ini berisi prompt siap pakai untuk melanjutkan implementasi NARA dari Phase 2 sampai Phase 5.

## Urutan penggunaan

Gunakan satu prompt per fase, sesuai urutan:

1. `PROMPT-PHASE-2-HOMEPAGE.md`
2. `PROMPT-PHASE-3-CONTENT-PAGES.md`
3. `PROMPT-PHASE-4-INTERACTIONS.md`
4. `PROMPT-PHASE-5-QA-VERCEL.md`

`00-GLOBAL-AGENT-INSTRUCTIONS.md` adalah konteks umum dan aturan kerja. Setiap prompt fase juga memuat aturan inti supaya dapat ditempel secara mandiri. Simpan semua file paket di root repository atau folder dokumentasi; jangan memindahkan/mengganti `AGENTS.md` yang sudah ada.

## Cara menjalankan

1. Buka repository `nara-living-space-starter` di IDE / coding-agent environment.
2. Pilih model **Gemini 4 Hydrogen**. Gunakan thinking level **HIGH**; naikkan ke **XHIGH** hanya saat debugging/analisis sulit.
3. Pastikan agent memiliki akses baca/tulis repository dan terminal. Browser/screenshot tool sangat membantu untuk QA visual.
4. Tempel isi prompt untuk fase yang akan dikerjakan ke agent.
5. Biarkan agent menyelesaikan satu fase dan membaca laporan akhirnya.
6. Tinjau hasil, jalankan website lokal, dan simpan checkpoint/commit sendiri sebelum menjalankan fase berikutnya.

## Hal penting

- Jangan mengirim semua prompt sekaligus. Prompt sengaja dipisah agar setiap fase dapat ditinjau dan diperbaiki.
- `AGENTS.md`, `PRD-MVP.md`, `APP-FLOW.md`, dan local skills dalam repository adalah sumber konteks proyek utama.
- Jika ada perbedaan antara scaffold saat ini dan dokumen, agent harus mengaudit dan melaporkan sebelum melakukan perubahan berisiko.
- Fase 5 menyiapkan proyek untuk Vercel, tetapi tidak otomatis membuat deployment production, menghubungkan akun, atau mengubah DNS.

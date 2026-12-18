# Recommended Agent Skills for NARA

Tanggal pengecekan repositori dan stars: **18 Desember 2026**. Angka stars bersifat dinamis dan dapat berubah. Popularitas bukan jaminan keamanan atau kualitas; periksa `SKILL.md`, lisensi, dependensi, dan instruksi sebelum memasang.

## 1. Prinsip pemilihan

Untuk proyek ini, skill perlu membantu empat hal:

1. Menghasilkan arah visual yang khas dan konsisten dengan NARA.
2. Meningkatkan detail interaksi dan motion tanpa berlebihan.
3. Meninjau aksesibilitas dan kualitas antarmuka.
4. Memvalidasi hasil website di browser.

Jangan memasang banyak skill yang memberikan arahan desain yang sama. Satu skill desain utama dan satu skill review biasanya cukup untuk memulai.

## 2. Rekomendasi utama

| Skill / repository | Stars saat dicek (±) | Kegunaan untuk NARA | Rekomendasi |
|---|---:|---|---|
| `frontend-design` — [anthropics/skills](https://github.com/anthropics/skills) | 208.9k | Arahan visual yang disengaja, pemilihan typography, palette, layout, dan mencegah UI generik. | **Pasang** |
| `design-taste-frontend` — [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 128.5k | Art direction website, komposisi, referensi visual, real-browser check; deskripsi skill menyebut dukungan Astro dan Tailwind. | **Alternatif / tahap berikutnya** |
| `web-design-guidelines` — [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 35.9k | Audit UI berdasarkan Web Interface Guidelines, termasuk aksesibilitas, focus, dan pola antarmuka. | **Pasang** |
| `emil-design-eng` — [emilkowalski/skills](https://github.com/emilkowalski/skills) | 66.4k | Detail design engineering: hover/focus, transisi, micro-interaction, animation timing, dan polish. | **Opsional** |
| `ui-ux-pro-max` — [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 164.4k | Referensi luas untuk keputusan UI/UX lintas platform dan design system. | **Alternatif; jangan ditumpuk di awal** |
| `Superpowers` — [obra/superpowers](https://github.com/obra/superpowers) | 340k | Metodologi pengembangan berbasis skill, seperti brainstorming, planning, implementasi, dan testing. | **Opsional untuk workflow coding** |

### Rekomendasi paket minimal

Mulai dengan dua skill eksternal:

- `frontend-design` untuk memandu pembuatan tampilan NARA.
- `web-design-guidelines` untuk memeriksa kualitas, aksesibilitas, dan detail antarmuka setelah implementasi.

Tambahkan `emil-design-eng` bila diperlukan saat memoles animasi dan micro-interaction.

`design-taste-frontend` adalah alternatif yang kuat untuk `frontend-design`. Keduanya mempunyai area kerja yang tumpang tindih; tidak perlu memaksa agent menjalankan keduanya pada setiap task.

## 3. Skill yang kamu sebutkan: Ponytail dan Caveman

| Repository | Stars saat dicek (±) | Fokus | Penilaian untuk proyek ini |
|---|---:|---|---|
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 215.4k | Workflow dan perilaku coding agent; prinsip menghindari pekerjaan/kode yang tidak diperlukan. | Bukan skill desain website. Pertimbangkan setelah workflow agent dipahami. |
| [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | 127.2k | Mode komunikasi ringkas dan penghematan token melalui skill serta tooling pendamping. | Opsional; dapat membuat penjelasan agent lebih singkat. Tidak dibutuhkan untuk kualitas website. |

Saran: **jangan memasang Ponytail dan Caveman sekaligus pada awal proyek**. Keduanya mengubah cara coding agent bekerja dan berpotensi tumpang tindih dengan instruksi `AGENTS.md`. Untuk pengerjaan yang membutuhkan penjelasan langkah demi langkah, keduanya bukan prioritas.

## 4. Browser testing tool

[vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) memiliki sekitar **56.4k stars** saat dicek. Ini adalah browser automation CLI untuk coding agents, bukan sekadar pedoman desain. Bisa dipertimbangkan untuk menguji navigasi, filter portfolio, form, dan responsive behavior setelah website berjalan.

Jangan memasangnya sebagai syarat awal MVP. Browser DevTools dan pengujian manual sudah cukup untuk tahap pertama.

## 5. Perintah instalasi

Gunakan [Vercel Skills CLI](https://github.com/vercel-labs/skills). Dokumentasi CLI: `https://github.com/vercel-labs/skills`.

Contoh instalasi satu per satu dari root project:

```bash
# Skill desain utama
npx skills add anthropics/skills --skill frontend-design

# Audit UI dan interface guidelines
npx skills add vercel-labs/agent-skills --skill web-design-guidelines

# Opsional: polish interaksi dan motion
npx skills add emilkowalski/skills --skill emil-design-eng

# Alternatif skill desain, pilih bila ingin menggantikan frontend-design
npx skills add Leonxlnx/taste-skill --skill design-taste-frontend

# Opsional: metode pengembangan berbasis skills
npx skills add obra/superpowers
```

CLI dapat meminta pemilihan agent target. Pilih agent yang benar-benar digunakan, lalu periksa lokasi hasil instalasi. Bila tool yang dipakai membaca `.agents/skills/`, pastikan skill tersedia pada folder tersebut atau gunakan mekanisme discovery yang direkomendasikan tool.

Untuk memeriksa skill yang telah terpasang, gunakan:

```bash
npx skills list
npx skills check
```

## 6. Saran urutan penggunaan

| Tahap kerja | Skill |
|---|---|
| Menentukan art direction dan membangun halaman | `frontend-design` |
| Membuat detail hover, focus, dan motion | `emil-design-eng` (opsional) |
| Audit sebelum merge/deploy | `web-design-guidelines` |
| QA browser otomatis | `agent-browser` CLI (opsional, bukan skill desain) |

## 7. Catatan keamanan dan pemeliharaan

- Stars adalah indikator popularitas, bukan audit keamanan.
- Baca isi dan lisensi setiap skill sebelum menggunakannya.
- Jangan menjalankan script shell dari skill tanpa memeriksa isinya terlebih dahulu.
- Pin versi atau commit bila workflow nantinya memerlukan reproducibility yang ketat.
- Jalankan `npx skills check` secara berkala untuk melihat pembaruan.
- Hindari menginstal semua skill hanya karena stars tinggi; pilih yang relevan dengan task.

## 8. Sumber pengecekan

- Anthropic Skills / Frontend Design: https://github.com/anthropics/skills
- Taste Skill: https://github.com/Leonxlnx/taste-skill
- Vercel Agent Skills: https://github.com/vercel-labs/agent-skills
- Emil Kowalski Skills: https://github.com/emilkowalski/skills
- UI UX Pro Max: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- Superpowers: https://github.com/obra/superpowers
- Ponytail: https://github.com/DietrichGebert/ponytail
- Caveman: https://github.com/JuliusBrussee/caveman
- Agent Browser: https://github.com/vercel-labs/agent-browser
- Skills CLI: https://github.com/vercel-labs/skills

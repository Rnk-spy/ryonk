# RYONK AI Workspace

Workspace AI satu halaman: chat dengan banyak model, buat web dan file (preview Tampilan/Kode, unduh ZIP),
analisis file dan gambar, generate gambar, dan ubah audio jadi teks. Tanpa login, riwayat tersimpan di browser.

Alamat: https://ryonk.pages.dev

## Isi repo
| File | Fungsi |
|---|---|
| `index.html` | Seluruh aplikasi (tampilan dan logika) |
| `config.js` | Alamat Worker, sitekey Turnstile, dan daftar model/mode |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Agar bisa dipasang di layar utama HP/PC (PWA) |

## Fitur
- **Chat** multi-model, mode Auto/Chat/Analisis/Coding/Menulis, jawaban bertahap (streaming), Lanjutkan, Ulangi dengan versi jawaban.
- **Berkas dan preview:** kartu file, panel Tampilan/Kode seperti Claude, edit, ZIP, buat file sendiri.
- **Lampiran:** teks/kode, gambar (paste Ctrl+V atau drag-drop), audio (ditranskrip).
- **Image generator** dengan pilihan model (FLUX, Phoenix, Lucid, SDXL).
- **Riwayat:** cari, sematkan, ganti nama, export JSON/Markdown/HTML. Prompt tersimpan, perintah `/`, menu cepat Ctrl+K.
- **Tema:** Gelap, Terang, Cyberpunk, Studio (emas).

## Backend (Cloudflare Workers, terpisah dari repo ini)
- **Worker chat** (`chatEndpoint` di `config.js`): `POST /api/chat`, verifikasi Turnstile, memanggil Workers AI.
- **Worker media** (`imageEndpoint`): `POST /api/image` dan `POST /api/transcribe`.
- Butuh binding Workers AI bernama `AI` dan variabel `ALLOWED_ORIGIN` berisi `https://ryonk.pages.dev`.
- Jangan menaruh secret di `config.js`; file ini dikirim ke browser.

## Deploy
Push ke cabang `main`. Cloudflare Pages menayangkan otomatis. Setelah update, buka dengan Ctrl+Shift+R.

## Batasan
- Memakai jatah gratis Workers AI (10.000 Neurons per hari, dibagi semua model dan gambar).
- Satu pesan maksimal sekitar 8.000 karakter; file panjang dipotong. PDF dan Word belum dibaca.

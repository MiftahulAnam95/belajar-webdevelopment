# Fullstack Sheets

Website belajar fullstack statis yang bisa langsung dideploy ke GitHub Pages. Konten dibuat orisinal dengan format learning journey: roadmap, progress lokal, materi, latihan, playground, quiz, flashcard, badge, dan leaderboard lokal.

## Fitur pembelajaran

- Peta jalur 15 topik dengan filter tahap dan progres per topik.
- Workspace sesi individual dengan daftar kurikulum, navigasi sesi sebelumnya/berikutnya, target, contoh kode, dan tantangan.
- Gate recall per sesi: setelah membaca materi, pengguna menulis recall singkat lalu menjawab pertanyaan fokus sebelum dapat menandai selesai atau lanjut ke sesi berikutnya.
- Panduan ramah pemula pada setiap sesi: bagian "Apa itu [topik]?", alasan mempelajarinya, istilah dasar, target kecil pertama, langkah praktik, starter code, cara mencoba, dan kesalahan umum per topik.
- Progres materi tersimpan di `localStorage`, termasuk status quiz dan tema.
- Latihan, playground HTML/CSS/JavaScript, quiz, flashcard review, milestone, badge, serta leaderboard lokal.

## Halaman materi

Setiap sesi adalah halaman statis terpisah agar bisa dibuka, dibagikan, dan diindeks tanpa router atau backend. Contoh:

- `materi/html/01/index.html`
- `materi/javascript/03/index.html`
- `materi/laravel/06/index.html`

Saat ini tersedia 90 halaman sesi untuk 15 topik. Jika struktur sesi ditambah, jalankan generator berikut untuk membuat ulang rute statis:

```bash
node scripts/generate-lesson-pages.js
```

## Topik

- HTML
- Git
- CSS
- Web Fundamental
- JavaScript
- Debugging Backend
- SQL
- Database Design
- PHP
- Laravel
- Testing
- System Design
- DevOps
- Security
- Performance

## Jalankan lokal

Buka `index.html` langsung di browser, atau jalankan static server:

```bash
python -m http.server 5500
```

Lalu buka `http://localhost:5500`.

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub.
2. Push semua file di folder ini ke branch `main`.
3. Buka `Settings` -> `Pages`.
4. Pada `Build and deployment`, pilih `Deploy from a branch`.
5. Pilih branch `main` dan folder `/root`.
6. Simpan, lalu tunggu URL Pages aktif.

Tidak ada build step dan tidak ada backend. Progress belajar disimpan di `localStorage` browser masing-masing user. Semua halaman materi adalah HTML statis sehingga kompatibel dengan GitHub Pages.

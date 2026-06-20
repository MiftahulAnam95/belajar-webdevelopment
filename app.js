const STORAGE_KEY = "fullstack-sheets-progress-v1";
const IS_LESSON_PAGE = document.body?.dataset.page === "lesson";

const makeLesson = (title, minutes, summary, practice, checkpoint, code = "") => ({
  title,
  minutes,
  summary,
  practice,
  checkpoint,
  code,
});

const topic = (config) => ({
  method: [
    "Baca konsep inti sampai bisa menjelaskan alasan teknisnya.",
    "Ketik ulang contoh atau simulasi kecil tanpa copy-paste.",
    "Kerjakan latihan, lalu tulis catatan bug atau keputusan yang muncul.",
    "Tutup dengan quiz, flashcard, dan capstone kecil sebelum lanjut topik berikutnya.",
  ],
  ...config,
});

const TOPICS = [
  topic({
    id: "html",
    title: "HTML",
    subtitle: "Struktur halaman yang semantik",
    stage: "fondasi",
    icon: "file-code-2",
    color: "#f97316",
    soft: "var(--orange-soft)",
    summary:
      "Bangun struktur halaman yang rapi, mudah dibaca browser, ramah aksesibilitas, dan siap diberi style atau JavaScript.",
    concepts: [
      "Elemen semantik memberi arti, bukan sekadar tampilan.",
      "Heading, landmark, label, dan alt text membantu SEO serta screen reader.",
      "Form HTML sebaiknya memakai validasi native sebelum validasi JavaScript.",
      "Metadata, canonical, dan struktur konten mempengaruhi preview dan indexing.",
      "HTML yang bersih membuat CSS dan testing lebih mudah.",
    ],
    lessons: [
      makeLesson(
        "Struktur dokumen dan metadata",
        20,
        "Pelajari doctype, lang, charset, viewport, title, description, dan hubungan metadata dengan browser.",
        "Buat halaman profil belajar dengan title, description, dan struktur main yang jelas.",
        "Halaman punya satu h1, metadata lengkap, dan tidak ada elemen kosong.",
        "<!doctype html>\n<html lang=\"id\">\n  <head>\n    <meta charset=\"utf-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>Dashboard Belajar</title>\n  </head>\n  <body>\n    <main>\n      <h1>Dashboard Belajar</h1>\n    </main>\n  </body>\n</html>"
      ),
      makeLesson(
        "Teks, link, dan media",
        25,
        "Gunakan paragraf, list, link, gambar, audio/video, figure, dan caption sesuai makna konten.",
        "Susun artikel mini berisi gambar, caption, daftar, dan link referensi.",
        "Setiap link punya teks deskriptif dan setiap gambar penting punya alt.",
      ),
      makeLesson(
        "Landmark dan layout semantik",
        25,
        "Bedakan header, nav, main, section, article, aside, dan footer agar struktur halaman mudah dipindai.",
        "Ubah halaman div-only menjadi struktur semantik.",
        "Navigasi bisa dikenali lewat nav dan konten utama berada di main.",
      ),
      makeLesson(
        "Form, input, dan validasi native",
        35,
        "Pahami label, input type, required, minlength, pattern, fieldset, dan pesan error bawaan browser.",
        "Buat form pendaftaran kelas dengan email, level belajar, dan checkbox persetujuan.",
        "Semua input punya label dan validasi minimum berjalan tanpa JavaScript.",
      ),
      makeLesson(
        "Aksesibilitas dasar",
        30,
        "Gunakan heading berurutan, aria seperlunya, tombol asli untuk aksi, dan fokus keyboard yang masuk akal.",
        "Audit satu halaman dengan keyboard saja dan catat bagian yang macet.",
        "Semua kontrol dapat dicapai dan dipahami tanpa mouse.",
      ),
      makeLesson(
        "SEO teknis HTML",
        30,
        "Rapikan title, description, struktur heading, open graph, favicon, dan konten yang bisa dibaca crawler.",
        "Tambahkan meta preview untuk sebuah halaman course.",
        "Preview social tidak kosong dan heading tidak meloncat dari h1 ke h4.",
      ),
    ],
    exercises: [
      {
        title: "Refactor halaman non-semantik",
        body: "Ambil markup dengan banyak div, lalu ubah menjadi header, nav, main, section, article, dan footer.",
      },
      {
        title: "Form audit",
        body: "Buat checklist label, type, required, autocomplete, dan pesan error untuk form login.",
      },
      {
        title: "SEO mini",
        body: "Tulis title maksimal 60 karakter dan description maksimal 155 karakter untuk halaman portofolio.",
      },
    ],
    quiz: [
      {
        q: "Kenapa h1 sebaiknya hanya satu untuk halaman konten biasa?",
        choices: ["Agar CSS lebih cepat", "Agar hierarki topik utama jelas", "Agar JavaScript tidak error"],
        answer: 1,
      },
      {
        q: "Elemen apa yang paling tepat untuk tombol yang menjalankan aksi tanpa pindah halaman?",
        choices: ["a", "button", "span"],
        answer: 1,
      },
      {
        q: "Atribut apa yang menghubungkan label dengan input?",
        choices: ["for dan id", "name dan type", "role dan aria"],
        answer: 0,
      },
    ],
    flashcards: [
      { front: "Landmark", back: "Elemen besar seperti header, nav, main, aside, dan footer yang membantu navigasi." },
      { front: "Alt text", back: "Deskripsi gambar penting untuk aksesibilitas dan fallback saat gambar gagal dimuat." },
      { front: "Label", back: "Teks yang menjelaskan input dan membuat area klik lebih ramah pengguna." },
      { front: "Meta viewport", back: "Instruksi agar layout responsif mengikuti lebar device." },
    ],
    capstone: {
      title: "Landing course semantik",
      body: "Buat satu halaman course dengan hero, daftar materi, form minat, FAQ, dan footer.",
      acceptance: ["Struktur landmark lengkap", "Form valid tanpa JavaScript", "Heading berurutan", "Meta title dan description ada"],
    },
  }),
  topic({
    id: "git",
    title: "Git",
    subtitle: "Version control dan kolaborasi",
    stage: "fondasi",
    icon: "git-branch",
    color: "#ef4444",
    soft: "var(--rose-soft)",
    summary:
      "Kuasai alur kerja Git dari commit kecil, branch, merge, konflik, remote GitHub, sampai kebiasaan review yang aman.",
    concepts: [
      "Commit adalah snapshot bermakna, bukan backup acak.",
      "Branch memisahkan eksperimen dari jalur utama.",
      "Remote menyimpan kolaborasi, bukan pengganti pemahaman history lokal.",
      "Conflict harus dibaca sebagai keputusan konten, bukan sekadar error.",
      "Pesan commit yang jelas mempercepat review dan debugging.",
    ],
    lessons: [
      makeLesson("Repository, status, dan staging", 20, "Pahami working tree, staging area, commit, dan perbedaan file tracked/untracked.", "Inisialisasi repo latihan dan buat tiga commit kecil.", "git status bersih setelah commit terakhir.", "git init\ngit status\ngit add index.html\ngit commit -m \"Add semantic homepage\""),
      makeLesson("Commit yang mudah direview", 25, "Latih membuat commit atomik dengan pesan yang menjawab apa dan kenapa.", "Pecah perubahan HTML dan CSS menjadi commit terpisah.", "Setiap commit bisa dijelaskan dalam satu kalimat."),
      makeLesson("Branch, merge, dan conflict", 35, "Gunakan branch untuk fitur, lalu gabungkan dengan merge dan selesaikan konflik secara sadar.", "Buat dua branch yang mengubah baris sama, lalu resolve conflict.", "File hasil merge memuat keputusan akhir yang benar."),
      makeLesson("Remote GitHub", 25, "Hubungkan repo lokal ke GitHub, push branch, dan pahami origin/main.", "Push repo statis pertama ke GitHub.", "Repo bisa dibuka dari GitHub dan history commit terbaca."),
      makeLesson("Stash, restore, dan reset aman", 30, "Bedakan stash, restore, revert, reset soft, dan reset hard agar tidak menghapus kerja tanpa sengaja.", "Simulasikan perubahan salah lalu pulihkan dengan restore dan revert.", "Tidak memakai reset hard untuk perubahan yang belum dipahami."),
      makeLesson("Pull request workflow", 35, "Latih alur issue, branch, pull request, review, merge, tag, dan release notes.", "Buat template PR untuk fitur kecil.", "PR menjelaskan perubahan, cara test, dan risiko."),
    ],
    exercises: [
      { title: "Riwayat rapi", body: "Buat 5 commit untuk satu mini page dan pastikan setiap commit punya scope jelas." },
      { title: "Conflict lab", body: "Buat konflik pada file CSS, resolve manual, lalu jelaskan keputusan akhirnya." },
      { title: "GitHub Pages push", body: "Push website ini ke repo publik dan aktifkan Pages dari branch main." },
    ],
    quiz: [
      { q: "Perintah untuk melihat perubahan yang belum di-commit?", choices: ["git status", "git push", "git clone"], answer: 0 },
      { q: "Kenapa commit kecil lebih baik?", choices: ["Selalu membuat file lebih kecil", "Memudahkan review dan revert", "Menghapus konflik otomatis"], answer: 1 },
      { q: "Perintah aman untuk membatalkan commit dengan commit baru?", choices: ["git revert", "git reset --hard", "git rm -rf"], answer: 0 },
    ],
    flashcards: [
      { front: "Staging area", back: "Area untuk memilih perubahan mana yang masuk ke commit berikutnya." },
      { front: "Branch", back: "Garis kerja terpisah untuk fitur, eksperimen, atau perbaikan." },
      { front: "Merge conflict", back: "Situasi ketika Git butuh keputusan manusia untuk menggabungkan perubahan." },
      { front: "Revert", back: "Membatalkan commit dengan commit baru sehingga history tetap aman." },
    ],
    capstone: {
      title: "Workflow repo GitHub Pages",
      body: "Bangun repo statis, buat branch fitur, PR, merge, dan deploy lewat GitHub Pages.",
      acceptance: ["Minimal 6 commit atomik", "Ada README deploy", "Pages aktif", "Tidak ada file rahasia di repo"],
    },
  }),
  topic({
    id: "css",
    title: "CSS",
    subtitle: "Layout, responsif, dan sistem visual",
    stage: "fondasi",
    icon: "palette",
    color: "#0ea5e9",
    soft: "var(--sky-soft)",
    summary:
      "Bangun tampilan konsisten dengan cascade, layout modern, responsive constraints, state interaktif, dan design token sederhana.",
    concepts: [
      "Cascade dan specificity menentukan aturan mana yang menang.",
      "Box model mempengaruhi ukuran nyata elemen.",
      "Flexbox cocok untuk satu arah, Grid cocok untuk dua arah.",
      "Responsif butuh constraint, bukan hanya media query.",
      "Token warna, spacing, radius, dan typography menjaga konsistensi.",
    ],
    lessons: [
      makeLesson("Cascade, inheritance, dan specificity", 30, "Baca urutan prioritas selector, inheritance, custom properties, dan layer mental CSS.", "Buat demo tiga selector yang saling override.", "Bisa menebak rule mana yang menang sebelum membuka DevTools.", ".card { color: var(--text); }\n.card.featured { border-color: var(--accent); }\n.card :is(h2, h3) { margin-block: 0; }"),
      makeLesson("Box model dan spacing", 25, "Pahami content, padding, border, margin, overflow, min/max, dan box-sizing.", "Buat card yang tidak pecah saat teks panjang.", "Konten tetap muat di mobile 320px."),
      makeLesson("Flexbox", 35, "Gunakan flex direction, wrap, gap, justify, align, flex-basis, grow, dan shrink.", "Bangun toolbar responsif dengan tombol yang stabil.", "Tombol tidak berubah ukuran saat hover."),
      makeLesson("CSS Grid", 35, "Buat layout dashboard dengan auto-fit, minmax, grid-template, dan area.", "Buat grid kartu materi 1-3 kolom.", "Grid tetap rapi saat jumlah kartu ganjil."),
      makeLesson("Responsive design", 35, "Gabungkan clamp, minmax, aspect-ratio, container width, dan media query seperlunya.", "Audit halaman pada 360px, 768px, dan 1280px.", "Tidak ada overflow horizontal."),
      makeLesson("State, animasi, dan token", 30, "Buat hover, focus-visible, transition, keyframe ringan, dan variable tema.", "Tambahkan dark mode berbasis custom properties.", "Kontras teks tetap terbaca di dua tema."),
    ],
    exercises: [
      { title: "Dashboard grid", body: "Buat dashboard 3 kolom desktop, 2 kolom tablet, 1 kolom mobile tanpa overflow." },
      { title: "Komponen tombol", body: "Bangun button variants solid, ghost, dan icon dengan ukuran stabil." },
      { title: "Dark mode token", body: "Ubah tema dengan custom properties tanpa mengganti semua class." },
    ],
    quiz: [
      { q: "Properti apa yang membuat grid responsif tanpa menulis banyak breakpoint?", choices: ["display: inline", "repeat(auto-fit, minmax())", "position: fixed"], answer: 1 },
      { q: "Focus style penting karena...", choices: ["Membantu navigasi keyboard", "Membuat font lebih besar", "Menghapus specificity"], answer: 0 },
      { q: "Flexbox paling cocok untuk...", choices: ["Layout satu dimensi", "Query database", "Routing backend"], answer: 0 },
    ],
    flashcards: [
      { front: "Specificity", back: "Bobot selector yang menentukan rule mana yang menang saat konflik." },
      { front: "minmax()", back: "Fungsi Grid untuk memberi batas minimum dan maksimum ukuran track." },
      { front: "focus-visible", back: "Pseudo-class untuk menampilkan fokus ketika relevan, terutama keyboard." },
      { front: "Design token", back: "Nilai reusable seperti warna, spacing, dan radius untuk konsistensi UI." },
    ],
    capstone: {
      title: "UI dashboard belajar",
      body: "Buat dashboard kursus responsive dengan sidebar, kartu progres, daftar lesson, dan panel detail.",
      acceptance: ["Tidak ada overflow mobile", "Semua tombol punya state fokus", "Menggunakan CSS Grid dan Flexbox", "Tema memakai custom properties"],
    },
  }),
  topic({
    id: "web-fundamental",
    title: "Web Fundamental",
    subtitle: "Cara web bekerja",
    stage: "fondasi",
    icon: "globe-2",
    color: "#14b8a6",
    soft: "var(--green-soft)",
    summary:
      "Pahami DNS, URL, HTTP, browser rendering, storage, CORS, caching, dan security header agar keputusan frontend-backend lebih kuat.",
    concepts: [
      "URL adalah kontrak alamat, method HTTP adalah niat aksi.",
      "Status code membantu debugging jika dibaca bersama header dan body.",
      "Browser melakukan parsing, style, layout, paint, dan compositing.",
      "Cookie, localStorage, dan sessionStorage punya risiko dan fungsi berbeda.",
      "Caching bisa mempercepat atau merusak deploy jika versinya tidak dikelola.",
    ],
    lessons: [
      makeLesson("Internet, DNS, dan URL", 25, "Ikuti perjalanan domain menjadi IP, struktur URL, query string, fragment, dan origin.", "Gambar alur request dari browser ke server.", "Bisa menjelaskan origin dari satu URL."),
      makeLesson("HTTP request dan response", 35, "Pahami method, status code, header, body, content type, dan redirect.", "Inspeksi request API publik dengan DevTools Network.", "Bisa membedakan 401, 403, 404, 409, dan 500."),
      makeLesson("Browser rendering", 35, "Pelajari DOM, CSSOM, render tree, layout, paint, composite, dan reflow.", "Buat eksperimen animasi transform vs top/left.", "Bisa memilih properti animasi yang lebih murah."),
      makeLesson("Storage dan cookie", 30, "Bandingkan cookie, sessionStorage, localStorage, SameSite, HttpOnly, Secure.", "Rancang penyimpanan preferensi tema tanpa menyimpan token sensitif.", "Token rahasia tidak masuk localStorage."),
      makeLesson("CORS dan security header", 35, "Pahami origin, preflight, Access-Control-Allow-Origin, CSP, HSTS, dan X-Frame-Options.", "Tulis contoh respon API yang mengizinkan satu origin.", "Tidak memakai wildcard untuk endpoint private."),
      makeLesson("Caching dan offline basics", 35, "Pelajari Cache-Control, ETag, immutable assets, service worker, dan stale deploy.", "Buat strategi cache untuk file hashed dan index HTML.", "Index HTML tidak di-cache terlalu agresif."),
    ],
    exercises: [
      { title: "Network trace", body: "Ambil satu halaman web, catat 10 request terbesar, status, content-type, dan cache policy." },
      { title: "CORS decision", body: "Tentukan header CORS untuk API private yang dipakai satu domain frontend." },
      { title: "Cache plan", body: "Tulis policy cache untuk HTML, CSS hashed, gambar, dan API JSON." },
    ],
    quiz: [
      { q: "Preflight CORS biasanya memakai method apa?", choices: ["OPTIONS", "PATCH", "CONNECT"], answer: 0 },
      { q: "Cookie HttpOnly berarti...", choices: ["Tidak terkirim ke server", "Tidak bisa dibaca JavaScript", "Hanya untuk HTTP tanpa TLS"], answer: 1 },
      { q: "Status 409 umumnya berarti...", choices: ["Conflict state", "Unauthorized", "Bad gateway"], answer: 0 },
    ],
    flashcards: [
      { front: "Origin", back: "Kombinasi scheme, host, dan port." },
      { front: "Preflight", back: "Request OPTIONS untuk mengecek izin CORS sebelum request sebenarnya." },
      { front: "ETag", back: "Validator cache yang membantu server menjawab apakah resource berubah." },
      { front: "Reflow", back: "Perhitungan ulang layout saat perubahan mempengaruhi geometri elemen." },
    ],
    capstone: {
      title: "Audit network aplikasi",
      body: "Audit satu aplikasi statis: request, cache, storage, CORS, dan rendering bottleneck.",
      acceptance: ["Ada tabel request", "Ada rekomendasi cache", "Ada catatan security header", "Ada prioritas perbaikan"],
    },
  }),
  topic({
    id: "javascript",
    title: "JavaScript",
    subtitle: "Interaksi dan logika browser",
    stage: "fondasi",
    icon: "braces",
    color: "#eab308",
    soft: "#fff8cc",
    summary:
      "Bangun logika UI dengan tipe data, fungsi, array/object, DOM, event, async, module, error handling, dan state sederhana.",
    concepts: [
      "Nilai, tipe, scope, dan closure adalah fondasi debugging JavaScript.",
      "Array dan object menjadi struktur data utama di UI.",
      "DOM event harus dikelola agar interaksi tetap prediktif.",
      "Async code perlu error handling, loading state, dan cancellation mental model.",
      "State UI harus punya sumber kebenaran yang jelas.",
    ],
    lessons: [
      makeLesson("Values, types, dan functions", 30, "Pahami primitive, object, truthy/falsy, function declaration, arrow function, scope, dan closure.", "Tulis formatter rupiah dan validasi input sederhana.", "Fungsi punya input-output jelas.", "const formatRupiah = (value) =>\n  new Intl.NumberFormat(\"id-ID\", { style: \"currency\", currency: \"IDR\" }).format(value);"),
      makeLesson("Control flow, array, dan object", 35, "Gunakan if, switch, loop, map, filter, reduce, destructuring, dan spread.", "Ubah array lesson menjadi ringkasan progress.", "Tidak memutasi data asli tanpa alasan."),
      makeLesson("DOM dan event", 35, "Seleksi elemen, event delegation, dataset, classList, template rendering, dan form handling.", "Buat filter daftar topik dengan input search.", "Event listener tidak didaftarkan berulang tanpa perlu."),
      makeLesson("Async, fetch, dan Promise", 40, "Pelajari promise, async/await, try/catch, fetch, AbortController, dan state loading.", "Fetch data JSON publik dan render state loading/error/success.", "Error network muncul sebagai pesan yang bisa dipahami."),
      makeLesson("Modules dan error handling", 35, "Pisah kode menjadi modul, pakai import/export, throw error bermakna, dan guard clause.", "Pisah util format, storage, dan renderer.", "Kode mudah dites tanpa DOM besar."),
      makeLesson("State, localStorage, dan UI update", 40, "Kelola state tunggal, simpan progress lokal, render ulang hanya bagian yang perlu.", "Buat checklist lesson yang tersimpan di localStorage.", "Progress bertahan setelah refresh."),
    ],
    exercises: [
      { title: "Progress tracker", body: "Buat checklist lesson dengan localStorage dan indikator persen." },
      { title: "Search filter", body: "Filter kartu topik berdasarkan title, stage, dan kata kunci." },
      { title: "Fetch states", body: "Render loading, empty, success, dan error dari endpoint JSON." },
    ],
    quiz: [
      { q: "Event delegation berguna karena...", choices: ["Mengurangi listener pada banyak child", "Menghapus semua event", "Membuat CSS otomatis"], answer: 0 },
      { q: "localStorage menyimpan data sebagai...", choices: ["String", "Binary", "SQL row"], answer: 0 },
      { q: "try/catch dengan async/await dipakai untuk...", choices: ["Mengatur grid", "Menangani error promise", "Menambah specificity"], answer: 1 },
    ],
    flashcards: [
      { front: "Closure", back: "Fungsi yang tetap bisa mengakses scope tempat ia dibuat." },
      { front: "Event delegation", back: "Menangani event dari parent untuk child yang banyak atau dinamis." },
      { front: "Promise", back: "Representasi hasil async yang bisa pending, fulfilled, atau rejected." },
      { front: "State", back: "Data saat ini yang menentukan tampilan UI." },
    ],
    capstone: {
      title: "Mini learning app",
      body: "Bangun aplikasi daftar materi dengan search, tabs, progress lokal, quiz sederhana, dan export JSON.",
      acceptance: ["Menggunakan event delegation", "Progress tersimpan", "Ada error state", "Tidak ada global variable yang tidak perlu"],
    },
  }),
  topic({
    id: "debugging-backend",
    title: "Debugging Backend",
    subtitle: "Log, request, dan akar masalah",
    stage: "backend",
    icon: "bug",
    color: "#8b5cf6",
    soft: "var(--indigo-soft)",
    summary:
      "Latih proses debugging backend dari reproduksi bug, log, HTTP trace, database query, profiler, sampai postmortem ringan.",
    concepts: [
      "Bug yang tidak bisa direproduksi sulit diperbaiki dengan percaya diri.",
      "Request ID menghubungkan frontend error, log server, dan query database.",
      "Status code, payload, header, dan timing harus dibaca bersama.",
      "Profiler membantu membedakan bug logika dari bottleneck performa.",
      "Postmortem fokus pada sistem dan pencegahan, bukan menyalahkan orang.",
    ],
    lessons: [
      makeLesson("Reproduksi dan scope bug", 25, "Tentukan langkah reproduksi, data input, environment, expected, actual, dan frekuensi.", "Tulis bug report untuk endpoint login gagal.", "Bug report bisa diulang orang lain."),
      makeLesson("Log dan request ID", 35, "Tambahkan log terstruktur dengan level, context, user id aman, dan request id.", "Rancang format log JSON untuk transaksi checkout.", "Log tidak menyimpan password/token."),
      makeLesson("HTTP status dan payload", 30, "Bedakan error validasi, auth, permission, not found, conflict, dan server error.", "Audit 5 response API dan koreksi status code.", "Error response punya code dan message konsisten."),
      makeLesson("Debugger, dump, dan tinker", 35, "Gunakan breakpoint, dump sementara, REPL, dan query inspector tanpa meninggalkan debug code.", "Debug validasi request di controller.", "Debug code tidak ikut commit."),
      makeLesson("Query profiling", 35, "Identifikasi N+1 query, missing index, query lambat, dan eager loading.", "Simulasikan daftar post dengan author dan komentar.", "Jumlah query tidak bertambah linear terhadap item."),
      makeLesson("Incident checklist", 30, "Buat alur triage: mitigasi, komunikasi, fix, verifikasi, dan follow-up.", "Tulis postmortem singkat untuk downtime deploy.", "Ada action item preventif yang terukur."),
    ],
    exercises: [
      { title: "Bug report", body: "Tulis reproduksi bug API lengkap dengan request, response, expected, actual, dan environment." },
      { title: "Log design", body: "Rancang log JSON untuk endpoint create invoice tanpa data sensitif." },
      { title: "N+1 hunt", body: "Jelaskan cara mendeteksi dan memperbaiki N+1 pada halaman daftar produk." },
    ],
    quiz: [
      { q: "Request ID berguna untuk...", choices: ["Mengubah warna UI", "Menghubungkan log antar layer", "Mengganti password"], answer: 1 },
      { q: "Status paling tepat untuk validasi input gagal?", choices: ["422", "301", "204"], answer: 0 },
      { q: "N+1 query biasanya diperbaiki dengan...", choices: ["Eager loading atau join tepat", "Menghapus CSS", "Menambah alert"], answer: 0 },
    ],
    flashcards: [
      { front: "Triage", back: "Proses memilah dampak, prioritas, mitigasi, dan pemilik masalah." },
      { front: "Structured log", back: "Log dengan field konsisten agar mudah dicari dan dianalisis." },
      { front: "N+1", back: "Pola query tambahan untuk setiap item karena relasi tidak dimuat efisien." },
      { front: "Postmortem", back: "Catatan insiden yang berisi timeline, akar masalah, dampak, dan pencegahan." },
    ],
    capstone: {
      title: "Debug API lambat",
      body: "Buat laporan investigasi untuk endpoint lambat: reproduksi, log, query, dugaan akar masalah, dan patch plan.",
      acceptance: ["Ada request sample", "Ada timeline", "Ada bukti query/timing", "Ada rencana verifikasi"],
    },
  }),
  topic({
    id: "sql",
    title: "SQL",
    subtitle: "Query data relasional",
    stage: "backend",
    icon: "database",
    color: "#06b6d4",
    soft: "var(--sky-soft)",
    summary:
      "Kuasai SELECT, filter, join, aggregate, transaksi, index, subquery, dan keamanan query untuk aplikasi web.",
    concepts: [
      "SQL bekerja dengan set data, bukan loop baris satu per satu.",
      "JOIN mengekspresikan relasi antar tabel.",
      "Aggregate menjawab pertanyaan bisnis dengan group by dan having.",
      "Transaksi menjaga perubahan multi-step tetap konsisten.",
      "Prepared statement mencegah SQL injection.",
    ],
    lessons: [
      makeLesson("SELECT, WHERE, ORDER, LIMIT", 25, "Ambil kolom spesifik, filter data, urutkan, dan batasi hasil.", "Tulis query daftar user aktif terbaru.", "Query tidak memakai SELECT * untuk endpoint produksi.", "SELECT id, name, email\nFROM users\nWHERE active = 1\nORDER BY created_at DESC\nLIMIT 20;"),
      makeLesson("JOIN dan relasi", 35, "Gunakan inner join, left join, foreign key, dan alias tabel.", "Ambil order beserta nama customer.", "Join tidak menghasilkan duplikasi tidak sengaja."),
      makeLesson("Aggregate dan grouping", 35, "Gunakan count, sum, avg, group by, having untuk laporan.", "Hitung revenue bulanan per status.", "Group by sesuai kolom non-aggregate."),
      makeLesson("INSERT, UPDATE, DELETE, transaksi", 35, "Kelola perubahan data dan rollback jika salah satu step gagal.", "Rancang transaksi transfer saldo.", "Tidak ada saldo negatif jika step kedua gagal."),
      makeLesson("Index dan query plan", 40, "Pahami index B-tree, composite index, explain plan, dan tradeoff write/read.", "Tentukan index untuk pencarian email dan sort tanggal.", "Index mengikuti filter dan order yang paling sering."),
      makeLesson("Subquery, view, dan query aman", 35, "Gunakan subquery, view, parameter binding, dan principle of least privilege.", "Ubah query raw string menjadi parameterized query.", "Input user tidak disisipkan langsung ke SQL."),
    ],
    exercises: [
      { title: "Report query", body: "Tulis query total order per customer dan status pembayaran." },
      { title: "Index choice", body: "Pilih index untuk endpoint search produk berdasarkan keyword, kategori, dan harga." },
      { title: "Transaction plan", body: "Rancang transaksi checkout dari cart ke order dan order_items." },
    ],
    quiz: [
      { q: "LEFT JOIN akan...", choices: ["Menghapus tabel kiri", "Menjaga baris kiri walau kanan kosong", "Selalu lebih cepat dari INNER JOIN"], answer: 1 },
      { q: "SQL injection dicegah terutama dengan...", choices: ["Parameter binding", "Font monospace", "ORDER BY"], answer: 0 },
      { q: "EXPLAIN membantu melihat...", choices: ["Rencana eksekusi query", "Warna tabel", "DNS record"], answer: 0 },
    ],
    flashcards: [
      { front: "Primary key", back: "Identitas unik utama untuk baris." },
      { front: "Foreign key", back: "Kolom yang menunjuk ke primary key tabel lain." },
      { front: "Transaction", back: "Sekumpulan operasi yang commit bersama atau rollback bersama." },
      { front: "Composite index", back: "Index dengan lebih dari satu kolom, urutannya penting." },
    ],
    capstone: {
      title: "Query dashboard penjualan",
      body: "Buat skema order sederhana dan query metrik: revenue, top product, repeat customer, dan order bermasalah.",
      acceptance: ["Ada minimal 4 tabel", "Ada join dan aggregate", "Ada index yang dijelaskan", "Query memakai parameter"],
    },
  }),
  topic({
    id: "database-design",
    title: "Database Design",
    subtitle: "Skema yang tahan tumbuh",
    stage: "backend",
    icon: "network",
    color: "#22c55e",
    soft: "var(--green-soft)",
    summary:
      "Rancang tabel, relasi, constraint, normalisasi, index, migration, audit trail, dan strategi evolusi skema aplikasi.",
    concepts: [
      "Model data harus berangkat dari kebutuhan domain dan query nyata.",
      "Normalisasi mengurangi duplikasi, denormalisasi harus punya alasan performa.",
      "Constraint menjaga integritas walau bug terjadi di aplikasi.",
      "Migration adalah riwayat perubahan skema yang harus bisa diulang.",
      "Audit trail dan soft delete perlu dirancang sejak data mulai penting.",
    ],
    lessons: [
      makeLesson("Entity, attribute, dan relationship", 30, "Identifikasi entitas domain, atribut, cardinality, dan ownership data.", "Modelkan aplikasi kursus: user, course, lesson, progress.", "Setiap tabel punya tanggung jawab jelas."),
      makeLesson("Normalisasi 1NF sampai 3NF", 35, "Pecah data berulang, dependensi parsial, dan dependensi transitif.", "Normalisasi tabel order yang menyimpan banyak item dalam satu kolom.", "Tidak ada list comma-separated di kolom relasional."),
      makeLesson("Keys, constraints, dan integrity", 35, "Gunakan primary key, foreign key, unique, check, not null, dan cascade dengan hati-hati.", "Tambahkan constraint untuk email unik dan progress unik per lesson.", "Data invalid tertolak di database."),
      makeLesson("Indexing strategy", 35, "Rancang index berdasarkan pola query, selective columns, composite order, dan biaya write.", "Buat matriks endpoint vs index.", "Tidak membuat index untuk setiap kolom tanpa alasan."),
      makeLesson("Migration dan seed data", 30, "Kelola perubahan skema bertahap, rollback aman, seed dev, dan backward compatibility.", "Tulis rencana migration add nullable column lalu backfill.", "Deploy tidak memutus versi aplikasi yang sedang berjalan."),
      makeLesson("Audit, soft delete, dan retention", 30, "Rancang created_by, updated_by, deleted_at, event log, dan retensi data.", "Tentukan data mana yang boleh soft delete.", "Audit tidak menyimpan data sensitif berlebihan."),
    ],
    exercises: [
      { title: "ERD course app", body: "Gambar ERD user, course, lesson, enrollment, progress, quiz_attempt." },
      { title: "Constraint review", body: "Tulis constraint untuk mencegah progress ganda pada lesson yang sama." },
      { title: "Migration plan", body: "Rancang migration zero-downtime untuk menambahkan slug unik ke courses." },
    ],
    quiz: [
      { q: "Normalisasi membantu...", choices: ["Mengurangi duplikasi data", "Menghapus kebutuhan index", "Membuat UI otomatis"], answer: 0 },
      { q: "Unique constraint sebaiknya ditempatkan di...", choices: ["Database", "Hanya CSS", "README saja"], answer: 0 },
      { q: "Soft delete biasanya memakai kolom...", choices: ["deleted_at", "font_size", "cache_hit"], answer: 0 },
    ],
    flashcards: [
      { front: "Cardinality", back: "Jumlah hubungan antar entitas: one-to-one, one-to-many, many-to-many." },
      { front: "Constraint", back: "Aturan database yang menjaga data tetap valid." },
      { front: "Backfill", back: "Mengisi nilai untuk data lama setelah kolom atau aturan baru ditambahkan." },
      { front: "Retention", back: "Kebijakan berapa lama data disimpan sebelum dihapus atau dianonimkan." },
    ],
    capstone: {
      title: "Desain database LMS",
      body: "Rancang skema learning management sederhana lengkap dengan ERD, migration order, constraint, dan index.",
      acceptance: ["Ada ERD", "Ada minimal 8 tabel", "Ada constraint kunci", "Ada strategi migration dan backfill"],
    },
  }),
  topic({
    id: "php",
    title: "PHP",
    subtitle: "Backend dasar untuk web",
    stage: "backend",
    icon: "terminal-square",
    color: "#6366f1",
    soft: "var(--indigo-soft)",
    summary:
      "Pelajari sintaks PHP modern, request-response, form handling, OOP, Composer, autoloading, dan error handling.",
    concepts: [
      "PHP menjalankan request server-side dan menghasilkan response.",
      "Input dari user harus divalidasi, disanitasi sesuai konteks output, dan tidak dipercaya.",
      "OOP membantu memisahkan tanggung jawab domain.",
      "Composer adalah standar dependency dan autoloading.",
      "Error handling harus membedakan pesan user dan detail developer.",
    ],
    lessons: [
      makeLesson("Sintaks, tipe, dan control flow", 25, "Gunakan variable, scalar type, array, condition, loop, dan strict_types.", "Buat fungsi hitung diskon dengan validasi tipe.", "Tidak mengandalkan konversi tipe implisit untuk data penting.", "<?php\ndeclare(strict_types=1);\n\nfunction priceAfterDiscount(int $price, int $percent): int {\n    return $price - (int) round($price * $percent / 100);\n}"),
      makeLesson("Array, function, dan include", 30, "Kelola associative array, function pure, include/require, dan file structure.", "Pisah data course dan renderer ke file berbeda.", "File dependency jelas dan tidak duplikatif."),
      makeLesson("Request, form, dan validasi", 35, "Baca GET/POST, validasi server-side, escape output, dan redirect after post.", "Buat form kontak dengan validasi email.", "Output memakai htmlspecialchars saat render HTML."),
      makeLesson("OOP PHP", 40, "Gunakan class, constructor, visibility, interface, DTO sederhana, dan namespace.", "Buat class CourseProgress.", "Class punya method kecil dan properti private."),
      makeLesson("Composer dan autoload", 30, "Pahami composer.json, PSR-4, package install, script, dan lock file.", "Setup autoload untuk namespace App.", "Tidak commit vendor jika workflow tidak meminta."),
      makeLesson("Error handling dan config", 35, "Atur error reporting, exception, environment config, dan logging.", "Buat handler exception yang tidak membocorkan stack trace ke user.", "Detail error hanya muncul di environment dev."),
    ],
    exercises: [
      { title: "Form handler", body: "Buat endpoint PHP yang memvalidasi nama, email, dan pesan lalu render error per field." },
      { title: "Class design", body: "Buat class Enrollment dengan method markLessonComplete." },
      { title: "Composer setup", body: "Buat namespace App dan autoload PSR-4 untuk folder src." },
    ],
    quiz: [
      { q: "Fungsi untuk escape teks ke HTML di PHP?", choices: ["htmlspecialchars", "json_decode", "var_dump"], answer: 0 },
      { q: "Composer lock file berguna untuk...", choices: ["Mengunci versi dependency terinstall", "Menyimpan password", "Mengatur CSS"], answer: 0 },
      { q: "Visibility private berarti...", choices: ["Hanya class itu yang mengakses langsung", "Bisa diakses semua file", "Hanya untuk browser"], answer: 0 },
    ],
    flashcards: [
      { front: "PSR-4", back: "Standar autoloading namespace ke struktur folder." },
      { front: "DTO", back: "Object sederhana untuk membawa data antar layer." },
      { front: "Redirect after post", back: "Pola mencegah form submit ulang saat refresh." },
      { front: "strict_types", back: "Mode yang membuat deklarasi tipe PHP lebih tegas." },
    ],
    capstone: {
      title: "Mini PHP course tracker",
      body: "Buat aplikasi PHP kecil untuk menampilkan course, submit progress, validasi input, dan menyimpan data sederhana.",
      acceptance: ["Form tervalidasi server-side", "Output escaped", "Ada class domain", "Config tidak hardcoded"],
    },
  }),
  topic({
    id: "laravel",
    title: "Laravel",
    subtitle: "Framework PHP produktif",
    stage: "backend",
    icon: "layers-3",
    color: "#fb7185",
    soft: "var(--rose-soft)",
    summary:
      "Bangun aplikasi Laravel dengan routing, controller, Blade, validation, Eloquent, migration, auth, queue, cache, dan policy.",
    concepts: [
      "Route menghubungkan request ke controller atau closure.",
      "Form Request memisahkan validasi dari controller.",
      "Eloquent memodelkan tabel dan relasi, tetapi query harus tetap diawasi.",
      "Middleware dan policy menjaga akses sebelum aksi dilakukan.",
      "Queue, cache, dan event membantu aplikasi tetap responsif.",
    ],
    lessons: [
      makeLesson("Routing, controller, dan Blade", 35, "Buat route resource, controller method, view Blade, layout, dan component.", "Bangun halaman daftar lessons.", "Controller tidak berisi HTML mentah.", "Route::get('/lessons', [LessonController::class, 'index'])->name('lessons.index');"),
      makeLesson("Request validation", 35, "Gunakan Form Request, rules, messages, authorize, dan old input.", "Validasi form create course.", "Controller menerima data yang sudah tervalidasi."),
      makeLesson("Eloquent model dan relationship", 45, "Definisikan model, fillable, casts, belongsTo, hasMany, belongsToMany, dan eager loading.", "Modelkan Course hasMany Lesson dan User belongsToMany Course.", "Tidak ada N+1 pada halaman daftar."),
      makeLesson("Migration, factory, dan seeder", 35, "Buat migration idempotent, factory data realistis, dan seeder dev.", "Seed 20 course dengan 8 lesson per course.", "Data dev konsisten setelah migrate:fresh --seed."),
      makeLesson("Auth, middleware, dan policy", 45, "Lindungi route, batasi aksi update/delete, dan pakai policy untuk ownership.", "Cegah user mengubah progress milik user lain.", "Unauthorized request mendapat 403."),
      makeLesson("Queue, cache, event, dan job", 40, "Pisahkan pekerjaan lambat, invalidasi cache, dan publish event domain.", "Queue email sertifikat setelah course selesai.", "Request utama tetap cepat."),
    ],
    exercises: [
      { title: "Resource CRUD", body: "Buat CRUD Course dengan validation, flash message, dan policy update/delete." },
      { title: "Eloquent performance", body: "Perbaiki halaman lessons yang mengalami N+1 query." },
      { title: "Queue job", body: "Buat job GenerateCertificate dan dispatch saat progress 100%." },
    ],
    quiz: [
      { q: "Form Request dipakai untuk...", choices: ["Validasi dan authorize request", "Mengatur warna CSS", "Menjalankan DNS"], answer: 0 },
      { q: "Eager loading di Laravel memakai...", choices: ["with()", "font-weight", "git push"], answer: 0 },
      { q: "Policy cocok untuk...", choices: ["Aturan akses model", "Membuat migration otomatis benar", "Menghapus semua log"], answer: 0 },
    ],
    flashcards: [
      { front: "Route model binding", back: "Laravel otomatis mengambil model dari parameter route." },
      { front: "Mass assignment", back: "Pengisian model dari array yang harus dibatasi dengan fillable atau guarded." },
      { front: "Middleware", back: "Layer yang berjalan sebelum/ sesudah request masuk controller." },
      { front: "Queue", back: "Antrian job untuk pekerjaan yang tidak perlu selesai dalam request utama." },
    ],
    capstone: {
      title: "Laravel learning tracker",
      body: "Bangun aplikasi LMS kecil dengan course, lesson, enrollment, progress, quiz attempt, policy, dan queue sertifikat.",
      acceptance: ["CRUD lengkap", "Relasi Eloquent benar", "Ada policy", "Ada test feature utama"],
    },
  }),
  topic({
    id: "testing",
    title: "Testing",
    subtitle: "Kepercayaan sebelum deploy",
    stage: "lanjutan",
    icon: "test-tube-2",
    color: "#10b981",
    soft: "var(--green-soft)",
    summary:
      "Bangun strategi test dari unit, integration, feature/API, database, browser smoke, coverage, sampai pipeline CI.",
    concepts: [
      "Test melindungi perilaku penting, bukan mengejar angka coverage semata.",
      "Unit test cepat untuk logika kecil, integration test memeriksa kontrak antar layer.",
      "Fixture database harus deterministik.",
      "Mock dipakai untuk boundary lambat atau eksternal, bukan untuk menyembunyikan desain buruk.",
      "CI harus menjalankan test yang relevan sebelum merge/deploy.",
    ],
    lessons: [
      makeLesson("Test pyramid dan risk-based testing", 25, "Pahami unit, integration, feature, e2e, smoke, dan kapan masing-masing digunakan.", "Buat matriks risiko fitur checkout.", "Test paling banyak ada di logika cepat."),
      makeLesson("Unit test", 35, "Tulis test fungsi pure, edge case, table-driven data, dan assertion jelas.", "Test fungsi priceAfterDiscount.", "Ada kasus normal, batas, dan invalid."),
      makeLesson("Feature/API test", 40, "Test request-response, validation, auth, status code, JSON shape, dan database effect.", "Test endpoint create course gagal validasi dan sukses.", "Test mengecek status dan data tersimpan."),
      makeLesson("Database fixture dan factory", 35, "Gunakan factory, seed minimal, transaction refresh, dan data unik.", "Buat factory user/course/enrollment.", "Test tidak bergantung urutan eksekusi."),
      makeLesson("Mock, fake, dan contract", 35, "Fake email, storage, queue, payment gateway, dan test contract response.", "Fake job sertifikat dalam test course complete.", "External service tidak dipanggil di CI."),
      makeLesson("CI dan coverage bermakna", 35, "Jalankan lint, test, coverage threshold selektif, dan report artifact.", "Buat workflow GitHub Actions untuk test PHP/JS.", "Build gagal jika test kritis gagal."),
    ],
    exercises: [
      { title: "Test plan", body: "Tulis test plan untuk login, create course, dan complete lesson." },
      { title: "Edge cases", body: "Cari 8 edge case untuk fungsi validasi password." },
      { title: "CI workflow", body: "Buat file workflow yang menjalankan install, lint, test, dan upload coverage." },
    ],
    quiz: [
      { q: "Test pyramid menyarankan...", choices: ["Lebih banyak test cepat di bawah", "Semua test harus e2e", "Tidak perlu unit test"], answer: 0 },
      { q: "Mock paling tepat untuk...", choices: ["Boundary eksternal lambat", "Semua class", "Menghindari assertion"], answer: 0 },
      { q: "Fixture test harus...", choices: ["Deterministik", "Acak total", "Tergantung jam produksi"], answer: 0 },
    ],
    flashcards: [
      { front: "Smoke test", back: "Test cepat untuk memastikan alur utama masih hidup." },
      { front: "Fixture", back: "Data atau setup yang dibutuhkan test." },
      { front: "Assertion", back: "Pernyataan yang harus benar agar test lulus." },
      { front: "Flaky test", back: "Test yang kadang gagal tanpa perubahan kode karena dependensi tidak stabil." },
    ],
    capstone: {
      title: "Test suite LMS",
      body: "Tulis test plan dan contoh test untuk auth, create course, complete lesson, dan policy access.",
      acceptance: ["Ada unit dan feature test", "Ada fixture jelas", "Ada CI workflow", "Ada daftar risiko yang belum dites"],
    },
  }),
  topic({
    id: "system-design",
    title: "System Design",
    subtitle: "Arsitektur aplikasi web",
    stage: "lanjutan",
    icon: "workflow",
    color: "#64748b",
    soft: "var(--surface-3)",
    summary:
      "Latih desain sistem dari requirement, API boundary, data model, cache, queue, scaling, failure mode, dan observability.",
    concepts: [
      "Desain dimulai dari requirement, constraint, dan tradeoff.",
      "API boundary harus stabil untuk client dan jelas untuk backend.",
      "Cache mempercepat baca tetapi menambah invalidation problem.",
      "Queue memindahkan kerja lambat dan meratakan beban.",
      "Observability membuat sistem bisa dipahami saat produksi bermasalah.",
    ],
    lessons: [
      makeLesson("Requirement dan constraint", 30, "Pisahkan functional, non-functional, traffic estimate, data size, dan SLA.", "Tulis requirement untuk aplikasi learning tracker.", "Ada asumsi angka yang eksplisit."),
      makeLesson("API boundary dan domain model", 40, "Rancang endpoint, event, entity, aggregate, dan ownership data.", "Desain API complete lesson.", "API tidak membocorkan detail database internal."),
      makeLesson("Database, cache, dan consistency", 45, "Pilih data store, indeks, cache key, TTL, invalidation, dan consistency model.", "Rancang cache leaderboard.", "Ada strategi invalidasi saat progress berubah."),
      makeLesson("Queue, event, dan async workflow", 40, "Pisahkan job lambat, retry, idempotency, dead letter, dan event naming.", "Desain generate certificate async.", "Job aman dijalankan lebih dari sekali."),
      makeLesson("Scaling dan resilience", 40, "Bahas load balancer, horizontal scaling, rate limit, circuit breaker, timeout, dan backpressure.", "Buat plan menghadapi traffic spike.", "Ada fallback untuk dependency gagal."),
      makeLesson("Observability dan tradeoff review", 35, "Tentukan log, metric, trace, alert, dashboard, dan runbook.", "Buat observability plan untuk checkout.", "Alert mengarah ke aksi, bukan noise."),
    ],
    exercises: [
      { title: "Design doc", body: "Tulis desain 1 halaman untuk fitur leaderboard realtime-lite." },
      { title: "Cache invalidation", body: "Rancang key dan invalidation untuk halaman profile progress." },
      { title: "Failure mode", body: "Buat tabel dependency, failure, dampak, mitigasi, dan alert." },
    ],
    quiz: [
      { q: "Idempotency berarti...", choices: ["Aman dipanggil ulang dengan hasil konsisten", "Selalu lebih cepat", "Tanpa database"], answer: 0 },
      { q: "Cache sulit terutama karena...", choices: ["Invalidation dan staleness", "Tidak bisa menyimpan string", "Hanya untuk CSS"], answer: 0 },
      { q: "Metric yang baik harus...", choices: ["Mengarah ke keputusan operasional", "Sebanyak mungkin tanpa konteks", "Hanya warna dashboard"], answer: 0 },
    ],
    flashcards: [
      { front: "SLA", back: "Komitmen level layanan seperti uptime atau latency." },
      { front: "Backpressure", back: "Mekanisme menahan beban agar sistem tidak runtuh." },
      { front: "Circuit breaker", back: "Pola menghentikan sementara panggilan ke dependency yang sedang gagal." },
      { front: "Trace", back: "Jejak request lintas service untuk melihat perjalanan dan timing." },
    ],
    capstone: {
      title: "Design doc learning platform",
      body: "Buat design doc untuk platform belajar: auth, course, progress, quiz, leaderboard, cache, queue, dan observability.",
      acceptance: ["Ada requirement dan estimasi", "Ada diagram komponen", "Ada data model", "Ada failure mode dan tradeoff"],
    },
  }),
  topic({
    id: "devops",
    title: "DevOps",
    subtitle: "Deploy, CI/CD, dan operasi",
    stage: "lanjutan",
    icon: "server-cog",
    color: "#f59e0b",
    soft: "var(--orange-soft)",
    summary:
      "Pelajari environment config, GitHub Actions, Docker, deployment, secret management, monitoring, rollback, dan release hygiene.",
    concepts: [
      "Build dan deploy harus repeatable, bukan ritual manual.",
      "Config berbeda dari code dan tidak boleh bocor ke repo.",
      "CI memberi sinyal sebelum merge, CD mengurangi langkah manual deploy.",
      "Container membantu konsistensi environment, bukan obat semua masalah.",
      "Rollback harus dirancang sebelum insiden terjadi.",
    ],
    lessons: [
      makeLesson("Environment dan config", 25, "Pisahkan env dev/staging/prod, secret, config, dan feature flag.", "Buat template .env.example tanpa secret.", "Repo tidak berisi credential asli."),
      makeLesson("GitHub Actions CI", 35, "Buat workflow install, lint, test, build, cache dependency, dan artifact.", "Tulis CI untuk website statis dan PHP test.", "Workflow gagal saat test gagal.", "name: ci\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: node --check app.js"),
      makeLesson("Docker basics", 40, "Pahami image, container, Dockerfile, layer cache, volume, network, dan compose.", "Dockerize aplikasi PHP dev.", "Container bisa dijalankan ulang konsisten."),
      makeLesson("Deployment strategies", 35, "Bandingkan static hosting, VPS, PaaS, blue-green, rolling, dan migration order.", "Rancang deploy Laravel dengan migration aman.", "Ada urutan build, migrate, release, verify."),
      makeLesson("Monitoring, logging, dan alerting", 35, "Kumpulkan log, metric, uptime, error rate, latency, dan alert threshold.", "Buat dashboard minimal untuk API.", "Alert punya owner dan runbook."),
      makeLesson("Rollback dan release notes", 30, "Buat checklist preflight, post-deploy verification, rollback, dan changelog.", "Tulis release note untuk versi 1.1.", "Rollback tidak bergantung memori operator."),
    ],
    exercises: [
      { title: "Static Pages deploy", body: "Aktifkan GitHub Pages dari branch main dan cek URL publik." },
      { title: "CI check", body: "Buat workflow yang menjalankan node --check app.js dan upload artifact statis." },
      { title: "Rollback drill", body: "Tulis langkah rollback jika deploy Laravel gagal setelah migration." },
    ],
    quiz: [
      { q: "Secret sebaiknya disimpan di...", choices: ["Secret manager atau environment protected", "README publik", "CSS variable"], answer: 0 },
      { q: "CI berjalan terutama untuk...", choices: ["Memberi sinyal otomatis sebelum merge", "Mengganti semua review", "Mendesain database"], answer: 0 },
      { q: "Rollback plan dibuat...", choices: ["Sebelum deploy", "Setelah semua rusak saja", "Tidak perlu ditulis"], answer: 0 },
    ],
    flashcards: [
      { front: "Artifact", back: "Hasil build yang siap diuji atau dideploy." },
      { front: "Feature flag", back: "Kontrol untuk mengaktifkan fitur tanpa deploy baru." },
      { front: "Blue-green", back: "Strategi deploy dengan dua environment untuk switching cepat." },
      { front: "Runbook", back: "Panduan operasional untuk menangani alert atau insiden." },
    ],
    capstone: {
      title: "Pipeline deploy statis dan Laravel",
      body: "Buat rancangan pipeline dari PR, CI, build, deploy Pages/staging, smoke test, dan rollback.",
      acceptance: ["Ada workflow YAML", "Ada secret plan", "Ada smoke test", "Ada rollback checklist"],
    },
  }),
  topic({
    id: "security",
    title: "Security",
    subtitle: "Pertahanan aplikasi web",
    stage: "lanjutan",
    icon: "shield-check",
    color: "#dc2626",
    soft: "var(--rose-soft)",
    summary:
      "Pelajari threat modeling, auth, session, XSS, CSRF, SQL injection, authorization, headers, secrets, dan secure deployment.",
    concepts: [
      "Security dimulai dari asset, actor, trust boundary, dan abuse case.",
      "Authentication membuktikan identitas, authorization menentukan izin.",
      "Input harus divalidasi, output harus di-escape sesuai konteks.",
      "Session dan token butuh expiry, rotation, dan storage yang aman.",
      "Security header dan dependency hygiene mengurangi permukaan serangan.",
    ],
    lessons: [
      makeLesson("Threat modeling ringan", 30, "Identifikasi asset, attacker, entry point, trust boundary, dan risiko prioritas.", "Buat threat model fitur login dan progress.", "Ada mitigasi untuk risiko tertinggi."),
      makeLesson("Auth, session, dan password", 40, "Gunakan password hashing, MFA, session cookie, SameSite, expiry, dan reset token.", "Rancang flow reset password aman.", "Token reset single-use dan punya expiry."),
      makeLesson("XSS dan output encoding", 35, "Bedakan reflected, stored, DOM XSS, dan konteks escape HTML/attribute/URL/JS.", "Cari titik output user-generated content.", "Konten user tidak dirender sebagai HTML mentah."),
      makeLesson("CSRF dan request integrity", 30, "Pahami CSRF token, SameSite cookie, method unsafe, dan double-submit pattern.", "Tambahkan CSRF plan untuk form delete.", "Aksi state-changing tidak bisa dipicu lintas situs."),
      makeLesson("SQL injection dan access control", 40, "Gunakan parameter binding, query builder, policy, RBAC/ABAC, dan object-level authorization.", "Audit endpoint update progress milik user lain.", "User tidak bisa akses object milik orang lain."),
      makeLesson("Headers, secrets, dan dependency", 35, "Atur CSP, HSTS, X-Frame-Options, dependency update, secret rotation, dan least privilege.", "Buat baseline header untuk aplikasi Laravel.", "Secret tidak muncul di client bundle atau repo."),
    ],
    exercises: [
      { title: "Abuse case", body: "Tulis 10 cara attacker bisa menyalahgunakan fitur upload avatar." },
      { title: "XSS fix", body: "Ubah render komentar agar aman dari script injection." },
      { title: "Access control matrix", body: "Buat matriks role admin, mentor, student untuk course dan progress." },
    ],
    quiz: [
      { q: "Authentication menjawab...", choices: ["Siapa kamu", "Apa warna tombol", "Berapa ukuran cache"], answer: 0 },
      { q: "SQL injection dicegah dengan...", choices: ["Prepared statement", "Heading h1", "Dark mode"], answer: 0 },
      { q: "CSRF menyerang terutama aksi...", choices: ["State-changing dengan kredensial korban", "CSS hover", "DNS lookup publik"], answer: 0 },
    ],
    flashcards: [
      { front: "Trust boundary", back: "Batas ketika data berpindah dari area yang dipercaya ke tidak dipercaya atau sebaliknya." },
      { front: "CSP", back: "Content Security Policy untuk membatasi sumber script, style, image, dan lainnya." },
      { front: "RBAC", back: "Role-based access control, izin berdasarkan role." },
      { front: "Least privilege", back: "Memberi akses minimum yang cukup untuk melakukan tugas." },
    ],
    capstone: {
      title: "Security review LMS",
      body: "Audit fitur auth, progress, komentar, upload, dan admin dashboard dengan threat model dan patch plan.",
      acceptance: ["Ada asset dan threat", "Ada access matrix", "Ada mitigasi OWASP", "Ada checklist deployment aman"],
    },
  }),
  topic({
    id: "performance",
    title: "Performance",
    subtitle: "Cepat, ringan, dan terukur",
    stage: "lanjutan",
    icon: "gauge",
    color: "#0f766e",
    soft: "var(--green-soft)",
    summary:
      "Optimalkan Core Web Vitals, asset loading, JavaScript, rendering, database query, caching, dan performance budget.",
    concepts: [
      "Performance harus diukur dengan metrik dan perangkat target.",
      "Core Web Vitals mencakup loading, interactivity, dan visual stability.",
      "Asset gambar, font, CSS, dan JS sering menjadi bottleneck pertama.",
      "Backend latency dan query lambat langsung mempengaruhi UX.",
      "Budget performa menjaga kualitas saat fitur bertambah.",
    ],
    lessons: [
      makeLesson("Core Web Vitals", 30, "Pahami LCP, INP, CLS, TTFB, lab vs field data, dan prioritas optimasi.", "Audit satu halaman dengan Lighthouse atau WebPageTest.", "Ada metrik baseline sebelum patch."),
      makeLesson("Asset loading", 35, "Optimalkan gambar, font display, preload kritis, lazy loading, compression, dan cache.", "Ubah gambar hero menjadi ukuran responsif.", "LCP asset tidak terlambat dimuat."),
      makeLesson("CSS dan rendering cost", 30, "Kurangi layout shift, style recalculation, animasi mahal, dan selector kompleks.", "Perbaiki komponen yang berubah tinggi saat loading.", "CLS mendekati nol."),
      makeLesson("JavaScript performance", 40, "Kurangi bundle, defer script, split code, debounce, memoization, dan long task.", "Profil interaksi search yang lambat.", "Input tetap responsif saat data banyak."),
      makeLesson("Database dan API performance", 40, "Optimalkan query, pagination, N+1, index, response shape, compression, dan caching.", "Perbaiki endpoint leaderboard lambat.", "P95 latency turun dengan bukti."),
      makeLesson("Budget, monitoring, dan regression", 35, "Buat performance budget, CI check, RUM, alert, dan regression review.", "Tentukan budget JS, image, LCP, INP.", "Build gagal jika asset melewati budget kritis."),
    ],
    exercises: [
      { title: "Lighthouse baseline", body: "Catat skor, LCP, INP, CLS, dan tiga rekomendasi paling berdampak." },
      { title: "Asset budget", body: "Tentukan batas ukuran CSS, JS, gambar, dan font untuk halaman landing." },
      { title: "API latency plan", body: "Tulis rencana menurunkan p95 endpoint dashboard dari 900ms ke 300ms." },
    ],
    quiz: [
      { q: "CLS mengukur...", choices: ["Perggeseran layout visual", "Jumlah commit Git", "Ukuran database"], answer: 0 },
      { q: "Lazy loading cocok untuk...", choices: ["Media di luar viewport awal", "CSS kritis pertama", "Token auth"], answer: 0 },
      { q: "Performance budget berguna untuk...", choices: ["Mencegah regresi kualitas", "Menghapus semua gambar", "Mengganti testing"], answer: 0 },
    ],
    flashcards: [
      { front: "LCP", back: "Largest Contentful Paint, waktu elemen konten terbesar terlihat." },
      { front: "INP", back: "Interaction to Next Paint, responsivitas interaksi pengguna." },
      { front: "TTFB", back: "Time to First Byte, waktu sampai byte pertama response diterima." },
      { front: "P95", back: "Persentil ke-95, 95% request lebih cepat dari nilai ini." },
    ],
    capstone: {
      title: "Performance audit fullstack",
      body: "Audit satu halaman aplikasi dari browser sampai database dan buat patch plan berbasis metrik.",
      acceptance: ["Ada baseline", "Ada prioritas dampak", "Ada budget", "Ada bukti perbaikan setelah patch"],
    },
  }),
];

const STAGE_LABEL = {
  fondasi: "Fondasi",
  backend: "Backend",
  lanjutan: "Lanjutan",
};

const BADGES = [
  { id: "starter", title: "Starter", target: 1, icon: "sparkles" },
  { id: "ten", title: "10 Lessons", target: 10, icon: "badge-check" },
  { id: "half", title: "Half Path", targetPercent: 50, icon: "milestone" },
  { id: "complete", title: "Full Path", targetPercent: 100, icon: "trophy" },
];

const FEATURE_HUB = [
  { id: "lessons", title: "Learning Journey", meta: "Sesi berurutan", icon: "route" },
  { id: "playground", title: "Playground", meta: "HTML/CSS/JS", icon: "code-2" },
  { id: "game", title: "Mini Games", meta: "Cocokkan istilah", icon: "gamepad-2" },
  { id: "challenge", title: "Coding Challenges", meta: "Latihan harian", icon: "terminal" },
  { id: "typing", title: "Latihan Ketik", meta: "Akurasi kode", icon: "keyboard" },
  { id: "review", title: "Review", meta: "Flashcard", icon: "repeat-2" },
  { id: "speak", title: "Bicara Coding", meta: "Jelaskan konsep", icon: "messages-square" },
  { id: "capstone", title: "Badges & Milestone", meta: "XP lokal", icon: "badge-check" },
];

const BEGINNER_KITS = {
  html: {
    plain: "HTML adalah kerangka halaman web. Bayangkan seperti susunan ruangan di rumah: browser perlu tahu mana judul, isi, navigasi, dan tombol sebelum halaman bisa terlihat rapi.",
    setup: "Cukup siapkan editor teks seperti VS Code dan satu folder baru bernama belajar-html.",
    firstWin: "Simpan satu file bernama index.html lalu buka dua kali di browser sampai judul halaman terlihat.",
    terms: [["Tag", "Penanda seperti <p> atau <button> yang memberi arti pada konten."], ["Elemen", "Satu bagian HTML lengkap, misalnya heading beserta teksnya."], ["Atribut", "Informasi tambahan pada tag, misalnya href untuk alamat link."]],
    starter: "<!doctype html>\n<html lang=\"id\">\n  <head><title>Latihan pertama</title></head>\n  <body>\n    <h1>Halo, web!</h1>\n    <p>Saya sedang belajar HTML.</p>\n  </body>\n</html>",
    codeTip: "Mulai dari h1 dan p. Simpan file, lalu refresh browser setiap kali ada perubahan.",
    pitfalls: ["Memakai div untuk semua hal tanpa memberi makna pada konten.", "Melewati label saat membuat form.", "Mengubah banyak elemen sekaligus sehingga sulit tahu sumber masalah."],
  },
  git: {
    plain: "Git adalah catatan riwayat perubahan proyek. Ia memungkinkan kamu kembali ke versi yang aman ketika eksperimen membuat kode rusak.",
    setup: "Install Git, buka terminal di folder proyek, lalu cek dengan perintah git --version.",
    firstWin: "Buat satu file, simpan sebagai commit pertama, lalu lihat riwayatnya dengan git log.",
    terms: [["Repository", "Folder proyek yang riwayat perubahannya dikelola Git."], ["Commit", "Foto kecil kondisi proyek pada satu waktu."], ["Branch", "Jalur kerja terpisah untuk mencoba perubahan tanpa mengganggu jalur utama."]],
    starter: "git init\ngit add .\ngit commit -m \"Mulai belajar Git\"\ngit status",
    codeTip: "Jalankan satu perintah, baca hasilnya, lalu lanjut ke perintah berikutnya. Git selalu memberi petunjuk lewat status.",
    pitfalls: ["Melakukan commit besar tanpa pesan yang menjelaskan perubahan.", "Mengabaikan git status sebelum add atau commit.", "Menyimpan password atau file .env ke repository."],
  },
  css: {
    plain: "CSS mengatur tampilan HTML: warna, ukuran, jarak, dan posisi. HTML menjelaskan isi; CSS menjelaskan bagaimana isi itu terlihat.",
    setup: "Gunakan file index.html dan styles.css dalam folder yang sama, lalu hubungkan dengan tag link.",
    firstWin: "Ubah warna judul dan beri ruang pada satu kartu sampai perubahan terlihat di browser.",
    terms: [["Selector", "Cara memilih elemen yang ingin diberi style."], ["Property", "Hal yang ingin diatur, misalnya color atau margin."], ["Box model", "Isi, padding, border, dan margin yang menentukan ruang sebuah elemen."]],
    starter: "body { font-family: system-ui, sans-serif; }\n.card { padding: 16px; border: 1px solid #dce2ec; }\nh1 { color: #f97316; }",
    codeTip: "Mulai dari satu selector dan satu property. Gunakan DevTools browser untuk melihat style yang benar-benar aktif.",
    pitfalls: ["Menggunakan posisi absolut untuk layout biasa.", "Menambah margin acak tanpa memahami box model.", "Menyalin CSS tanpa mengecek selector mana yang cocok."],
  },
  "web-fundamental": {
    plain: "Web bekerja lewat percakapan antara browser dan server. Browser meminta halaman, server mengirim respons, lalu browser menampilkan hasilnya.",
    setup: "Kamu hanya perlu browser dengan DevTools. Buka tab Network untuk melihat request saat halaman dimuat.",
    firstWin: "Buka satu website, reload, lalu temukan request HTML dan status 200 di Network.",
    terms: [["Request", "Pesan dari browser yang meminta data atau halaman."], ["Response", "Jawaban dari server untuk request tersebut."], ["HTTP status", "Kode hasil seperti 200 berhasil atau 404 tidak ditemukan."]],
    starter: "fetch(\"/api/profile\")\n  .then((response) => response.json())\n  .then((data) => console.log(data));",
    codeTip: "Perhatikan bahwa fetch belum berarti data siap. Data baru bisa dipakai setelah response diubah menjadi JSON.",
    pitfalls: ["Menganggap browser dan server menjalankan kode yang sama.", "Tidak memeriksa status response ketika request gagal.", "Mencampur masalah jaringan dengan masalah tampilan tanpa melihat DevTools."],
  },
  javascript: {
    plain: "JavaScript membuat halaman bereaksi terhadap pengguna. Ia bisa membaca data, mengubah tampilan, memeriksa input, dan berkomunikasi dengan server.",
    setup: "Gunakan browser console untuk mencoba satu baris kode. Tidak perlu framework saat belajar dasar.",
    firstWin: "Buat tombol yang mengubah teks saat diklik.",
    terms: [["Variable", "Nama untuk menyimpan nilai agar bisa dipakai lagi."], ["Function", "Kumpulan langkah yang dapat dipanggil berulang."], ["Event", "Kejadian seperti klik tombol atau input pengguna."]],
    starter: "const button = document.querySelector(\"button\");\nbutton.addEventListener(\"click\", () => {\n  document.querySelector(\"#status\").textContent = \"Berhasil diklik\";\n});",
    codeTip: "Pastikan elemen HTML sudah ada sebelum dicari dengan querySelector. Coba console.log untuk mengecek nilainya.",
    pitfalls: ["Menulis banyak kode sebelum mencoba bagian kecilnya.", "Mengubah let menjadi const tanpa memahami kapan nilainya berubah.", "Mengabaikan error merah di console."],
  },
  "debugging-backend": {
    plain: "Debugging backend adalah proses mencari penyebab request gagal di server. Mulailah dari gejala kecil, baca log, lalu uji satu dugaan pada satu waktu.",
    setup: "Siapkan terminal, log aplikasi, dan satu request yang bisa diulang. Jangan menebak tanpa bukti dari log.",
    firstWin: "Kirim request sederhana lalu temukan status, pesan error, dan request id di log.",
    terms: [["Log", "Catatan kejadian di aplikasi saat berjalan."], ["Stack trace", "Jejak fungsi yang menunjukkan lokasi error terjadi."], ["Reproduksi", "Langkah yang bisa diulang untuk memunculkan bug yang sama."]],
    starter: "try {\n  const result = await service.load(id);\n  console.log({ id, result });\n} catch (error) {\n  console.error({ id, message: error.message });\n}",
    codeTip: "Catat input yang aman untuk ditulis di log. Jangan pernah mencetak password, token, atau data pribadi.",
    pitfalls: ["Menghapus error tanpa mencari penyebab awalnya.", "Menguji banyak perubahan sekaligus.", "Membaca log produksi tanpa menyaring informasi sensitif."],
  },
  sql: {
    plain: "SQL adalah bahasa untuk meminta dan mengubah data di database. Mulai dari membaca tabel kecil sebelum mencoba query yang lebih rumit.",
    setup: "Gunakan database lokal atau playground SQL. Buat tabel users kecil dengan beberapa data contoh.",
    firstWin: "Tampilkan semua user, lalu filter satu user berdasarkan email.",
    terms: [["Table", "Tempat data tersusun dalam baris dan kolom."], ["Row", "Satu data, misalnya satu user."], ["Query", "Instruksi SQL untuk membaca atau mengubah data."]],
    starter: "SELECT id, name, email\nFROM users\nWHERE email = 'ada@example.com'\nORDER BY name;",
    codeTip: "Tulis SELECT dan FROM dulu. Tambahkan WHERE hanya setelah hasil awal sudah benar.",
    pitfalls: ["Menjalankan UPDATE atau DELETE tanpa WHERE.", "Memilih semua kolom saat hanya butuh beberapa.", "Menggabungkan tabel sebelum memahami relasinya."],
  },
  "database-design": {
    plain: "Database design adalah cara menyusun data agar mudah disimpan, dicari, dan diubah. Mulailah dari benda nyata seperti user, course, dan lesson.",
    setup: "Gambar relasi di kertas terlebih dahulu. Tentukan satu tabel untuk satu jenis data utama.",
    firstWin: "Buat tabel courses dan lessons, lalu hubungkan lesson ke satu course dengan course_id.",
    terms: [["Primary key", "Id unik untuk setiap baris."], ["Foreign key", "Kolom yang menunjuk ke data di tabel lain."], ["Relation", "Hubungan antar data, misalnya satu course punya banyak lesson."]],
    starter: "CREATE TABLE courses (\n  id INTEGER PRIMARY KEY,\n  title VARCHAR(120) NOT NULL\n);\n\nCREATE TABLE lessons (\n  id INTEGER PRIMARY KEY,\n  course_id INTEGER NOT NULL,\n  title VARCHAR(120) NOT NULL\n);",
    codeTip: "Beri nama tabel dan kolom secara konsisten. Coba masukkan dua course dan beberapa lesson untuk melihat relasinya.",
    pitfalls: ["Menyimpan daftar panjang dalam satu kolom teks.", "Tidak menentukan data mana yang harus unik.", "Membuat relasi tanpa memikirkan data yang dihapus."],
  },
  php: {
    plain: "PHP menjalankan kode di server lalu mengirim hasilnya ke browser. Pemula cukup fokus pada data, kondisi, function, dan output yang aman.",
    setup: "Install PHP atau gunakan Laragon/XAMPP. Cek instalasi dengan php -v di terminal.",
    firstWin: "Jalankan satu file PHP yang mencetak nama course ke halaman browser.",
    terms: [["Variable", "Tempat menyimpan nilai yang diawali tanda $."], ["Array", "Kumpulan data dalam satu variable."], ["Function", "Blok kode bernama yang menerima input dan memberi hasil."]],
    starter: "<?php\n$title = 'Belajar PHP';\nfunction greeting(string $name): string {\n  return \"Halo, {$name}!\";\n}\necho greeting($title);",
    codeTip: "Mulai dengan satu file. Refresh browser setelah menyimpan dan baca error PHP dari atas ke bawah.",
    pitfalls: ["Mencampur HTML, query, dan validasi dalam satu file besar.", "Mempercayai input user tanpa validasi server.", "Menampilkan data mentah tanpa escaping."],
  },
  laravel: {
    plain: "Laravel adalah framework PHP yang memberi struktur siap pakai untuk route, controller, database, validasi, dan tampilan. Kamu tidak perlu menghafal semuanya sekaligus.",
    setup: "Pastikan PHP dan Composer tersedia. Buat project Laravel lalu jalankan php artisan serve.",
    firstWin: "Buka route sederhana yang menampilkan daftar course dari controller ke Blade.",
    terms: [["Route", "Alamat yang mengarahkan request ke kode aplikasi."], ["Controller", "Tempat mengatur alur request dan menyiapkan data."], ["Blade", "Template Laravel untuk menampilkan HTML."]],
    starter: "Route::get('/hello', function () {\n    return view('hello', ['name' => 'Pemula']);\n});",
    codeTip: "Ikuti alur route ke controller lalu ke view. Jika halaman kosong, cek route:list dan log Laravel terlebih dahulu.",
    pitfalls: ["Menaruh seluruh logika di controller.", "Melewati validasi request karena form terlihat benar di browser.", "Membuat query di dalam loop tanpa eager loading."],
  },
  testing: {
    plain: "Testing adalah cara memberi bukti bahwa perilaku penting masih bekerja setelah kode berubah. Mulai dari satu fungsi kecil yang hasilnya mudah diprediksi.",
    setup: "Jalankan test bawaan project sekali sebelum menambah test. Ini memastikan lingkunganmu sudah siap.",
    firstWin: "Tulis satu test untuk function diskon: harga normal, batas nol, dan input tidak valid.",
    terms: [["Assertion", "Pernyataan hasil yang diharapkan dari test."], ["Fixture", "Data contoh yang dipakai test."], ["Regression", "Bug lama yang muncul kembali setelah perubahan."]],
    starter: "it('menghitung diskon', () => {\n  expect(priceAfterDiscount(100000, 10)).toBe(90000);\n});",
    codeTip: "Nama test sebaiknya menjelaskan perilaku, bukan nama fungsi saja. Jalankan test setiap perubahan kecil.",
    pitfalls: ["Menguji detail implementasi alih-alih hasil yang dirasakan user.", "Membuat satu test bergantung pada test lain.", "Mengabaikan test gagal dengan cara menonaktifkannya."],
  },
  "system-design": {
    plain: "System design adalah cara memecah aplikasi besar menjadi bagian yang jelas. Untuk pemula, mulai dari alur satu user, satu request, dan satu penyimpanan data.",
    setup: "Gunakan kertas atau diagram sederhana. Tulis apa yang masuk, diproses, disimpan, lalu dikembalikan ke user.",
    firstWin: "Gambar alur user menyelesaikan lesson: browser, API, database, lalu respons sukses.",
    terms: [["Client", "Aplikasi yang dipakai user, misalnya browser."], ["Service", "Bagian aplikasi yang menangani satu tanggung jawab."], ["Database", "Penyimpanan data aplikasi yang terstruktur."]],
    starter: "Browser -> API -> Service -> Database\n                    |\n                    -> Cache (opsional)",
    codeTip: "Sebutkan tanggung jawab setiap kotak dalam diagram. Hindari menambahkan layanan baru sebelum ada masalah yang jelas.",
    pitfalls: ["Memulai dari teknologi besar, bukan kebutuhan user.", "Membuat diagram tanpa alur data.", "Menganggap satu desain cocok untuk semua skala aplikasi."],
  },
  devops: {
    plain: "DevOps membantu kode berpindah dari komputer developer ke lingkungan yang aman untuk dipakai user. Mulai dari otomatisasi kecil yang bisa kamu lihat hasilnya.",
    setup: "Gunakan repository GitHub dan satu workflow sederhana. Jangan mulai dari infrastruktur kompleks.",
    firstWin: "Buat workflow yang menjalankan test setiap ada push ke branch utama.",
    terms: [["CI", "Otomatisasi untuk menjalankan check dan test saat kode berubah."], ["Deploy", "Proses mempublikasikan aplikasi ke server."], ["Environment", "Konfigurasi berbeda untuk lokal, staging, dan produksi."]],
    starter: "name: Check\non: [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: echo \"Jalankan test di sini\"",
    codeTip: "Workflow YAML sangat sensitif terhadap spasi. Mulai dari workflow kecil dan lihat log tiap job di GitHub Actions.",
    pitfalls: ["Menyimpan secret langsung di file workflow.", "Deploy tanpa test minimum.", "Mengubah konfigurasi produksi tanpa cara rollback."],
  },
  security: {
    plain: "Security melindungi data dan aksi user dari akses yang tidak semestinya. Dasar terpenting adalah memeriksa input, identitas user, dan izin sebelum melakukan tindakan.",
    setup: "Buat daftar data sensitif di proyekmu: password, token, email, dan data pembayaran. Data ini tidak boleh masuk log atau repository.",
    firstWin: "Tambahkan validasi input dan pastikan user hanya bisa mengubah data miliknya sendiri.",
    terms: [["Authentication", "Proses membuktikan siapa user yang sedang masuk."], ["Authorization", "Aturan tentang aksi apa yang boleh dilakukan user."], ["Validation", "Pemeriksaan bahwa input memiliki bentuk dan nilai yang aman."]],
    starter: "const query = 'SELECT id, email FROM users WHERE email = ?';\nconst [rows] = await db.execute(query, [email]);",
    codeTip: "Gunakan parameter binding untuk data dari user. Jangan menyusun query SQL dengan menggabungkan string input.",
    pitfalls: ["Memeriksa login tetapi lupa memeriksa kepemilikan data.", "Menaruh token di source code atau screenshot.", "Menampilkan pesan error internal langsung ke user."],
  },
  performance: {
    plain: "Performance membuat aplikasi terasa cepat dan stabil. Untuk pemula, ukur dulu apa yang lambat sebelum mencoba optimasi.",
    setup: "Gunakan tab Performance dan Network di browser. Catat waktu muat halaman sebelum melakukan perubahan.",
    firstWin: "Temukan satu gambar besar atau request lambat, lalu bandingkan hasil sebelum dan sesudah perbaikan.",
    terms: [["Latency", "Waktu tunggu sebelum data mulai diterima."], ["Cache", "Penyimpanan sementara agar data tidak perlu dibuat ulang."], ["Bundle", "Kumpulan file JavaScript atau CSS yang dikirim ke browser."]],
    starter: "performance.mark('start');\n// jalankan pekerjaan yang ingin diukur\nperformance.mark('end');\nperformance.measure('pekerjaan', 'start', 'end');\nconsole.log(performance.getEntriesByName('pekerjaan'));",
    codeTip: "Jangan mengandalkan perasaan. Simpan angka baseline lalu ubah satu hal dan ukur lagi.",
    pitfalls: ["Mengoptimasi tanpa metrik awal.", "Memuat gambar besar untuk thumbnail kecil.", "Menambah cache tanpa tahu kapan cache harus diperbarui."],
  },
};

const BEGINNER_WHY = {
  html: "HTML membuat browser, mesin pencari, dan pembaca layar memahami isi halamanmu. Tanpa struktur yang jelas, CSS dan JavaScript akan lebih sulit dirawat.",
  git: "Git memberi rasa aman saat bereksperimen karena setiap perubahan penting dapat dilihat dan dipulihkan. Ini juga menjadi cara standar bekerja bersama tim.",
  css: "CSS membuat informasi mudah dibaca dan nyaman dipakai di layar kecil maupun besar. Tampilan yang rapi membantu user menemukan aksi penting lebih cepat.",
  "web-fundamental": "Memahami request dan response membuatmu lebih cepat membedakan masalah browser, API, server, dan jaringan saat aplikasi tidak bekerja.",
  javascript: "JavaScript membuat halaman merespons tindakan user. Dasar yang kuat membantu kamu belajar framework tanpa hanya menghafal pola.",
  "debugging-backend": "Kemampuan membaca log dan mengulang bug menghemat waktu saat aplikasi nyata gagal. Ini lebih berguna daripada menebak-nebak penyebab error.",
  sql: "SQL diperlukan untuk mengambil data yang benar dan efisien. Hampir semua aplikasi menyimpan user, transaksi, atau konten di database.",
  "database-design": "Desain data yang baik mencegah duplikasi dan data membingungkan sejak awal. Perbaikan struktur database setelah aplikasi besar jauh lebih mahal.",
  php: "PHP membantu kamu memahami proses di sisi server: menerima input, menjalankan aturan bisnis, dan mengirim hasil aman ke browser.",
  laravel: "Laravel mempercepat pembuatan aplikasi PHP, tetapi konsep di balik route, validation, database, dan auth juga berguna di framework lain.",
  testing: "Test memberi alarm saat perubahan merusak perilaku penting. Dengan test kecil, kamu dapat refactor lebih percaya diri.",
  "system-design": "System design membantumu melihat bagaimana semua bagian aplikasi bekerja bersama sebelum kode menjadi besar dan sulit diubah.",
  devops: "DevOps memastikan kode yang sudah berjalan di komputer tetap dapat diuji dan dipublikasikan secara konsisten untuk user lain.",
  security: "Security menjaga data user dan tindakan penting agar tidak bisa diakses sembarang orang. Kebiasaan kecil di awal mencegah masalah besar di produksi.",
  performance: "Performance membuat aplikasi terasa cepat dan tidak menghabiskan sumber daya. Pengukuran dasar membantu kamu memperbaiki masalah yang benar-benar dirasakan user.",
};

const state = {
  activeTopicId: TOPICS.some((item) => item.id === location.hash.slice(1)) ? location.hash.slice(1) : TOPICS[0].id,
  activeTab: "overview",
  activeLessonIndex: 0,
  view: "path",
  stageFilter: "all",
  search: "",
  flashRevealed: false,
  flashIndex: 0,
  quizMessage: "",
  speakMessage: "",
};

let progress = readProgress();

function readProgress() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return parsed && typeof parsed === "object" ? { completed: {}, quiz: {}, recall: {}, speak: {}, ...parsed } : { completed: {}, quiz: {}, recall: {}, speak: {} };
  } catch {
    return { completed: {}, quiz: {}, recall: {}, speak: {} };
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function lessonKey(topicId, lessonIndex) {
  return `${topicId}:${lessonIndex}`;
}

function recallKey(topicId, lessonIndex) {
  return `${topicId}:${lessonIndex}`;
}

function getRecallQuestion(item, lessonIndex) {
  const lesson = item.lessons[lessonIndex];
  const decoys = item.lessons.filter((_, index) => index !== lessonIndex).slice(0, 2).map((entry) => entry.summary);
  const answer = lessonIndex % 3;
  const choices = [...decoys];
  choices.splice(answer, 0, lesson.summary);

  return {
    prompt: `Apa fokus utama sesi \"${lesson.title}\"?`,
    choices,
    answer,
  };
}

function recallCompleted(topicId, lessonIndex) {
  return Boolean(progress.recall?.[recallKey(topicId, lessonIndex)]?.passed);
}

function renderRecallGate(item, lessonIndex) {
  const lesson = item.lessons[lessonIndex];
  const question = getRecallQuestion(item, lessonIndex);
  const complete = recallCompleted(item.id, lessonIndex);

  if (complete) {
    return `
      <section class="recall-gate recall-complete">
        <div class="recall-complete-icon">${icon("brain-circuit")}</div>
        <div>
          <span class="eyebrow">Checkpoint selesai</span>
          <h2>Siap melanjutkan</h2>
          <p>Recall dan pertanyaan fokus sesi sudah tersimpan. Kamu sekarang dapat menandai sesi selesai atau membuka sesi berikutnya.</p>
        </div>
      </section>
    `;
  }

  return `
    <section class="recall-gate">
      <div class="recall-gate-head">
        <span class="recall-step">1</span>
        <div>
          <span class="eyebrow">Recall sebelum lanjut</span>
          <h2>Periksa pemahaman sebelum pindah sesi</h2>
          <p>Setelah membaca dan mencoba latihan, jawab tanpa membuka kembali catatan. Ini membantu kamu mengingat inti sesi sebelum melanjutkan.</p>
        </div>
      </div>
      <label class="recall-input-label" for="recallText">Tanpa melihat catatan, apa yang kamu ingat atau perkirakan tentang <strong>${lesson.title}</strong>?</label>
      <textarea id="recallText" class="recall-textarea" rows="4" minlength="12" placeholder="Tulis minimal satu kalimat..." spellcheck="true"></textarea>
      <fieldset class="recall-question">
        <legend><span class="recall-step">2</span>${question.prompt}</legend>
        ${question.choices
          .map(
            (choice, index) => `
              <label class="recall-choice">
                <input type="radio" name="recallAnswer" value="${index}">
                <span>${choice}</span>
              </label>
            `
          )
          .join("")}
      </fieldset>
      <div class="recall-actions">
        <p class="recall-feedback" id="recallFeedback" aria-live="polite"></p>
        <button class="solid-btn" type="button" data-action="submit-recall">${icon("brain-circuit")}Selesaikan checkpoint</button>
      </div>
    </section>
  `;
}

function totalLessons() {
  return TOPICS.reduce((sum, item) => sum + item.lessons.length, 0);
}

function completedLessons() {
  return Object.values(progress.completed).filter(Boolean).length;
}

function topicCompleted(topicId) {
  const item = getTopic(topicId);
  return item.lessons.filter((_, index) => progress.completed[lessonKey(topicId, index)]).length;
}

function topicPercent(topicId) {
  const item = getTopic(topicId);
  return Math.round((topicCompleted(topicId) / item.lessons.length) * 100);
}

function overallPercent() {
  return Math.round((completedLessons() / totalLessons()) * 100);
}

function getTopic(id = state.activeTopicId) {
  return TOPICS.find((item) => item.id === id) || TOPICS[0];
}

function getBeginnerKit(item) {
  return BEGINNER_KITS[item.id] || BEGINNER_KITS.html;
}

function getBeginnerWhy(item) {
  return BEGINNER_WHY[item.id] || `Memahami ${item.title} membuat topik berikutnya lebih mudah dipelajari dan dipraktikkan.`;
}

function beginnerLessonSteps(item, lesson) {
  const kit = getBeginnerKit(item);
  return [
    ["Siapkan ruang belajar", kit.setup],
    ["Pahami target kecil", lesson.summary],
    ["Coba kemenangan pertama", kit.firstWin],
    ["Kerjakan latihan", lesson.practice],
    ["Cocokkan hasil", lesson.checkpoint],
  ];
}

function lessonPageHref(topicId, lessonIndex) {
  const prefix = IS_LESSON_PAGE ? "../../../" : "";
  return `${prefix}materi/${topicId}/${String(lessonIndex + 1).padStart(2, "0")}/index.html`;
}

function pathRootHref() {
  return IS_LESSON_PAGE ? "../../../" : "./";
}

function visibleTopics() {
  const q = state.search.trim().toLowerCase();
  return TOPICS.filter((item) => {
    const matchStage = state.stageFilter === "all" || item.stage === state.stageFilter;
    const haystack = `${item.title} ${item.subtitle} ${item.summary} ${STAGE_LABEL[item.stage]}`.toLowerCase();
    return matchStage && (!q || haystack.includes(q));
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function icon(name) {
  return `<i data-lucide="${name}" aria-hidden="true"></i>`;
}

function styleVars(item) {
  return `--accent:${item.color};--soft:${item.soft}`;
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function render() {
  const active = getTopic();
  document.title = `${active.title} - Fullstack Sheets`;
  document.getElementById("currentTopicTitle").textContent = active.title;
  renderAppNav();
  renderStats();
  renderNav();
  renderPathMap();
  renderTopicPanel();
  renderRail();
  renderLessonWorkspace();
  syncView();
  drawPathCanvas();
  refreshIcons();
}

function renderAppNav() {
  const activeActions = {
    "show-path": state.activeTab === "overview",
    "show-playground": state.activeTab === "playground",
    "show-challenges": state.activeTab === "challenge",
    "show-review": state.activeTab === "review",
    "show-speak": state.activeTab === "speak",
    "show-badges": state.activeTab === "capstone",
  };
  document.querySelectorAll(".app-nav-link").forEach((button) => {
    button.classList.toggle("active", state.view === "path" && Boolean(activeActions[button.dataset.action]));
  });
}

function syncView() {
  const pathWorkspace = document.getElementById("pathWorkspace");
  const lessonWorkspace = document.getElementById("lessonWorkspace");
  const lessonOpen = state.view === "lesson";
  pathWorkspace.hidden = lessonOpen;
  lessonWorkspace.hidden = !lessonOpen;
  document.body.classList.toggle("lesson-view", lessonOpen);
}

function renderStats() {
  const statGrid = document.getElementById("statGrid");
  const exercises = TOPICS.reduce((sum, item) => sum + item.exercises.length, 0);
  statGrid.innerHTML = [
    ["Topik", TOPICS.length],
    ["Materi", totalLessons()],
    ["Latihan", exercises],
    ["Progress", `${overallPercent()}%`],
  ]
    .map(([label, value]) => `<div class="stat-card"><strong>${value}</strong><span>${label}</span></div>`)
    .join("");
}

function renderNav() {
  const nav = document.getElementById("topicNav");
  const items = visibleTopics();
  nav.innerHTML = items.length
    ? items
        .map((item) => {
          const active = item.id === state.activeTopicId ? "active" : "";
          return `
            <a class="topic-link ${active}" href="#${item.id}" data-topic="${item.id}" style="${styleVars(item)}">
              <span class="topic-icon">${icon(item.icon)}</span>
              <span>
                <strong>${item.title}</strong>
                <small>${STAGE_LABEL[item.stage]} - ${item.lessons.length} materi</small>
              </span>
              <span class="topic-percent">${topicPercent(item.id)}%</span>
            </a>
          `;
        })
        .join("")
    : `<div class="empty-state">Tidak ada topik yang cocok.</div>`;
}

function renderPathMap() {
  const map = document.getElementById("pathMap");
  const items = visibleTopics();
  map.innerHTML = items.length
    ? items
        .map((item) => {
          const topicNumber = TOPICS.findIndex((topicItem) => topicItem.id === item.id) + 1;
          const percent = topicPercent(item.id);
          const active = item.id === state.activeTopicId ? "active" : "";
          const complete = topicCompleted(item.id);
          return `
            <article class="topic-card ${active}" data-topic="${item.id}" style="${styleVars(item)}">
              <div class="topic-card-head">
                <span class="topic-step">${String(topicNumber).padStart(2, "0")}</span>
                <span class="mini-icon">${icon(item.icon)}</span>
                <span class="stage-pill">${STAGE_LABEL[item.stage]}</span>
              </div>
              <div>
                <h3>${item.title}</h3>
                <p>${item.summary}</p>
              </div>
              <div class="topic-card-foot">
                <span>${complete}/${item.lessons.length} sesi</span>
                <a href="${lessonPageHref(item.id, complete < item.lessons.length ? complete : 0)}">Buka</a>
              </div>
              <div class="progress-line" aria-label="Progress ${item.title} ${percent}%">
                <span style="width:${percent}%"></span>
              </div>
            </article>
          `;
        })
        .join("")
    : `<div class="empty-state">Filter terlalu sempit. Ubah kata kunci atau tahap.</div>`;
}

function renderTopicPanel() {
  const item = getTopic();
  const nextLessonIndex = item.lessons.findIndex((_, index) => !progress.completed[lessonKey(item.id, index)]);
  const startLessonIndex = nextLessonIndex >= 0 ? nextLessonIndex : 0;
  const tabs = [
    ["overview", "Ringkasan", "layout-dashboard"],
    ["lessons", "Materi", "list-checks"],
    ["playground", "Playground", "code-2"],
    ["game", "Mini Game", "gamepad-2"],
    ["challenge", "Challenge", "terminal"],
    ["typing", "Typing", "keyboard"],
    ["quiz", "Quiz", "circle-help"],
    ["review", "Review", "repeat-2"],
    ["speak", "Bicara", "messages-square"],
    ["capstone", "Milestone", "flag"],
  ];

  document.getElementById("topicPanel").innerHTML = `
    <div class="topic-panel-header" style="${styleVars(item)}">
      <div class="topic-heading">
        <span class="mini-icon">${icon(item.icon)}</span>
        <div>
          <span class="eyebrow">${STAGE_LABEL[item.stage]} - ${item.subtitle}</span>
          <h2>${item.title}</h2>
          <p>${item.summary}</p>
        </div>
      </div>
      <div class="topic-panel-actions">
        <span>${item.lessons.length} sesi - ${item.lessons.reduce((total, lesson) => total + lesson.minutes, 0)} menit</span>
        <a class="solid-btn" href="${lessonPageHref(item.id, startLessonIndex)}">${icon("play")}Mulai topik</a>
      </div>
      <div class="tabs" role="tablist" aria-label="Bagian materi">
        ${tabs
          .map(
            ([id, label, iconName]) => `
              <button class="tab-btn ${state.activeTab === id ? "active" : ""}" type="button" data-tab="${id}">
                ${icon(iconName)} ${label}
              </button>
            `
          )
          .join("")}
      </div>
    </div>
    <div class="topic-body">
      ${renderActiveTab(item)}
    </div>
  `;

  if (state.activeTab === "playground") {
    requestAnimationFrame(updatePreview);
  }
}

function renderActiveTab(item) {
  if (state.activeTab === "lessons") return renderLessons(item);
  if (state.activeTab === "practice" || state.activeTab === "challenge") return renderPractice(item);
  if (state.activeTab === "playground") return renderPlayground(item);
  if (state.activeTab === "game") return renderMiniGame(item);
  if (state.activeTab === "typing") return renderTypingTrainer(item);
  if (state.activeTab === "quiz") return renderQuiz(item);
  if (state.activeTab === "review") return renderReview(item);
  if (state.activeTab === "speak") return renderSpeakPractice(item);
  if (state.activeTab === "capstone") return renderCapstone(item);
  return renderOverview(item);
}

function renderOverview(item) {
  const beginner = getBeginnerKit(item);
  const beginnerWhy = getBeginnerWhy(item);
  return `
    <div class="overview-stack" style="${styleVars(item)}">
      ${renderFeatureHub(item)}
      <div class="overview-grid">
        <section class="info-panel topic-basics">
          <span class="eyebrow">Mulai dari dasar</span>
          <h3>Apa itu ${item.title}?</h3>
          <p>${beginner.plain}</p>
          <h4>Kenapa perlu dipelajari?</h4>
          <p>${beginnerWhy}</p>
        </section>
        <section class="info-panel">
          <h3>Cara belajar</h3>
          <ul class="timeline">
            ${item.method.map((entry) => `<li>${icon("check-circle-2")}<span>${entry}</span></li>`).join("")}
          </ul>
        </section>
        <section class="info-panel">
          <h3>Konsep inti</h3>
          <ul class="check-list">
            ${item.concepts.map((entry) => `<li>${icon("sparkle")}<span>${entry}</span></li>`).join("")}
          </ul>
        </section>
      </div>
    </div>
  `;
}

function renderFeatureHub(item) {
  return `
    <section class="feature-hub">
      <div class="feature-hub-head">
        <div>
          <span class="eyebrow">Mode belajar</span>
          <h3>Pilih cara belajar ${item.title}</h3>
        </div>
        <span class="feature-hub-xp">${topicCompleted(item.id) * 25 + (progress.quiz[item.id] || 0) * 10} XP</span>
      </div>
      <div class="feature-grid">
        ${FEATURE_HUB.map((feature) => {
          const value =
            feature.id === "lessons"
              ? `${item.lessons.length} sesi`
              : feature.id === "challenge"
                ? `${item.exercises.length} challenge`
                : feature.id === "review"
                  ? `${item.flashcards.length} kartu`
                  : feature.meta;
          return `
            <button class="feature-card" type="button" data-tab="${feature.id}">
              <span>${icon(feature.icon)}</span>
              <strong>${feature.title}</strong>
              <small>${value}</small>
            </button>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderLessons(item) {
  return `
    <div class="lesson-list" style="${styleVars(item)}">
      ${item.lessons
        .map((lesson, index) => {
          const done = progress.completed[lessonKey(item.id, index)];
          return `
            <article class="lesson-item">
              <button class="lesson-toggle ${done ? "done" : ""}" type="button" data-action="toggle-lesson" data-lesson="${index}" aria-label="Tandai ${escapeHtml(lesson.title)}">
                ${icon(done ? "check" : "circle")}
              </button>
              <div class="lesson-content">
                <h3>${index + 1}. ${lesson.title}</h3>
                <p>${lesson.summary}</p>
                <div class="lesson-meta">
                  <span class="lesson-pill">${lesson.minutes} menit</span>
                  <span class="lesson-pill">Latihan: ${lesson.practice}</span>
                </div>
                <a class="lesson-open-btn" href="${lessonPageHref(item.id, index)}">
                  ${icon("book-open")}Buka sesi
                </a>
              </div>
              <span class="stage-pill">${done ? "Selesai" : "Belum"}</span>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function lessonReferences() {
  return TOPICS.flatMap((topicItem) => topicItem.lessons.map((lesson, index) => ({ topicItem, lesson, index })));
}

function renderLessonWorkspace() {
  const item = getTopic();
  const lesson = item.lessons[state.activeLessonIndex] || item.lessons[0];
  const currentIndex = item.lessons.indexOf(lesson);
  const references = lessonReferences();
  const referenceIndex = references.findIndex((entry) => entry.topicItem.id === item.id && entry.index === currentIndex);
  const previous = references[referenceIndex - 1];
  const next = references[referenceIndex + 1];
  const done = Boolean(progress.completed[lessonKey(item.id, currentIndex)]);
  const target = document.getElementById("lessonWorkspace");

  target.innerHTML = `
    <div class="lesson-layout" style="${styleVars(item)}">
      <aside class="lesson-outline" aria-label="Daftar sesi">
        <button class="back-path-btn" type="button" data-action="back-to-path">${icon("arrow-left")}Kembali ke jalur</button>
        <div class="outline-heading">
          <span class="eyebrow">Kurikulum</span>
          <strong>Fullstack Developer</strong>
          <span>${completedLessons()}/${totalLessons()} sesi selesai</span>
        </div>
        <div class="outline-topics">
          ${TOPICS.map((topicItem) => {
            const isActive = topicItem.id === item.id;
            return `
              <section class="outline-topic ${isActive ? "active" : ""}">
                <button class="outline-topic-title" type="button" data-action="jump-topic" data-session-topic="${topicItem.id}">
                  <span class="topic-icon" style="${styleVars(topicItem)}">${icon(topicItem.icon)}</span>
                  <span><strong>${topicItem.title}</strong><small>${topicCompleted(topicItem.id)}/${topicItem.lessons.length} sesi</small></span>
                </button>
                ${
                  isActive
                    ? `<div class="outline-lesson-list">
                        ${topicItem.lessons
                          .map((topicLesson, index) => {
                            const active = index === currentIndex;
                            const complete = progress.completed[lessonKey(topicItem.id, index)];
                            return `<button class="outline-lesson ${active ? "active" : ""} ${complete ? "done" : ""}" type="button" data-action="open-lesson" data-lesson="${index}">
                              ${icon(complete ? "check-circle-2" : "circle")}
                              <span>${index + 1}. ${topicLesson.title}</span>
                            </button>`;
                          })
                          .join("")}
                      </div>`
                    : ""
                }
              </section>
            `;
          }).join("")}
        </div>
      </aside>

      <article class="lesson-article">
        <header class="lesson-article-head">
          <div class="lesson-breadcrumbs">
            <button class="text-action" type="button" data-action="back-to-path">Learning path</button>
            ${icon("chevron-right")}
            <span>${item.title}</span>
            ${icon("chevron-right")}
            <span>Sesi ${currentIndex + 1}</span>
          </div>
          <div class="lesson-status ${done ? "done" : ""}">${icon(done ? "check" : "clock-3")}${done ? "Selesai" : `${lesson.minutes} menit`}</div>
          <h1>${lesson.title}</h1>
          <p>${lesson.summary}</p>
        </header>

        <section class="lesson-section">
          <span class="eyebrow">Target sesi</span>
          <h2>Pelajari, terapkan, lalu cek pemahaman</h2>
          <ul class="session-targets">
            <li>${icon("check-circle-2")}<span>Jelaskan konsep ini dengan kata-kata sendiri setelah membaca.</span></li>
            <li>${icon("code-2")}<span>${lesson.practice}</span></li>
            <li>${icon("check-check")}<span>Checkpoint: ${lesson.checkpoint}</span></li>
          </ul>
        </section>

        <section class="lesson-section lesson-explainer">
          <span class="eyebrow">Catatan belajar</span>
          <h2>Bangun dari alasan teknis</h2>
          <p>${lesson.summary} Coba kaitkan setiap keputusan dengan dampaknya pada pengguna, rekan kerja, atau keberlanjutan kode.</p>
          <p>Jangan hanya menghafal sintaks. Tulis contoh kecil, ubah satu variabel, lalu amati hasilnya sebelum berpindah ke sesi berikutnya.</p>
        </section>

        <section class="lesson-section code-study">
          <div class="code-study-head">
            <div><span class="eyebrow">Contoh kecil</span><h2>Eksperimen mandiri</h2></div>
            <span class="lesson-pill">${item.title}</span>
          </div>
          <pre class="code-box"><code>${escapeHtml(lesson.code || `// Tulis eksperimen ${lesson.title} di sini.\n// Fokus pada satu perilaku yang dapat diuji.`)}</code></pre>
        </section>

        <section class="lesson-section session-practice">
          <span class="eyebrow">Tantangan</span>
          <h2>Kerjakan sebelum menandai selesai</h2>
          <p>${lesson.practice}</p>
          <div class="practice-check">${icon("circle-dot")}<span>Gunakan checkpoint sebagai kriteria selesai, bukan sekadar checklist.</span></div>
        </section>

        <footer class="lesson-footer">
          <button class="ghost-btn" type="button" data-action="previous-lesson" ${previous ? "" : "disabled"}>${icon("arrow-left")}Sebelumnya</button>
          <button class="complete-lesson-btn ${done ? "done" : ""}" type="button" data-action="complete-lesson">
            ${icon(done ? "rotate-ccw" : "check-check")}${done ? "Tandai belum selesai" : "Tandai selesai"}
          </button>
          <button class="solid-btn" type="button" data-action="next-lesson" ${next ? "" : "disabled"}>Berikutnya${icon("arrow-right")}</button>
        </footer>
      </article>
    </div>
  `;
}

function renderStandaloneLesson() {
  const topicId = document.body.dataset.topic;
  const lessonIndex = Number(document.body.dataset.lesson || 0);
  const item = getTopic(topicId);
  const lesson = item.lessons[lessonIndex] || item.lessons[0];
  const currentIndex = item.lessons.indexOf(lesson);
  const references = lessonReferences();
  const referenceIndex = references.findIndex((entry) => entry.topicItem.id === item.id && entry.index === currentIndex);
  const previous = references[referenceIndex - 1];
  const next = references[referenceIndex + 1];
  const done = Boolean(progress.completed[lessonKey(item.id, currentIndex)]);
  const recallDone = recallCompleted(item.id, currentIndex);
  const beginner = getBeginnerKit(item);
  const beginnerWhy = getBeginnerWhy(item);
  const lessonSteps = beginnerLessonSteps(item, lesson);
  const root = document.getElementById("lessonPage");

  state.activeTopicId = item.id;
  state.activeLessonIndex = currentIndex;
  document.title = `${lesson.title} | ${item.title} - Fullstack Sheets`;

  root.innerHTML = `
    <div class="course-page" style="${styleVars(item)}">
      <header class="course-topbar">
        <a class="course-brand" href="${pathRootHref()}" aria-label="Kembali ke Fullstack Sheets">
          <span class="brand-mark">FS</span>
          <span><strong>Fullstack Sheets</strong><small>Learning Journey</small></span>
        </a>
        <nav class="course-topbar-nav" aria-label="Navigasi materi">
          <a href="${pathRootHref()}">${icon("map")}Jalur belajar</a>
          <button class="icon-btn" type="button" data-action="toggle-theme" aria-label="Ganti tema">${icon("sun-moon")}</button>
        </nav>
      </header>

      <main class="lesson-layout standalone-layout">
        <aside class="lesson-outline standalone-outline" aria-label="Kurikulum Fullstack">
          <a class="back-path-btn" href="${pathRootHref()}">${icon("arrow-left")}Kembali ke jalur</a>
          <div class="outline-heading">
            <span class="eyebrow">Kurikulum</span>
            <strong>Fullstack Developer</strong>
            <span>${completedLessons()}/${totalLessons()} sesi selesai</span>
          </div>
          <div class="outline-topics">
            ${TOPICS.map((topicItem) => {
              const isActive = topicItem.id === item.id;
              const firstOpen = topicItem.lessons.findIndex((_, index) => !progress.completed[lessonKey(topicItem.id, index)]);
              return `
                <section class="outline-topic ${isActive ? "active" : ""}">
                  <a class="outline-topic-title" href="${lessonPageHref(topicItem.id, firstOpen >= 0 ? firstOpen : 0)}">
                    <span class="topic-icon" style="${styleVars(topicItem)}">${icon(topicItem.icon)}</span>
                    <span><strong>${topicItem.title}</strong><small>${topicCompleted(topicItem.id)}/${topicItem.lessons.length} sesi</small></span>
                  </a>
                  ${
                    isActive
                      ? `<div class="outline-lesson-list">
                          ${topicItem.lessons
                            .map((topicLesson, index) => {
                              const active = index === currentIndex;
                              const complete = progress.completed[lessonKey(topicItem.id, index)];
                              return `<a class="outline-lesson ${active ? "active" : ""} ${complete ? "done" : ""}" href="${lessonPageHref(topicItem.id, index)}">
                                ${icon(complete ? "check-circle-2" : "circle")}
                                <span>${index + 1}. ${topicLesson.title}</span>
                              </a>`;
                            })
                            .join("")}
                        </div>`
                      : ""
                  }
                </section>
              `;
            }).join("")}
          </div>
        </aside>

        <article class="lesson-article standalone-article">
          <header class="standalone-intro">
            <div class="lesson-breadcrumbs">
              <a class="text-action" href="${pathRootHref()}">Learning path</a>
              ${icon("chevron-right")}
              <span>${item.title}</span>
              ${icon("chevron-right")}
              <span>Sesi ${currentIndex + 1} dari ${item.lessons.length}</span>
            </div>
            <div class="lesson-status ${done ? "done" : ""}">${icon(done ? "check" : "clock-3")}${done ? "Selesai" : `${lesson.minutes} menit`}</div>
            <h1>${lesson.title}</h1>
            <p>${lesson.summary}</p>
          </header>

          <section class="standalone-section beginner-start">
            <span class="eyebrow">Dasar topik</span>
            <h2>Apa itu ${item.title}?</h2>
            <div class="beginner-start-grid">
              <div class="beginner-basics-copy">
                <p>${beginner.plain}</p>
                <h3>Kenapa perlu dipelajari?</h3>
                <p>${beginnerWhy}</p>
              </div>
              <div class="beginner-basics-aside">
                <div class="beginner-first-win">
                  ${icon("sparkles")}
                  <div><strong>Target kecil pertama</strong><span>${beginner.firstWin}</span></div>
                </div>
                <div class="beginner-setup-note">
                  ${icon("wrench")}
                  <div><strong>Siapkan dulu</strong><span>${beginner.setup}</span></div>
                </div>
              </div>
            </div>
          </section>

          <section class="standalone-section beginner-glossary">
            <span class="eyebrow">Istilah dasar</span>
            <h2>Kenali kata yang akan sering muncul</h2>
            <div class="beginner-term-grid">
              ${beginner.terms.map(([term, meaning]) => `<div class="beginner-term"><strong>${escapeHtml(term)}</strong><span>${escapeHtml(meaning)}</span></div>`).join("")}
            </div>
          </section>

          <section class="standalone-section learning-outcomes">
            <span class="eyebrow">Target belajar</span>
            <h2>Hasil yang perlu kamu bawa dari sesi ini</h2>
            <ul class="session-targets">
              <li>${icon("check-circle-2")}<span>Terangkan konsep utama tanpa melihat catatan.</span></li>
              <li>${icon("code-2")}<span>${lesson.practice}</span></li>
              <li>${icon("check-check")}<span>Validasi hasil dengan checkpoint: ${lesson.checkpoint}</span></li>
            </ul>
          </section>

          <section class="standalone-section lesson-reading">
            <span class="eyebrow">Penjelasan</span>
            <h2>Mulai dari masalah yang ingin dipecahkan</h2>
            <p>${lesson.summary} Dalam proyek nyata, keputusan kecil di area ini mempengaruhi kemudahan maintenance, kualitas pengalaman pengguna, dan kecepatan tim saat melakukan perubahan.</p>
            <p>Kerjakan dengan urutan yang dapat diulang: pahami istilahnya, buat contoh paling kecil, ubah satu bagian, lalu periksa apakah perilakunya tetap memenuhi tujuan.</p>
          </section>

          <section class="standalone-section core-ideas">
            <span class="eyebrow">Peta konsep</span>
            <h2>Hubungkan ke fondasi ${item.title}</h2>
            <div class="idea-list">
              ${item.concepts.slice(0, 4).map((concept) => `<div>${icon("sparkle")}<span>${concept}</span></div>`).join("")}
            </div>
          </section>

          <section class="standalone-section guided-steps">
            <span class="eyebrow">Langkah praktik</span>
            <h2>Kerjakan secara bertahap</h2>
            <ol class="step-list">
              ${lessonSteps.map(([title, description]) => `<li><strong>${title}</strong><span>${description}</span></li>`).join("")}
            </ol>
          </section>

          <section class="standalone-section code-study">
            <div class="code-study-head">
              <div><span class="eyebrow">Contoh kode</span><h2>Eksperimen mandiri</h2></div>
              <span class="lesson-pill">${item.title}</span>
            </div>
            <pre class="code-box"><code>${escapeHtml(lesson.code || beginner.starter)}</code></pre>
            <div class="beginner-code-note">${icon("lightbulb")}<span><strong>Cara mencoba:</strong> ${beginner.codeTip}</span></div>
          </section>

          <section class="standalone-section practice-brief">
            <span class="eyebrow">Latihan</span>
            <h2>Buktikan pemahaman lewat implementasi</h2>
            <p>${lesson.practice}</p>
            <div class="definition-of-done">
              ${icon("shield-check")}
              <div><strong>Definition of done</strong><span>${lesson.checkpoint}</span></div>
            </div>
          </section>

          <section class="standalone-section common-mistakes">
            <span class="eyebrow">Cek mandiri</span>
            <h2>Hindari tiga kesalahan umum</h2>
            <ul class="mistake-list">
              ${beginner.pitfalls.map((pitfall) => `<li>${pitfall}</li>`).join("")}
            </ul>
          </section>

          ${renderRecallGate(item, currentIndex)}
          <div class="recall-protected ${recallDone ? "unlocked" : "locked"}" ${recallDone ? "" : "aria-hidden=\"true\""}>
          <footer class="standalone-footer">
            ${previous ? `<a class="ghost-btn" href="${lessonPageHref(previous.topicItem.id, previous.index)}">${icon("arrow-left")}Sesi sebelumnya</a>` : `<span></span>`}
            <button class="complete-lesson-btn ${done ? "done" : ""}" type="button" data-action="toggle-lesson" data-lesson="${currentIndex}">
              ${icon(done ? "rotate-ccw" : "check-check")}${done ? "Tandai belum selesai" : "Tandai selesai"}
            </button>
            ${next ? `<a class="solid-btn" href="${lessonPageHref(next.topicItem.id, next.index)}">Sesi berikutnya${icon("arrow-right")}</a>` : `<a class="solid-btn" href="${pathRootHref()}">${icon("trophy")}Kembali ke jalur</a>`}
          </footer>
          </div>
        </article>
      </main>
    </div>
  `;

  refreshIcons();
}

function renderPractice(item) {
  return `
    <div class="exercise-panel" style="${styleVars(item)}">
      <div class="panel-title-row">
        <div>
          <span class="eyebrow">Coding Challenges</span>
          <h3>Tantangan terarah</h3>
        </div>
        <span class="stage-pill">${item.exercises.length} misi</span>
      </div>
      <div class="exercise-list">
        ${item.exercises
          .map(
            (exercise, index) => `
              <article class="exercise-card">
                <span class="stage-pill">Latihan ${index + 1}</span>
                <h4>${exercise.title}</h4>
                <p>${exercise.body}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderMiniGame(item) {
  const beginner = getBeginnerKit(item);
  return `
    <section class="game-panel" style="${styleVars(item)}">
      <div class="panel-title-row">
        <div>
          <span class="eyebrow">Mini Games</span>
          <h3>Cocokkan istilah ${item.title}</h3>
        </div>
        <span class="stage-pill">${beginner.terms.length} kartu</span>
      </div>
      <div class="game-board">
        ${beginner.terms
          .map(
            ([term, meaning], index) => `
              <details class="game-card">
                <summary>
                  <span class="game-number">${index + 1}</span>
                  <strong>${escapeHtml(term)}</strong>
                  ${icon("chevron-down")}
                </summary>
                <p>${escapeHtml(meaning)}</p>
              </details>
            `
          )
          .join("")}
      </div>
      <div class="game-mission">
        ${icon("target")}
        <span>Tutup semua kartu, sebutkan arti tiap istilah, lalu buka untuk mengecek jawabanmu.</span>
      </div>
    </section>
  `;
}

function typingPrompt(item) {
  const nextIndex = item.lessons.findIndex((_, index) => !progress.completed[lessonKey(item.id, index)]);
  const lesson = item.lessons[nextIndex >= 0 ? nextIndex : 0];
  return `${lesson.title}: ${lesson.summary}`;
}

function renderTypingTrainer(item) {
  const prompt = typingPrompt(item);
  return `
    <section class="typing-panel" style="${styleVars(item)}">
      <div class="panel-title-row">
        <div>
          <span class="eyebrow">Latihan Ketik Kode</span>
          <h3>Ketik ulang target dengan akurat</h3>
        </div>
        <span class="stage-pill">Trainer</span>
      </div>
      <div class="typing-target" data-typing-target>${escapeHtml(prompt)}</div>
      <textarea class="typing-input" data-typing-input rows="5" placeholder="Ketik ulang teks target di sini..." spellcheck="false"></textarea>
      <div class="typing-stats">
        <span>Akurasi <strong data-typing-accuracy>0%</strong></span>
        <span>Karakter <strong data-typing-count>0/${prompt.length}</strong></span>
      </div>
    </section>
  `;
}

function renderSpeakPractice(item) {
  const saved = progress.speak?.[item.id];
  const prompts = [
    `Jelaskan dengan bahasa sederhana: apa itu ${item.title}?`,
    `Kapan ${item.title} dipakai dalam proyek fullstack?`,
    `Kesalahan apa yang paling perlu dihindari saat belajar ${item.title}?`,
  ];
  return `
    <section class="speak-panel" style="${styleVars(item)}">
      <div class="panel-title-row">
        <div>
          <span class="eyebrow">Bicara Coding</span>
          <h3>Latihan menjelaskan konsep</h3>
        </div>
        <span class="stage-pill">${saved ? "Tersimpan" : "Belum"}</span>
      </div>
      <div class="speak-prompts">
        ${prompts.map((prompt) => `<div>${icon("message-circle")}<span>${prompt}</span></div>`).join("")}
      </div>
      <label class="speak-label" for="speakNote">Ringkasan jawabanmu</label>
      <textarea id="speakNote" class="speak-note" rows="5" placeholder="Tulis versi singkat dari penjelasan lisanmu...">${escapeHtml(saved?.note || "")}</textarea>
      <div class="speak-actions">
        <button class="solid-btn" type="button" data-action="save-speak">${icon("save")}Simpan latihan</button>
        <span id="speakFeedback" class="speak-feedback">${state.speakMessage || (saved ? `Terakhir disimpan ${new Date(saved.savedAt).toLocaleDateString("id-ID")}` : "")}</span>
      </div>
    </section>
  `;
}

function defaultPlayground(item) {
  return {
    html: `<main class="course-card">\n  <span class="tag">${STAGE_LABEL[item.stage]}</span>\n  <h1>${item.title}</h1>\n  <p>${item.summary}</p>\n  <button id="completeBtn">Tandai fokus hari ini</button>\n  <p id="status">Belum dipilih.</p>\n</main>`,
    css: `body {\n  margin: 0;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  font-family: system-ui, sans-serif;\n  background: #f6f7fb;\n}\n.course-card {\n  width: min(520px, 92vw);\n  border: 1px solid #dce2ec;\n  border-radius: 8px;\n  background: white;\n  padding: 28px;\n  box-shadow: 0 16px 40px rgba(0,0,0,.08);\n}\n.tag { color: ${item.color}; font-weight: 800; }\nbutton {\n  border: 0;\n  border-radius: 8px;\n  background: ${item.color};\n  color: white;\n  padding: 10px 14px;\n  font-weight: 700;\n}`,
    js: `document.querySelector('#completeBtn').addEventListener('click', () => {\n  document.querySelector('#status').textContent = 'Fokus ${item.title} aktif untuk sesi ini.';\n});`,
  };
}

function renderPlayground(item) {
  const code = defaultPlayground(item);
  return `
    <section class="playground" style="${styleVars(item)}">
      <div class="section-heading" style="padding:0 0 12px">
        <div>
          <span class="eyebrow">Eksperimen</span>
          <h3>Playground HTML/CSS/JS</h3>
        </div>
        <button class="solid-btn" type="button" data-action="run-playground">${icon("play")}Run</button>
      </div>
      <div class="editor-grid">
        <div class="editor-field">
          <label for="editorHtml">HTML</label>
          <textarea id="editorHtml" spellcheck="false">${escapeHtml(code.html)}</textarea>
        </div>
        <div class="editor-field">
          <label for="editorCss">CSS</label>
          <textarea id="editorCss" spellcheck="false">${escapeHtml(code.css)}</textarea>
        </div>
        <div class="editor-field">
          <label for="editorJs">JavaScript</label>
          <textarea id="editorJs" spellcheck="false">${escapeHtml(code.js)}</textarea>
        </div>
      </div>
      <iframe class="preview-frame" id="previewFrame" title="Preview playground" sandbox="allow-scripts"></iframe>
    </section>
  `;
}

function renderQuiz(item) {
  const savedScore = progress.quiz[item.id];
  return `
    <section class="quiz-panel" style="${styleVars(item)}">
      <h3>Quiz cepat</h3>
      <form data-quiz-form="${item.id}">
        ${item.quiz
          .map(
            (question, qIndex) => `
              <div class="question">
                <strong>${qIndex + 1}. ${question.q}</strong>
                ${question.choices
                  .map(
                    (choice, cIndex) => `
                      <label class="choice-row">
                        <input type="radio" name="q${qIndex}" value="${cIndex}">
                        <span>${choice}</span>
                      </label>
                    `
                  )
                  .join("")}
              </div>
            `
          )
          .join("")}
      </form>
      <button class="solid-btn" type="button" data-action="check-quiz">${icon("check-check")}Cek jawaban</button>
      ${
        state.quizMessage
          ? `<div class="quiz-result">${state.quizMessage}</div>`
          : savedScore !== undefined
            ? `<div class="quiz-result">Skor tersimpan: ${savedScore}/${item.quiz.length}</div>`
            : ""
      }
    </section>
  `;
}

function renderReview(item) {
  const card = item.flashcards[state.flashIndex % item.flashcards.length];
  return `
    <section class="flash-panel" style="${styleVars(item)}">
      <h3>Flashcard review</h3>
      <div class="flash-card">
        <div>
          <strong>${state.flashRevealed ? card.back : card.front}</strong>
          <p>${state.flashRevealed ? "Jawaban" : "Pikirkan jawabannya sebelum membuka kartu."}</p>
        </div>
      </div>
      <div class="flash-actions">
        <button class="soft-btn" type="button" data-action="reveal-card">${icon("eye")}Buka</button>
        <button class="ghost-btn" type="button" data-action="prev-card">${icon("arrow-left")}Sebelumnya</button>
        <button class="ghost-btn" type="button" data-action="next-card">${icon("arrow-right")}Berikutnya</button>
      </div>
    </section>
  `;
}

function renderCapstone(item) {
  return `
    <section class="milestone-panel" style="${styleVars(item)}">
      <span class="eyebrow">Milestone</span>
      <h3>${item.capstone.title}</h3>
      <p>${item.capstone.body}</p>
      <ul class="check-list">
        ${item.capstone.acceptance.map((entry) => `<li>${icon("flag")}<span>${entry}</span></li>`).join("")}
      </ul>
    </section>
  `;
}

function renderRail() {
  const active = getTopic();
  const percent = topicPercent(active.id);
  const done = completedLessons();
  const overall = overallPercent();
  const nextItems = getNextLessons(3);
  document.getElementById("rightRail").innerHTML = `
    <section class="rail-card" style="${styleVars(active)}">
      <h3>Progress ${active.title}</h3>
      <div class="meter">
        <div class="meter-head"><span>${topicCompleted(active.id)}/${active.lessons.length} materi</span><span>${percent}%</span></div>
        <div class="progress-line"><span style="width:${percent}%"></span></div>
      </div>
      <div class="meter">
        <div class="meter-head"><span>Total jalur</span><span>${overall}%</span></div>
        <div class="progress-line"><span style="width:${overall}%"></span></div>
      </div>
      <button class="small-btn" type="button" data-action="reset-progress">${icon("rotate-ccw")}Reset progress</button>
    </section>

    <section class="rail-card">
      <h3>Misi hari ini</h3>
      <ul class="plain-list">
        ${nextItems.map((entry) => `<li>${icon("target")}<span>${entry.topic}: ${entry.lesson}</span></li>`).join("")}
      </ul>
    </section>

    <section class="rail-card">
      <h3>Badges</h3>
      <div class="badge-grid">
        ${BADGES.map((badge) => {
          const unlocked = badge.targetPercent ? overall >= badge.targetPercent : done >= badge.target;
          return `
            <div class="badge-item ${unlocked ? "" : "locked"}">
              ${icon(badge.icon)}
              <strong>${badge.title}</strong>
              <span>${unlocked ? "Terbuka" : "Terkunci"}</span>
            </div>
          `;
        }).join("")}
      </div>
    </section>

    <section class="rail-card">
      <h3>Leaderboard lokal</h3>
      ${[
        ["Kamu", done * 25 + (progress.quiz[active.id] || 0) * 10],
        ["Mentor Mode", 1480],
        ["Project Sprint", 980],
        ["Review Streak", 720],
      ]
        .sort((a, b) => b[1] - a[1])
        .map((row, index) => `<div class="leader-row"><span>${index + 1}. <strong>${row[0]}</strong></span><span>${row[1]} XP</span></div>`)
        .join("")}
    </section>
  `;
}

function getNextLessons(limit) {
  const list = [];
  TOPICS.forEach((item) => {
    item.lessons.forEach((lesson, index) => {
      if (!progress.completed[lessonKey(item.id, index)] && list.length < limit) {
        list.push({ topic: item.title, lesson: lesson.title });
      }
    });
  });
  return list.length ? list : [{ topic: "Selesai", lesson: "Semua materi sudah ditandai selesai." }];
}

function openLesson(topicId, lessonIndex) {
  const topicItem = getTopic(topicId);
  if (!topicItem.lessons[lessonIndex]) return;
  window.location.href = lessonPageHref(topicId, lessonIndex);
}

function openFirstLesson(topicId = state.activeTopicId) {
  const topicItem = getTopic(topicId);
  const nextIndex = topicItem.lessons.findIndex((_, index) => !progress.completed[lessonKey(topicItem.id, index)]);
  openLesson(topicItem.id, nextIndex >= 0 ? nextIndex : 0);
}

function moveLesson(direction) {
  const references = lessonReferences();
  const current = references.findIndex(
    (entry) => entry.topicItem.id === state.activeTopicId && entry.index === state.activeLessonIndex
  );
  const target = references[current + direction];
  if (target) openLesson(target.topicItem.id, target.index);
}

function setRecallFeedback(message, state = "") {
  const feedback = document.getElementById("recallFeedback");
  if (!feedback) return;
  feedback.textContent = message;
  feedback.dataset.state = state;
}

function submitRecall() {
  if (!IS_LESSON_PAGE) return;

  const item = getTopic();
  const lessonIndex = state.activeLessonIndex;
  const response = document.getElementById("recallText")?.value.trim() || "";
  const selected = document.querySelector('input[name="recallAnswer"]:checked');
  const question = getRecallQuestion(item, lessonIndex);

  if (response.length < 12) {
    setRecallFeedback("Tulis recall minimal satu kalimat sebelum membuka materi.", "error");
    return;
  }

  if (!selected) {
    setRecallFeedback("Pilih jawaban yang paling sesuai dengan fokus sesi.", "error");
    return;
  }

  if (Number(selected.value) !== question.answer) {
    setRecallFeedback("Belum tepat. Baca kembali judul sesi, lalu pilih fokus yang paling sesuai.", "error");
    return;
  }

  progress.recall[recallKey(item.id, lessonIndex)] = {
    passed: true,
    response,
    completedAt: new Date().toISOString(),
  };
  saveProgress();
  renderStandaloneLesson();
  requestAnimationFrame(() => document.querySelector(".recall-complete")?.scrollIntoView({ behavior: "smooth", block: "start" }));
}

function toggleCurrentLesson() {
  const key = lessonKey(state.activeTopicId, state.activeLessonIndex);
  progress.completed[key] = !progress.completed[key];
  saveProgress();
  if (IS_LESSON_PAGE) renderStandaloneLesson();
  else render();
}

function showPath() {
  state.view = "path";
  state.activeTab = "overview";
  state.quizMessage = "";
  state.speakMessage = "";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showReview() {
  showTopicTab("review");
}

function showTopicTab(tabId) {
  state.view = "path";
  state.activeTab = tabId;
  state.quizMessage = "";
  state.speakMessage = "";
  state.flashRevealed = false;
  render();
  requestAnimationFrame(() => document.getElementById("topicPanel")?.scrollIntoView({ behavior: "smooth", block: "start" }));
}

function setActiveTopic(topicId) {
  if (!TOPICS.some((item) => item.id === topicId)) return;
  state.activeTopicId = topicId;
  state.activeTab = "overview";
  state.activeLessonIndex = 0;
  state.view = "path";
  state.flashIndex = 0;
  state.flashRevealed = false;
  state.quizMessage = "";
  history.replaceState(null, "", `#${topicId}`);
  closeSidebar();
  render();
  document.getElementById("topicPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function updatePreview() {
  const html = document.getElementById("editorHtml")?.value || "";
  const css = document.getElementById("editorCss")?.value || "";
  const js = document.getElementById("editorJs")?.value || "";
  const frame = document.getElementById("previewFrame");
  if (!frame) return;
  frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}<script>${js}<\/script></body></html>`;
}

function continueLearning() {
  const next = lessonReferences().find((entry) => !progress.completed[lessonKey(entry.topicItem.id, entry.index)]);
  if (next) {
    openLesson(next.topicItem.id, next.index);
    return;
  }
  openLesson(TOPICS[0].id, 0);
}

function exportProgress() {
  const payload = {
    exportedAt: new Date().toISOString(),
    overallPercent: overallPercent(),
    completedLessons: completedLessons(),
    totalLessons: totalLessons(),
    progress,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "fullstack-sheets-progress.json";
  a.click();
  URL.revokeObjectURL(url);
}

function checkQuiz() {
  const item = getTopic();
  const form = document.querySelector(`[data-quiz-form="${item.id}"]`);
  if (!form) return;
  let score = 0;
  let answered = 0;
  item.quiz.forEach((question, index) => {
    const selected = form.querySelector(`input[name="q${index}"]:checked`);
    if (selected) answered += 1;
    if (Number(selected?.value) === question.answer) score += 1;
  });
  if (answered < item.quiz.length) {
    state.quizMessage = `Jawab semua pertanyaan dulu. Terisi ${answered}/${item.quiz.length}.`;
  } else {
    progress.quiz[item.id] = score;
    saveProgress();
    state.quizMessage = `Skor: ${score}/${item.quiz.length}. ${score === item.quiz.length ? "Mantap, lanjut milestone." : "Review flashcard lalu ulangi."}`;
  }
  renderTopicPanel();
  renderRail();
  refreshIcons();
}

function updateTypingStats(textarea) {
  const panel = textarea.closest(".typing-panel");
  const target = panel?.querySelector("[data-typing-target]")?.textContent || "";
  const value = textarea.value;
  let correct = 0;

  for (let index = 0; index < value.length; index += 1) {
    if (value[index] === target[index]) correct += 1;
  }

  const accuracy = value.length ? Math.round((correct / value.length) * 100) : 0;
  const accuracyTarget = panel?.querySelector("[data-typing-accuracy]");
  const countTarget = panel?.querySelector("[data-typing-count]");

  if (accuracyTarget) accuracyTarget.textContent = `${accuracy}%`;
  if (countTarget) countTarget.textContent = `${Math.min(value.length, target.length)}/${target.length}`;
}

function saveSpeakPractice() {
  const item = getTopic();
  const note = document.getElementById("speakNote")?.value.trim() || "";
  if (note.length < 20) {
    state.speakMessage = "Tulis minimal dua puluh karakter agar latihan tersimpan.";
    renderTopicPanel();
    refreshIcons();
    return;
  }

  progress.speak[item.id] = {
    note,
    savedAt: new Date().toISOString(),
  };
  saveProgress();
  state.speakMessage = "Latihan bicara tersimpan.";
  renderTopicPanel();
  renderRail();
  refreshIcons();
}

function resetProgress() {
  const ok = confirm("Reset semua progress lokal?");
  if (!ok) return;
  progress = { completed: {}, quiz: {}, recall: {}, speak: {} };
  saveProgress();
  render();
}

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("fullstack-sheets-theme", next);
  drawPathCanvas();
}

function openSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("scrim").classList.add("show");
}

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("scrim").classList.remove("show");
}

function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (sidebar.classList.contains("open")) closeSidebar();
  else openSidebar();
}

function drawPathCanvas() {
  const canvas = document.getElementById("pathCanvas");
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(320, rect.width);
  const height = Math.max(260, rect.height);
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);

  const styles = getComputedStyle(document.documentElement);
  const text = styles.getPropertyValue("--text").trim();
  const muted = styles.getPropertyValue("--muted").trim();
  const border = styles.getPropertyValue("--border").trim();
  const surface = styles.getPropertyValue("--surface").trim();
  const topics = TOPICS;
  const columns = 5;
  const rows = 3;
  const padX = 46;
  const padY = 48;
  const gapX = (width - padX * 2) / (columns - 1);
  const gapY = (height - padY * 2) / (rows - 1);
  const points = topics.map((item, index) => ({
    item,
    x: padX + (index % columns) * gapX,
    y: padY + Math.floor(index / columns) * gapY,
  }));

  ctx.lineWidth = 2;
  ctx.strokeStyle = border;
  ctx.setLineDash([8, 8]);
  points.forEach((point, index) => {
    const next = points[index + 1];
    if (!next) return;
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
    ctx.lineTo(next.x, next.y);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  const shortLabel = {
    "web-fundamental": "Web",
    javascript: "JS",
    "debugging-backend": "Debug",
    "database-design": "DB",
    "system-design": "Design",
    security: "Sec",
    performance: "Perf",
  };

  points.forEach(({ item, x, y }) => {
    const percent = topicPercent(item.id);
    const radius = item.id === state.activeTopicId ? 22 : 18;
    ctx.beginPath();
    ctx.fillStyle = surface;
    ctx.strokeStyle = item.color;
    ctx.lineWidth = item.id === state.activeTopicId ? 4 : 2;
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, radius - 5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (percent / 100));
    ctx.closePath();
    ctx.fillStyle = item.color;
    ctx.globalAlpha = 0.18 + percent / 180;
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = text;
    ctx.font = "700 12px Finlandica, sans-serif";
    ctx.textAlign = "center";
    const label = shortLabel[item.id] || item.title;
    ctx.fillText(label.length > 10 ? `${label.slice(0, 9)}.` : label, x, y + radius + 18);
    ctx.fillStyle = muted;
    ctx.font = "700 10px JetBrains Mono, monospace";
    ctx.fillText(`${percent}%`, x, y + 4);
  });
}

document.addEventListener("click", (event) => {
  if (event.target.closest(".topic-card-foot a")) return;

  const topicTarget = IS_LESSON_PAGE ? null : event.target.closest("[data-topic]");
  if (topicTarget) {
    event.preventDefault();
    setActiveTopic(topicTarget.dataset.topic);
    return;
  }

  const stageTarget = event.target.closest("[data-stage-filter]");
  if (stageTarget) {
    state.stageFilter = stageTarget.dataset.stageFilter;
    document.querySelectorAll("[data-stage-filter]").forEach((button) => {
      button.classList.toggle("active", button.dataset.stageFilter === state.stageFilter);
    });
    renderNav();
    renderPathMap();
    drawPathCanvas();
    refreshIcons();
    return;
  }

  const tabTarget = event.target.closest("[data-tab]");
  if (tabTarget) {
    state.activeTab = tabTarget.dataset.tab;
    state.quizMessage = "";
    state.speakMessage = "";
    state.flashRevealed = false;
    renderTopicPanel();
    refreshIcons();
    return;
  }

  const action = event.target.closest("[data-action]")?.dataset.action;
  if (!action) return;

  if (action === "toggle-sidebar") toggleSidebar();
  if (action === "show-path") showPath();
  if (action === "show-playground") showTopicTab("playground");
  if (action === "show-challenges") showTopicTab("challenge");
  if (action === "show-review") showReview();
  if (action === "show-speak") showTopicTab("speak");
  if (action === "show-badges") showTopicTab("capstone");
  if (action === "back-to-path") showPath();
  if (action === "toggle-theme") toggleTheme();
  if (action === "continue") continueLearning();
  if (action === "continue-topic") openFirstLesson();
  if (action === "submit-recall") submitRecall();
  if (action === "jump-topic") openFirstLesson(event.target.closest("[data-session-topic]").dataset.sessionTopic);
  if (action === "open-lesson") openLesson(state.activeTopicId, Number(event.target.closest("[data-lesson]").dataset.lesson));
  if (action === "previous-lesson") moveLesson(-1);
  if (action === "next-lesson") moveLesson(1);
  if (action === "complete-lesson") toggleCurrentLesson();
  if (action === "export-progress") exportProgress();
  if (action === "reset-progress") resetProgress();
  if (action === "run-playground") updatePreview();
  if (action === "check-quiz") checkQuiz();
  if (action === "save-speak") saveSpeakPractice();
  if (action === "reveal-card") {
    state.flashRevealed = true;
    renderTopicPanel();
    refreshIcons();
  }
  if (action === "next-card") {
    state.flashIndex = (state.flashIndex + 1) % getTopic().flashcards.length;
    state.flashRevealed = false;
    renderTopicPanel();
    refreshIcons();
  }
  if (action === "prev-card") {
    state.flashIndex = (state.flashIndex - 1 + getTopic().flashcards.length) % getTopic().flashcards.length;
    state.flashRevealed = false;
    renderTopicPanel();
    refreshIcons();
  }
  if (action === "toggle-lesson") {
    const index = Number(event.target.closest("[data-lesson]").dataset.lesson);
    state.activeLessonIndex = index;
    toggleCurrentLesson();
  }
});

document.addEventListener("input", (event) => {
  const typingInput = event.target.closest("[data-typing-input]");
  if (typingInput) updateTypingStats(typingInput);
});

if (!IS_LESSON_PAGE) {
  document.getElementById("topicSearch").addEventListener("input", (event) => {
    state.search = event.target.value;
    renderNav();
    renderPathMap();
    refreshIcons();
  });

  window.addEventListener("hashchange", () => {
    const next = location.hash.slice(1);
    if (TOPICS.some((item) => item.id === next)) {
      state.activeTopicId = next;
      state.activeTab = "overview";
      render();
    }
  });

  window.addEventListener("resize", () => {
    window.clearTimeout(window.__pathCanvasTimer);
    window.__pathCanvasTimer = window.setTimeout(drawPathCanvas, 120);
  });
}

const savedTheme = localStorage.getItem("fullstack-sheets-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  document.documentElement.dataset.theme = savedTheme;
}

if (IS_LESSON_PAGE) renderStandaloneLesson();
else render();

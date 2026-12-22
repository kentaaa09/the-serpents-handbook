# The Serpent's Handbook

Website statis untuk handbook Slytherin Hogwarts RP.

## Menjalankan secara lokal
1. Ekstrak folder project.
2. Buka `index.html` di browser, atau jalankan local server (misalnya VS Code Live Server).

## Deploy ke Vercel
1. Buat repository GitHub dan unggah seluruh isi folder ini.
2. Masuk ke Vercel, pilih **Add New → Project**.
3. Import repository GitHub.
4. Framework preset: **Other**. Build command dan output directory dapat dikosongkan untuk situs statis.
5. Klik Deploy.

## Mengubah konten
- Isi halaman buku: edit objek `pages` di `app.js`.
- Mata pelajaran: edit kartu pada bagian `subjects-section` di `index.html`, lalu deskripsinya di `app.js`.
- Aturan dan dokumen: ganti placeholder di `index.html` dengan peraturan resmi dan tautan PDF komunitas.
- Warna dan tampilan: edit variabel CSS di awal `styles.css`.

## Catatan
Ini adalah versi pertama / starter. Konten aturan, materi, jadwal, dan dokumen masih berupa contoh/placeholder dan harus diverifikasi oleh pengelola Hogwarts RP sebelum dipublikasikan. Lambang dekoratif saat ini berupa simbol tipografi, bukan lambang resmi Hogwarts.

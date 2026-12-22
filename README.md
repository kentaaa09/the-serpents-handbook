# The Serpent's Handbook — Interactive Study Edition

## Fitur utama
- Intro pembukaan buku: ular melingkari cover, berputar, cover membuka, dan tirai hijau terbuka.
- Menggunakan lambang Slytherin yang diberikan sebagai logo/crest.
- Audio player persisten saat berpindah halaman internal: navigasi halaman memakai fetch + History API sehingga elemen audio tidak dihancurkan saat pindah bab.
- Audio mulai setelah interaksi pertama pengguna untuk mematuhi kebijakan autoplay browser.
- Tujuh bab mata pelajaran, masing-masing berisi catatan materi dan 90 pertanyaan beserta jawaban (630 total).
- Pencarian pertanyaan, filter rentang 1–30/31–60/61–90, jawaban buka-tutup, dan pagination.
- Study Archive menjadi indeks ke seluruh materi. Tidak ada PDF eksternal yang perlu dibuka.
- Desain responsif dan animasi halaman ringan.

## Jalankan lokal
Buka `index.html` melalui local development server (disarankan), bukan `file://`, karena perpindahan halaman menggunakan `fetch`.
Contoh:
`python -m http.server 8000`
Lalu buka `http://localhost:8000`.

## Deploy Vercel
Upload seluruh isi folder ini ke repository/project Vercel. Tidak memerlukan build command atau framework.


## Readability refinement (V2)
- Removed duplicate placeholder introductions from all seven subject pages.
- Increased navigation, body copy, question, answer, and button text sizes.
- Improved muted-text contrast on dark backgrounds and parchment panels.
- Reorganized lesson notes into collapsible chapter sections.
- Simplified subject pages so the lesson notes and question bank are the main focus.
- Added the Study Archive link consistently to subject navigation.
- Improved mobile spacing, menu behavior, and the floating audio player.
- Replaced outdated copy that implied lesson content was still pending.


## Readability & Entrance refinement (V3)
- Replaced the rotating book intro with a custom animated stone serpent gate.
- The serpent's head rises first; its body uncoils and the two stone door leaves swing open.
- Emerald light spills through the doorway before the landing page is revealed.
- Added a clear "Awaken the Serpent" interaction and an instant skip option.
- Respects reduced-motion preferences.
- Kept the existing landing page, study content, 630 questions, and persistent music architecture.

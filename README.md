# Website Mihada (statis)
Buka index.html, atau jalankan: `npx serve .`
Folder: content/ (data), lib/ (utilitas), components/ (layout & kartu), public/ (css, js, img), profil|kurikulum|student-achievement|student-showcase|berita (halaman).
Migrasi ke Next.js: content/*.js -> tabel Supabase; components/ -> React components; folder halaman -> app/(publik)/.

## Perubahan terbaru
- Slider foto Beranda: letakkan foto di `public/img/` (satu folder dengan `gedung-utama.webp`) bernama `slide-1.webp` … `slide-5.webp`, atau ubah daftar `slider` di `content/site.js`. File yang belum ada otomatis dilewati.
- Profil pendiri dipindah ke halaman Profil (bagian "Founder").
- Smart School dipindah ke menu Madrasah dan bernama "Student Cookies" (`student-cookies/`).
- Tombol ID | EN di header; terjemahan ada di `content/i18n-en.js` (tambah baris untuk teks baru).
- Media sosial (Facebook, Instagram, YouTube) di `content/site.js` → tampil di footer dan Hubungi Kami.
- Palet: teal #00849B, teal gelap #00697F, emas #FFC32B, krem #FDFBF6, putih, teks #222 (lihat `public/css/tokens.css`).
- Menu Kerja Sama dipindah dari Hubungi Kami ke dropdown Madrasah (Kurikulum, Student Cookies, Kerja Sama).
- Menu Prestasi diganti dropdown **Sudut Siswa** (dulu Student Corner): Prestasi Siswa (dulu Student Achievement) (`student-achievement/`, data `content/prestasi.js`) dan Karya Siswa (dulu Student Showcase, `student-showcase/`, data `content/showcase.js`). Keduanya halaman terpisah, tanpa landing page. `prestasi/` lama otomatis dialihkan ke Student Achievement.
- Slider Beranda: 7 foto (`slide-1` … `slide-7`). Slide 1 memakai teks utama; slide lain punya caption sendiri (label, judul, deskripsi) di daftar `slider` pada `content/site.js`.
- Kurikulum (Beranda & Madrasah) kini 6 item di `content/kurikulum.js` (`PILAR`); Beranda hanya menampilkan judul, halaman Madrasah menampilkan deskripsi bila `isi` terisi.
- Halaman Madrasah > Kurikulum: tiap kurikulum tampil sebagai judul + paragraf selebar halaman (gaya daftar bergaris). Beranda tetap memakai kartu bernomor.

- Beranda: kolom statistik diganti enam kartu kurikulum (Modern & Smart Classroom, dst.); bagian Kurikulum tanpa nomor (`content/kurikulum.js`).
- Madrasah > "Student Cookies" diganti "Kenapa Mihada?" (folder tetap `student-cookies/`); deskripsi di `content/kenapa.js`.

- Madrasah > Kurikulum: pengantar + deskripsi lengkap enam kurikulum ada di `content/kurikulum-detail.js` (kartu Beranda tetap memakai `PILAR`).
Animasi: public/css/animations.css + public/js/animations.js (otomatis disisipkan oleh build-berita lewat template).
Loading logo + pop-up SPMB: public/css/intro.css, public/js/intro.js, poster public/img/spmb-poster.webp (pop-up hanya di Beranda).

## SEO & GEO
1. Isi `url` di `content/site.js` dengan domain website.
2. Jalankan `node lib/build-seo.js` setiap kali konten berubah, lalu commit hasilnya.
3. Halaman baru: tambahkan deskripsinya di `DESC` pada `lib/build-seo.js`.
4. Setelah online: daftarkan domain di Google Search Console dan Bing Webmaster Tools, kirim `sitemap.xml`.

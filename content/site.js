/* Pengaturan situs (kelak dari tabel `pengaturan`).
   Item dengan `children` tampil sebagai menu dropdown. */
window.SITE={
  /* Alamat website setelah online, contoh: 'https://domain-anda.sch.id' (lalu jalankan: node lib/build-seo.js) */
  url:'https://mi-plus-hilmarrusyda-smoky.vercel.app/',
  nama:'MI Plus Hilmarrusyda', merek:'Mihada', tagline:"Qur'ani & Berprestasi",
  alamat:'Jl. Ronggo Wijoyo II, Dusun Ngrobyong RT 03 RW 01, Desa Purworejo, Kec. Geger, Kab. Madiun, Jawa Timur 63171',
  wa:'6285655660206',
  /* Media sosial: tampil di footer (semua halaman) dan di halaman Hubungi Kami > Kanal Resmi */
  sosmed:[
    {nama:'Facebook',href:'https://www.facebook.com/share/1ZWNZ4iYDA/?mibextid=wwXIfr',ikon:'fb'},
    {nama:'Instagram',href:'https://www.instagram.com/mihadaschool/',ikon:'ig'},
    {nama:'YouTube',href:'https://www.youtube.com/@mihadaschool',ikon:'yt'}
    /* TikTok: hapus tanda komentar & isi URL bila sudah ada
    ,{nama:'TikTok',href:'https://www.tiktok.com/@USERNAME',ikon:'tt'} */
  ], waTampil:'0856-5566-0206', jam:"Senin - Kamis: 07.00 - 14.00 WIB | Jum'at - Sabtu: 07.00 - 11.00 WIB",
  spmb:'SPMB 2027-2028',
  /* Slider foto di Beranda: daftar nama file di folder public/img/ (satu folder dengan foto gedung).
     Cukup letakkan fotonya di folder tersebut dengan nama sesuai daftar ini (atau ubah daftar).
     File yang belum ada otomatis dilewati. Foto pertama tampil lebih dulu. */
  slider:[
    /* Slide 1 memakai teks utama Beranda (badge, judul, deskripsi, tombol). Slide lain: caption sendiri (label, judul, deskripsi). */
    {src:'slide-1.webp',alt:'Gedung MI Plus Hilmarrusyda'},
    {src:'slide-2.webp',alt:'Siswa dan guru Mihada pada Cambridge Assessment',label:'Bahasa Inggris',judul:'Cambridge Assessment',
      deskripsi:'Siswa dan guru Mihada berfoto bersama pada pelaksanaan Cambridge Assessment, dengan semangat Aim High, Stay Confident, Achieve Success.'},
    {src:'slide-3.webp',alt:'Mihada Awards Day',label:'Apresiasi',judul:'Mihada Awards Day',
      deskripsi:'Siswa berprestasi menerima sertifikat dan medali pada Mihada Awards Day bertema Born to Shine, Built to Inspire.'},
    {src:'slide-4.webp',alt:"Munaqosyah Al-Qur'an metode Ummi",label:"Al-Qur'an",judul:"Munaqosyah Al-Qur'an Metode Ummi",
      deskripsi:"Santri Mihada melantunkan bacaan Al-Qur'an dengan tartil dalam munaqosyah metode Ummi."},
    {src:'slide-5.webp',alt:'Manasik haji siswa Mihada',label:'Pembiasaan Ibadah',judul:'Manasik Haji',
      deskripsi:'Siswa Mihada mengenakan pakaian ihram dan berlatih tata cara ibadah haji bersama para pendamping.'},
    {src:'slide-6.webp',alt:'Karnaval budaya siswa Mihada',label:'Seni & Budaya',judul:'Karnaval Budaya',
      deskripsi:'Siswa Mihada tampil dengan kostum kesenian daerah, seperti Reog, dalam karnaval budaya.'},
    {src:'slide-7.webp',alt:'Pawai budaya siswa MI Plus Geger Hilmarrusyda',label:'Seni & Budaya',judul:'Pawai Budaya Mihada',
      deskripsi:'Siswa MI Plus Geger Hilmarrusyda berpawai dengan kostum warna-warni dan barongsai, membawa panji madrasah.'}
  ],
  nav:[
    {label:'Beranda',key:'beranda',href:'index.html'},
    {label:'Profil',key:'profil',href:'profil/index.html',children:[
      {label:'Identitas Lembaga',key:'profil-identitas',href:'profil/index.html'},
      {label:'Sejarah & Yayasan',key:'profil-sejarah',href:'profil/sejarah/index.html'},
      {label:'Founder',key:'profil-founder',href:'profil/founder/index.html'},
      {label:'Filosofi Nama',key:'profil-filosofi',href:'profil/filosofi/index.html'},
      {label:'Visi & Misi',key:'profil-visi',href:'profil/visi-misi/index.html'}
    ]},
    {label:'Madrasah',key:'kurikulum',href:'kurikulum/index.html',children:[
      {label:'Kurikulum',key:'kurikulum',href:'kurikulum/index.html'},
      {label:'Kenapa Mihada?',key:'cookies',href:'student-cookies/index.html'},
      {label:'Kerja Sama',key:'kerjasama',href:'kerja-sama/index.html'}
    ]},
    {label:'Sudut Siswa',key:'student-corner',href:'student-achievement/index.html',children:[
      {label:'Prestasi Siswa',key:'student-achievement',href:'student-achievement/index.html'},
      {label:'Karya Siswa',key:'student-showcase',href:'student-showcase/index.html'}
    ]},
    {label:'Hubungi Kami',key:'kontak',href:'hubungi-kami/index.html',children:[
      {label:'Kontak',key:'kontak',href:'hubungi-kami/index.html'},
      {label:'FAQ',key:'faq',href:'faq/index.html'}
    ]}
  ],
  footer:[
    {label:'Beranda',href:'index.html'},{label:'Profil',href:'profil/index.html'},{label:'Madrasah',href:'kurikulum/index.html'},
    {label:'Berita',href:'berita/index.html'},{label:'Prestasi Siswa',href:'student-achievement/index.html'},{label:'Karya Siswa',href:'student-showcase/index.html'},{label:'Agenda',href:'agenda/index.html'},
    {label:'Kerja Sama',href:'kerja-sama/index.html'}
  ]
};

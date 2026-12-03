/* Pembuat halaman detail berita: node lib/build-berita.js
   Template = lib/template-berita.html. */
const fs=require('fs'),path=require('path');
const w={};new Function('window',fs.readFileSync(path.join(__dirname,'../content/berita.js'),'utf8'))(w);
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const tgl=i=>new Date(i).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
const src=fs.readFileSync(path.join(__dirname,'template-berita.html'),'utf8');
w.BERITA.forEach(b=>{
  const dir=path.join(__dirname,'../berita',b.slug); fs.mkdirSync(dir,{recursive:true});
  const hero=b.gambar?`<img class="poster news-hero${b.slug.startsWith('pembukaan')?' news-hero-utuh':''}" src="../../${b.gambar}" alt="${esc(b.judul)}">`:'<div class="thumb news-hero"></div>';
  const body=`<p><b>Madiun, ${tgl(b.tanggal)} –</b> ${esc(b.ringkasan)}</p>${(b.isi||[]).map(p=>`<p>${esc(p)}</p>`).join('')}`;
  const out=src.replace(/<title>.*?<\/title>/,`<title>${esc(b.judul)} - MI Plus Hilmarrusyda (Mihada)</title>`)
    .replace(/<h1[^>]*>.*?<\/h1>/s,`<h1 style="max-width:900px;margin-top:.5rem">${esc(b.judul)}</h1>`)
    .replace(/<span class="badge badge-gold">Prestasi<\/span>/,`<span class="badge">${b.kategori}</span>`)
    .replace(/ \/ Prestasi<\/nav>/,` / ${b.kategori}</nav>`)
    .replace(/<span><i data-ic="calendar"><\/i> .*?<\/span><span>• .*?<\/span>/,`<span><i data-ic="calendar"></i> ${tgl(b.tanggal)}</span><span>• ${esc(b.penulis)}</span>`)
    .replace('<article class="section">','<article class="section berita-detail">')
    .replace(/<!--hero-->.*?<!--\/hero-->/s,`<!--hero-->${hero}<!--/hero-->`)
    .replace(/<div class="article">.*?<\/div><\/div><\/article>/s,`<div class="article">${body}</div></div></article>`);
  fs.writeFileSync(path.join(dir,'index.html'),out);
});

/* Perbarui meta SEO setelah halaman berita dibuat ulang */
require('./build-seo.js');

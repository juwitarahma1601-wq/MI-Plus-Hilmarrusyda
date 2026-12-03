/* SEO & GEO: node lib/build-seo.js
   Menulis meta tag, data terstruktur (JSON-LD), konten statis untuk crawler, sitemap.xml, robots.txt, llms.txt.
   Aman dijalankan berulang. Jalankan setiap kali isi folder content/ atau halaman berubah.
   Domain diisi di content/site.js (properti `url`). */
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const write=(f,s)=>fs.writeFileSync(path.join(ROOT,f),s);

/* Muat data & pembuat kartu yang sama dengan yang dipakai browser */
global.window=global;
const load=f=>new Function(read(f))();
['site','berita','faq','prestasi','showcase','kurikulum','kurikulum-detail','kenapa','agenda'].forEach(n=>load(`content/${n}.js`));
let pageRoot='./';
global.document={body:{dataset:{get root(){return pageRoot;}}}};
load('lib/utils.js'); load('components/cards.js');

const BASE=(SITE.url||'').trim().replace(/\/+$/,'');
const abs=p=>BASE+'/'+p;
const esc=Utils.esc;
const NAMA=`${SITE.nama} (${SITE.merek})`;
const DESC={
 'index.html':'MI Plus Hilmarrusyda (Mihada), madrasah ibtidaiyah swasta di Geger, Madiun: Al-Qur\'an metode Ummi, kurikulum nasional, dan Cambridge English.',
 'profil/index.html':'Identitas resmi MI Plus Hilmarrusyda (Mihada): NPSN 70044196, NSM 111235190078, status swasta, alamat di Geger, Kabupaten Madiun.',
 'profil/sejarah/index.html':'Sejarah MI Plus Hilmarrusyda dan yayasan yang menaungi madrasah berbasis akhlak dan Al-Qur\'an di Geger, Madiun.',
 'profil/founder/index.html':'Profil M. Ilman Syafi’an, M.H.I., pendiri MI Plus Hilmarrusyda (Mihada) di Madiun.',
 'profil/filosofi/index.html':'Makna nama Hilmarrusyda (santun dan cerdas) serta filosofi lambang dan warna logo Mihada.',
 'profil/visi-misi/index.html':'Visi dan misi MI Plus Hilmarrusyda: pendidikan Islami, modern, ramah anak untuk generasi Qur\'ani dan berprestasi.',
 'kurikulum/index.html':'Kurikulum MI Plus Hilmarrusyda Madiun: Nasional, Cambridge, Al-Qur\'an metode Ummi, Agama Kemenag, ekstrakurikuler, dan kokurikuler.',
 'student-cookies/index.html':'Alasan memilih Mihada: kelas pintar, sekolah ramah anak, literasi, pembiasaan adab dan ibadah, serta pembinaan prestasi.',
 'kerja-sama/index.html':'Mitra pendidikan Mihada: Mentari Cambridge, Ummi Madiun Raya, Kwarcab Gerakan Pramuka, dan KPM Indonesia.',
 'student-achievement/index.html':'Prestasi siswa MI Plus Hilmarrusyda: OSIM Jawa-Bali, tahfidz, pencak silat, dan International Kangaroo Mathematics Contest 2026.',
 'student-showcase/index.html':'Karya dan kegiatan siswa Mihada: projek P5-P2RA, Cambridge Assessment, munaqosyah, manasik haji, dan karnaval budaya.',
 'berita/index.html':'Berita, kegiatan, dan pengumuman resmi MI Plus Hilmarrusyda (Mihada) Geger, Madiun.',
 'agenda/index.html':'Agenda kegiatan MI Plus Hilmarrusyda (Mihada) Geger, Madiun.',
 'faq/index.html':'Jawaban tentang program, pendaftaran, target hafalan, lokasi, dan jam layanan MI Plus Hilmarrusyda Madiun.',
 'hubungi-kami/index.html':`Alamat, jam layanan, dan WhatsApp ${SITE.waTampil} MI Plus Hilmarrusyda di Desa Purworejo, Geger, Madiun.`,
 'spmb/index.html':'SPMB 2027-2028 MI Plus Hilmarrusyda Madiun. Gelombang Inden 1 November 2026 - 31 Januari 2027 gratis pendaftaran; Reguler 1 Februari - 30 Juni 2027.'
};
BERITA.forEach(b=>DESC[`berita/${b.slug}/index.html`]=b.ringkasan);

const ORG_ID=abs('#sekolah');
const school={'@type':'ElementarySchool','@id':ORG_ID,name:SITE.nama,alternateName:[SITE.merek,'Mihada School'],slogan:SITE.tagline,
 description:DESC['index.html'],telephone:'+'+SITE.wa,
 address:{'@type':'PostalAddress',streetAddress:'Jl. Ronggo Wijoyo II, Dusun Ngrobyong RT 03 RW 01, Desa Purworejo',addressLocality:'Geger',addressRegion:'Madiun, Jawa Timur',postalCode:'63171',addressCountry:'ID'},
 identifier:[{'@type':'PropertyValue',propertyID:'NPSN',value:'70044196'},{'@type':'PropertyValue',propertyID:'NSM',value:'111235190078'}],
 founder:{'@type':'Person',name:'M. Ilman Syafi’an, M.H.I.'},
 openingHoursSpecification:[
  {'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday'],opens:'07:00',closes:'14:00'},
  {'@type':'OpeningHoursSpecification',dayOfWeek:['Friday','Saturday'],opens:'07:00',closes:'11:00'}],
 sameAs:SITE.sosmed.map(s=>s.href.split('?')[0]),
 ...(BASE&&{url:abs(''),logo:abs('public/img/logo.png'),image:abs('public/img/gedung-utama.webp')})};

/* Isi elemen ber-id dengan HTML statis (JavaScript tetap menimpanya di browser) */
function fill(html,id,inner){
  const re=new RegExp(`(<(div|h2|p|b)\\b[^>]*\\bid="${id}"[^>]*>)(?:<!--pre-->[\\s\\S]*?<!--/pre-->|[^<]*)(</\\2>)`);
  if(!re.test(html)) throw new Error('Elemen #'+id+' tidak ditemukan');
  return html.replace(re,(_,a,t,z)=>`${a}<!--pre-->${inner}<!--/pre-->${z}`);
}
const clean=s=>s.replace(/<i data-ic="[^"]*"><\/i>/g,'');
const sections=list=>list.map(k=>`<section class="kur-item"><h3>${k.judul}</h3>${k.isi.map(t=>`<p>${t}</p>`).join('')}</section>`).join('');
const baru=[...BERITA].sort((a,b)=>b.tanggal.localeCompare(a.tanggal));
const links=list=>`<ul>${list.map(n=>`<li><a href="${Utils.url(n.href)}">${n.label}</a></li>`).join('')}</ul>`;
const menu=SITE.nav.flatMap(n=>n.children||[n]);

const pages=Object.keys(DESC);
for(const file of pages){
  let h=read(file);
  pageRoot=(h.match(/data-root="([^"]*)"/)||[])[1]||'./';
  const b=BERITA.find(x=>file===`berita/${x.slug}/index.html`);
  const h1=h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&#39;/g,"'");
  const label=file==='index.html'?null:h.match(/<title>([\s\S]*?)<\/title>/)[1].split(' - ')[0].replace(/&#39;/g,"'").replace(/&amp;/g,'&');
  const title=label?`${label} - ${NAMA} Madiun`:`${NAMA} - Madrasah Ibtidaiyah di Geger, Madiun`;
  h=h.replace(/<title>[\s\S]*?<\/title>/,()=>`<title>${esc(title)}</title>`);

  const url=BASE?abs(file.replace(/index\.html$/,'')):'';
  const img=b&&b.gambar?b.gambar:'public/img/gedung-utama.webp';
  const graph=[school];
  if(file==='index.html') graph.push({'@type':'WebSite','@id':abs('#website'),name:NAMA,inLanguage:'id',publisher:{'@id':ORG_ID},...(BASE&&{url:abs('')})});
  else {
    const crumbs=[['Beranda','']];
    if(b) crumbs.push(['Berita','berita/']);
    crumbs.push([h1,file.replace(/index\.html$/,'')]);
    if(BASE) graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:abs(p)}))});
  }
  if(b) graph.push({'@type':'NewsArticle',headline:b.judul,description:b.ringkasan,datePublished:b.tanggal,inLanguage:'id',
    articleSection:b.kategori,author:{'@id':ORG_ID},publisher:{'@id':ORG_ID},...(BASE&&{image:[abs(img)],mainEntityOfPage:url})});
  if(file==='faq/index.html') graph.push({'@type':'FAQPage',mainEntity:FAQ.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))});

  const meta=[
    `<meta name="description" content="${esc(DESC[file])}">`,
    `<meta property="og:type" content="${b?'article':'website'}">`,
    `<meta property="og:site_name" content="${esc(NAMA)}">`,
    `<meta property="og:locale" content="id_ID">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(DESC[file])}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    ...(BASE?[`<link rel="canonical" href="${url}">`,`<meta property="og:url" content="${url}">`,`<meta property="og:image" content="${abs(img)}">`]:[]),
    ...(file==='index.html'?['<link rel="preload" as="image" href="public/img/slide-1.webp" fetchpriority="high">']:[]),
    `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}</script>`
  ].join('\n');
  h=h.replace(/\n?<!--seo-->[\s\S]*?<!--\/seo-->/,'').replace('</title>',()=>`</title>\n<!--seo-->\n${meta}\n<!--/seo-->`);

  h=fill(h,'site-header',`<nav>${links(menu)}</nav>`);
  h=fill(h,'site-footer',`<footer><p>${esc(NAMA)}. ${esc(SITE.alamat)}</p><p>WhatsApp: <a href="${Utils.wa()}">${SITE.waTampil}</a>. ${esc(SITE.jam)}</p>${links(SITE.footer)}</footer>`);
  if(file==='index.html'){
    h=fill(h,'home-pilar',PILAR.map((p,i)=>Cards.pilar({...p,isi:p.ringkas||''},i)).join(''));
    h=fill(h,'home-feed',baru.slice(0,4).map(x=>Cards.berita(x)).join(''));
  }
  if(file==='kurikulum/index.html'){h=fill(h,'kur-judul',esc(KUR_JUDUL));h=fill(h,'kur-intro',esc(KUR_INTRO));h=fill(h,'list-pilar',sections(KUR_DETAIL));}
  if(file==='student-cookies/index.html') h=fill(h,'list-kenapa',sections(KENAPA));
  if(file==='student-achievement/index.html') h=fill(h,'list-prestasi',PRESTASI.map(x=>Cards.prestasi(x)).join(''));
  if(file==='student-showcase/index.html') h=fill(h,'list-showcase',SHOWCASE.map(x=>Cards.showcase(x)).join(''));
  if(file==='berita/index.html') h=fill(h,'list-berita',baru.map(x=>Cards.berita(x)).join(''));
  if(file==='agenda/index.html') h=fill(h,'list-agenda',[...AGENDA].sort((a,c)=>a.tanggal.localeCompare(c.tanggal)).map(x=>Cards.agenda(x)).join(''));
  if(file==='faq/index.html') h=fill(h,'list-faq',FAQ.map(f=>`<details class="card"><summary><b>${esc(f.q)}</b></summary><p style="margin:.75rem 0 0">${esc(f.a)}</p></details>`).join(''));
  write(file,clean(h)===h?h:h.replace(/<!--pre-->[\s\S]*?<!--\/pre-->/g,clean));
}

/* llms.txt: ringkasan fakta untuk mesin AI (pelengkap, bukan standar resmi) */
const link=(label,p)=>`- [${label}](${BASE?abs(p):'/'+p})`;
write('llms.txt',`# ${NAMA}

> ${DESC['index.html']}

## Fakta utama
- Nama resmi: ${SITE.nama}; nama populer: ${SITE.merek}
- NPSN: 70044196; NSM: 111235190078; status swasta, di bawah Kementerian Agama
- Alamat: ${SITE.alamat}
- WhatsApp Humas: ${SITE.waTampil}
- Jam layanan: ${SITE.jam}

## Halaman
${pages.map(f=>link(DESC[f],f.replace(/index\.html$/,''))).join('\n')}

## Tanya jawab
${FAQ.map(f=>`### ${f.q}\n${f.a}`).join('\n\n')}
`);

write('robots.txt',`User-agent: *\nAllow: /\nDisallow: /lib/template-berita.html\n${BASE?`\nSitemap: ${abs('sitemap.xml')}\n`:''}`);
if(BASE) write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(f=>{
  const b=BERITA.find(x=>f.includes('/'+x.slug+'/'));
  return `<url><loc>${abs(f.replace(/index\.html$/,''))}</loc>${b?`<lastmod>${b.tanggal}</lastmod>`:''}</url>`;}).join('\n')}\n</urlset>\n`);
console.log(`SEO: ${pages.length} halaman diperbarui.`+(BASE?'':' PERHATIAN: SITE.url kosong, jadi canonical, og:image, dan sitemap.xml belum dibuat.'));

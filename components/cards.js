/* Pembuat kartu yang dipakai ulang di beberapa halaman */
window.Cards={
  berita(b){
    const img=b.gambar?`<img class="thumb" src="${Utils.url(b.gambar)}" alt="${Utils.esc(b.judul)}" loading="lazy">`:'<div class="thumb"></div>';
    return `<article class="card news-card" data-category="${b.kategori}">${img}
      <div class="meta" style="margin-top:1rem"><span class="badge ${b.kategori==='Prestasi'?'badge-gold':''}">${b.kategori}</span>
        <time datetime="${b.tanggal}">${Utils.tanggal(b.tanggal)}</time><span>• ${Utils.esc(b.penulis)}</span></div>
      <h3>${Utils.esc(b.judul)}</h3><p>${Utils.esc(b.ringkasan)}</p>
      <a class="badge" href="${Utils.url('berita/'+b.slug+'/index.html')}">Baca selengkapnya →</a></article>`;
  },
  prestasi(p){
    const img=p.gambar&&p.izin_wali?`<img class="poster" src="${Utils.url(p.gambar)}" alt="Poster: ${Utils.esc(p.judul)}" loading="lazy">`:'';
    const siswa=p.izin_wali?p.siswa:'Siswa Mihada';
    return `<article class="card">${img}<div class="meta"><span class="badge">${p.bidang}</span><span>${p.bulan}</span></div>
      <h3>${Utils.esc(p.judul)}</h3><p>${Utils.esc(p.deskripsi)}</p>
      <div class="callout"><small>${Utils.esc(p.tingkat)}</small><br><b class="trophy">${Utils.ic('trophy')} ${Utils.esc(p.capaian)}</b><br><small>${Utils.esc(siswa)}</small></div></article>`;
  },
  showcase(s){
    const img=s.gambar?`<img class="thumb" src="${Utils.url(s.gambar)}" alt="${Utils.esc(s.judul)}" loading="lazy">`:'';
    const more=s.href?`<a class="badge" href="${Utils.url(s.href)}">Lihat selengkapnya →</a>`:'';
    return `<article class="card news-card">${img}<div class="meta" style="margin-top:${img?'1rem':'0'}"><span class="badge">${Utils.esc(s.kategori)}</span></div>
      <h3>${Utils.esc(s.judul)}</h3><p>${Utils.esc(s.deskripsi)}</p>${more}</article>`;
  },
  kurikulum(p){
    return `<section class="kur-item"><h3>${p.judul}</h3>${p.isi?`<p>${p.isi}</p>`:''}</section>`;
  },
  agenda(a){
    const d=new Date(a.tanggal);
    return `<article class="card" style="display:flex;gap:1rem"><div class="agenda-date"><b>${d.getDate()}</b>${d.toLocaleDateString(Utils.locale,{month:'short',year:'numeric'})}</div>
      <div><h3>${Utils.esc(a.judul)}</h3><p>${Utils.esc(a.ket)}</p></div></article>`;
  },
  pilar(p,i){
    return `<article class="card pillar"><span class="no">0${i+1}</span><span class="ic-tile">${Utils.ic(p.ikon)}</span><br>
      ${p.label?`<span class="badge badge-gold">${p.label}</span>`:''}<h3 style="margin-top:.5rem">${p.judul.replace(/\s*(\(.*\))$/,'<span class="kurung">$1</span>')}</h3>${p.isi?`<p>${p.isi}</p>`:''}</article>`;
  },
  cta(){
    return `<section class="section"><div class="container"><div class="cta"><div><h2>Wujudkan Generasi Qur'ani &amp; Berprestasi Bersama Mihada</h2>
      <p>Penerimaan santri baru ${SITE.spmb} dibuka. Kuota terbatas.</p></div>
      <a class="btn btn-gold" href="${Utils.wa(Utils.t('Halo, saya ingin mendaftar '+SITE.spmb,'Hello, I would like to register for '+SITE.spmb+' admission.'))}" target="_blank" rel="noopener">Daftar / Konsultasi</a></div></div></section>`;
  }
};

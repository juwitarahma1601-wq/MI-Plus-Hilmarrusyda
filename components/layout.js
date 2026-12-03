/* Navbar (dengan dropdown) + tombol bahasa ID/EN + Footer + tombol WhatsApp, dipasang ke #site-header / #site-footer */
(function(){
  const {url,wa,ic}=Utils, alias={berita:'beranda',agenda:'beranda'}, raw=document.body.dataset.page, page=alias[raw]||raw;
  const item=n=>{
    if(!n.children) return `<a href="${url(n.href)}" class="${n.key===page?'active':''}">${n.label}</a>`;
    const aktif=n.children.some(c=>c.key===page)||n.key===page;
    return `<div class="dropdown"><a href="${url(n.href)}" class="${aktif?'active':''}">${n.label}</a>
      <div class="dropdown-menu">${n.children.map(c=>`<a href="${url(c.href)}">${c.label}</a>`).join('')}</div></div>`;
  };
  const L=Utils.lang;
  document.getElementById('site-header').innerHTML=`
  <header class="site-header"><div class="container">
    <a class="brand" href="${url('index.html')}"><img src="${url('public/img/logo.png')}" alt="Mihada - ${SITE.nama}"></a>
    <nav class="nav" id="nav">${SITE.nav.map(item).join('')}</nav>
    <div class="header-actions">
      <div class="lang" role="group" aria-label="Bahasa / Language">${ic('globe')}
        <button type="button" data-lang="id" class="${L==='id'?'active':''}" aria-pressed="${L==='id'}" title="Bahasa Indonesia">ID</button>
        <button type="button" data-lang="en" class="${L==='en'?'active':''}" aria-pressed="${L==='en'}" title="English">EN</button></div>
      <a class="btn btn-gold" href="${url('spmb/index.html')}"><span>SPMB</span><span class="yr"> 2027-2028</span></a>
      <button class="menu-btn" id="menu-btn" aria-label="Menu">${ic('menu')}</button></div>
  </div></header>`;
  document.getElementById('site-footer').innerHTML=`
  <footer class="site-footer"><div class="container grid grid-3">
    <div><h4>MIHADA – ${SITE.nama}</h4><p>Lembaga pendidikan Islam dasar unggulan, ramah anak, memadukan tahfidz Al-Qur'an, sains modern, dan adab mulia.</p><p>${ic('pin')}<span>${SITE.alamat}</span></p></div>
    <div><h4>Tautan Cepat</h4><ul>${SITE.footer.map(n=>`<li><a href="${url(n.href)}">${n.label}</a></li>`).join('')}</ul></div>
    <div><h4>Kontak</h4><p>${ic('chat')}<a href="${wa()}" target="_blank" rel="noopener">WhatsApp Humas: ${SITE.waTampil}</a></p><p>${ic('clock')}<span>${SITE.jam}</span></p><div class="sosmed">${SITE.sosmed.map(s=>`<a href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.nama} Mihada" title="${s.nama}">${ic(s.ikon)}</a>`).join('')}</div></div>
  </div><div class="container footer-bottom">© 2026 ${SITE.nama} (Mihada). Seluruh hak cipta dilindungi. · ${SITE.tagline}</div></footer>
  <a class="wa-float" href="${wa()}" target="_blank" rel="noopener" aria-label="WhatsApp Mihada">${ic('chat')}<span>Tanya Mihada</span></a>`;
  document.querySelectorAll('[data-ic]').forEach(e=>{e.outerHTML=ic(e.dataset.ic);}); // ikon statis di halaman: <i data-ic="nama"></i>
  const nav=document.getElementById('nav'),mb=document.getElementById('menu-btn');
  /* Menu HP/tablet (< 1200px): submenu tertutup dulu, ketuk judul menu untuk membuka/menutup */
  const mobile=matchMedia('(max-width:1199px)'), drops=[...nav.querySelectorAll('.dropdown')];
  const setSub=(d,o)=>{d.classList.toggle('open',o); const a=d.firstElementChild; mobile.matches?a.setAttribute('aria-expanded',o):a.removeAttribute('aria-expanded');};
  const setMenu=o=>{nav.classList.toggle('open',o); mb.setAttribute('aria-expanded',o); document.body.classList.toggle('menu-open',o); if(!o) drops.forEach(d=>setSub(d,false));};
  drops.forEach(d=>{setSub(d,false); d.firstElementChild.addEventListener('click',e=>{
    if(!mobile.matches) return; e.preventDefault();
    const o=!d.classList.contains('open'); drops.forEach(x=>setSub(x,x===d&&o));
  });});
  mb.setAttribute('aria-expanded','false');
  mb.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
  document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!mb.contains(e.target)) setMenu(false);});
  mobile.addEventListener('change',()=>{setMenu(false); drops.forEach(d=>setSub(d,false));});
  /* Ganti bahasa: simpan pilihan lalu muat ulang halaman pada posisi yang sama */
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{
    const to=b.dataset.lang; if(to===Utils.lang) return;
    try{localStorage.setItem('mihada-lang',to);sessionStorage.setItem('mihada-scroll',String(scrollY));}catch(e){}
    location.reload();
  }));
  try{const y=sessionStorage.getItem('mihada-scroll'); if(y!==null){sessionStorage.removeItem('mihada-scroll');addEventListener('load',()=>scrollTo({top:+y,behavior:'instant'}));}}catch(e){}
})();

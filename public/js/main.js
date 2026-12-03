/* Render konten dinamis sesuai data-page di <body> */
(function(){
  const $=id=>document.getElementById(id), page=document.body.dataset.page, by=(a,b)=>new Date(b.tanggal)-new Date(a.tanggal);
  const ctaSlot=$('cta-slot'); if(ctaSlot) ctaSlot.innerHTML=Cards.cta();

  if(page==='beranda'){
    /* Kurikulum Unggulan: judul + deskripsi singkat (`ringkas`); deskripsi lengkap di Madrasah > Kurikulum */
    $('home-pilar').innerHTML=PILAR.map((p,i)=>Cards.pilar({...p,isi:p.ringkas||''},i)).join('');
    initSlider();
    const today=new Date(); today.setHours(0,0,0,0);
    const agenda=()=>{const up=AGENDA.filter(a=>new Date(a.tanggal)>=today),src=up.length?up:AGENDA;
      return [...src].sort((a,b)=>new Date(a.tanggal)-new Date(b.tanggal)).slice(0,3).map(Cards.agenda).join('');};
    const tabs={
      berita:{html:()=>[...BERITA].sort(by).slice(0,4).map(Cards.berita).join(''),link:'berita/index.html',label:'Lihat semua berita'},
      agenda:{html:agenda,link:'agenda/index.html',label:'Lihat semua agenda'}
    };
    const show=k=>{
      $('home-feed').classList.toggle('news-grid',k==='berita');
      $('home-feed').innerHTML=tabs[k].html();
      const a=$('home-feed-link'); a.href=tabs[k].link; a.textContent=tabs[k].label+' →';
      document.querySelectorAll('#home-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===k));
    };
    document.querySelectorAll('#home-tabs button').forEach(b=>b.addEventListener('click',()=>show(b.dataset.tab)));
    show('berita');
  }
  if(page==='student-achievement') $('list-prestasi').innerHTML=PRESTASI.map(Cards.prestasi).join('');
  if(page==='student-showcase') $('list-showcase').innerHTML=SHOWCASE.map(Cards.showcase).join('');
  if(page==='kurikulum'){
    $('kur-judul').textContent=KUR_JUDUL; $('kur-intro').textContent=KUR_INTRO;
    $('list-pilar').innerHTML=KUR_DETAIL.map(k=>`<section class="kur-item"><h3>${k.judul}</h3>${k.isi.map(t=>`<p>${t}</p>`).join('')}</section>`).join('');
  }
  if(page==='cookies') $('list-kenapa').innerHTML=KENAPA.map(k=>`<section class="kur-item"><h3>${k.judul}</h3>${k.isi.map(t=>`<p>${t}</p>`).join('')}</section>`).join('');
  if(page==='berita'&&$('list-berita')){
    let cat='all',q='';const grid=$('list-berita'),empty=$('empty'),count=$('count');
    const draw=()=>{
      const rows=[...BERITA].sort(by).filter(b=>(cat==='all'||b.kategori===cat)&&(b.judul+b.ringkasan).toLowerCase().includes(q));
      grid.innerHTML=rows.map(Cards.berita).join(''); empty.classList.toggle('hidden',rows.length>0); count.textContent=rows.length;
    };
    document.querySelectorAll('.filters button').forEach(btn=>btn.addEventListener('click',()=>{
      document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');cat=btn.dataset.cat;draw();}));
    if($('search')) $('search').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();draw();});
    draw();
  }
  /* Slider foto hero (geser dengan jari/mouse, tombol panah, titik, atau otomatis) */
  function initSlider(){
    const hero=$('hero'),track=$('hero-track'),ui=$('hero-ui'); if(!hero||!track) return;
    const probe=s=>new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=Utils.url('public/img/'+s.src);});
    const copy=hero.querySelector('.hero-copy'),mainCopy=copy?copy.innerHTML:'',caps=[null];
    const list=(window.SITE&&SITE.slider)||[]; const first=track.querySelector('img');
    const rest=list.filter(s=>!first||!first.getAttribute('src').endsWith(s.src));
    Promise.all(rest.map(probe)).then(imgs=>{
      imgs.forEach((im,i)=>{ if(!im) return;
        const d=document.createElement('div'); d.className='hero-slide';
        d.innerHTML=`<img class="hero-img" src="${im.src}" alt="${Utils.esc(rest[i].alt||'')}" draggable="false">`; track.appendChild(d); caps.push(rest[i]); });
      setup();
    });
    function setup(){
      const slides=[...track.children],n=slides.length; if(n<2){ui.classList.add('hidden');return;}
      const label=Utils.t(['Foto sebelumnya','Foto berikutnya','Foto'],['Previous photo','Next photo','Photo']);
      ui.classList.remove('hidden');
      ui.innerHTML=`<button class="hero-btn" data-d="-1" aria-label="${label[0]}">${Utils.ic('prev')}</button>
        <div class="hero-dots">${slides.map((_,i)=>`<button data-i="${i}" aria-label="${label[2]} ${i+1}"></button>`).join('')}</div>
        <button class="hero-btn" data-d="1" aria-label="${label[1]}">${Utils.ic('next')}</button>`;
      let idx=0,timer=null,sx=0,dx=0,drag=false;
      let shown=0;
      const caption=i=>{ if(!copy||i===shown) return; shown=i; const c=caps[i];
        const html=!c||!c.judul?mainCopy:`<span class="badge">${Utils.esc(c.label||'')}</span><h2>${Utils.esc(c.judul)}</h2><p>${Utils.esc(c.deskripsi||'')}</p>`;
        copy.classList.add('swap'); setTimeout(()=>{ if(shown===i){copy.innerHTML=html;} copy.classList.remove('swap'); },220); };
      const go=i=>{idx=(i+n)%n;caption(idx);track.style.transition='';track.style.transform=`translateX(${-idx*100}%)`;
        ui.querySelectorAll('.hero-dots button').forEach((b,k)=>{b.classList.toggle('active',k===idx);b.setAttribute('aria-current',k===idx);});};
      const stop=()=>{clearInterval(timer);timer=null;};
      const play=()=>{stop(); if(!matchMedia('(prefers-reduced-motion: reduce)').matches) timer=setInterval(()=>go(idx+1),5500);};
      ui.addEventListener('click',e=>{const b=e.target.closest('button'); if(!b) return; go(b.dataset.d?idx+ +b.dataset.d:+b.dataset.i); play();});
      hero.addEventListener('pointerdown',e=>{ if(e.target.closest('a,button')||(e.pointerType==='mouse'&&e.button!==0)) return; drag=true;sx=e.clientX;dx=0;stop();track.style.transition='none';});
      addEventListener('pointermove',e=>{ if(!drag) return; dx=e.clientX-sx; track.style.transform=`translateX(calc(${-idx*100}% + ${dx}px))`;});
      const end=()=>{ if(!drag) return; drag=false; const w=hero.offsetWidth||1; go(Math.abs(dx)>Math.min(60,w/6)?idx+(dx<0?1:-1):idx); play();};
      addEventListener('pointerup',end); addEventListener('pointercancel',end);
      hero.addEventListener('mouseenter',stop); hero.addEventListener('mouseleave',()=>{if(!drag)play();});
      hero.addEventListener('focusin',stop); hero.addEventListener('focusout',play);
      document.addEventListener('visibilitychange',()=>document.hidden?stop():play());
      go(0); play();
    }
  }
  const copy=$('copy-link'); if(copy) copy.addEventListener('click',()=>{
    (navigator.clipboard?navigator.clipboard.writeText(location.href):Promise.resolve()).finally(()=>{copy.textContent=Utils.t('Tersalin!','Copied!');setTimeout(()=>copy.textContent=Utils.t('Salin Tautan','Copy Link'),2000);});});
})();

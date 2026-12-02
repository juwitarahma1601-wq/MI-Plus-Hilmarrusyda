/* Animasi Mihada: scroll reveal, bilah progres, status header.
   Hanya menambah kelas CSS; tidak mengubah isi halaman.
   Konten yang dibuat ulang oleh main.js (tab berita/agenda, filter) ikut dianimasikan lewat MutationObserver. */
(function(){
  'use strict';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Bilah progres scroll + bayangan header ---- */
  var bar=document.createElement('div'); bar.className='scroll-progress'; bar.setAttribute('aria-hidden','true');
  document.body.appendChild(bar);
  var ticking=false;
  function onScroll(){
    if(ticking) return; ticking=true;
    requestAnimationFrame(function(){
      var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
      bar.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
      var hd=document.querySelector('.site-header'); if(hd) hd.classList.toggle('scrolled',scrollY>12);
      ticking=false;
    });
  }
  addEventListener('scroll',onScroll,{passive:true}); addEventListener('resize',onScroll); onScroll();

  if(reduce||!('IntersectionObserver' in window)) return;

  /* ---- Scroll reveal ---- */
  var SEL=[
    'main h2','main .card','main .kur-item','main .cta','main .table-wrap','main .journey li','main .quote',
    'main .callout','main .article>*','main .filters','main .search','main .layout-side>*','main .partner',
    'main .founder>*','main .section>.container>p','main .section>.container>.badge','.site-footer .grid>*'
  ].join(',');
  /* elemen yang sudah dianimasikan lewat CSS keyframes saat halaman dibuka */
  var SKIP='.hero,.page-head,main>article.section>.container>*:not(.article)';

  var io=new IntersectionObserver(function(entries){
    var hits=entries.filter(function(e){return e.isIntersecting;});
    hits.sort(function(a,b){var r=a.boundingClientRect,s=b.boundingClientRect;return (r.top-s.top)||(r.left-s.left);});
    hits.forEach(function(e,i){
      var el=e.target, d=Math.min(i,5)*90;
      io.unobserve(el);
      el.style.setProperty('--d',d+'ms');
      requestAnimationFrame(function(){ el.classList.add('in'); });
      /* bersihkan kelas setelah selesai agar hover/transisi bawaan tidak tertunda */
      setTimeout(function(){
        el.classList.remove('reveal','in'); el.style.removeProperty('--d'); el.removeAttribute('data-rv');
      },1000+d);
    });
  },{threshold:0,rootMargin:'0px 0px -8% 0px'});

  var loading=document.documentElement.classList.contains('is-loading'), queue=[];
  addEventListener('mihada:ready',function(){ loading=false; queue.splice(0).forEach(function(e){io.observe(e);}); });

  function variant(el){
    if(el.matches('.founder>img,.founder-img,.journey li')) return 'left';
    if(el.matches('.founder>:not(img)')) return 'right';
    if(el.matches('.cta')) return 'zoom';
    return '';
  }
  function prep(el){
    if(el.__rv||el.closest(SKIP)) return;
    if(el.parentElement&&el.parentElement.closest(SEL)) return; // elemen anak ikut induknya
    el.__rv=true;
    var v=variant(el); if(v) el.setAttribute('data-rv',v);
    el.classList.add('reveal');
    if(loading) queue.push(el); else io.observe(el);
  }
  function scan(root){
    if(root.nodeType!==1) return;
    if(root.matches(SEL)) prep(root);
    root.querySelectorAll(SEL).forEach(prep);
  }
  scan(document.body);
  new MutationObserver(function(ms){
    ms.forEach(function(m){ m.addedNodes.forEach(scan); });
  }).observe(document.body,{childList:true,subtree:true});
})();

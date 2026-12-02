/* Loading logo Mihada + pop-up poster SPMB (hanya di Beranda). */
(function(){
  'use strict';
  var h=document.documentElement, MIN=800, done=false;
  var en=false; try{en=localStorage.getItem('mihada-lang')==='en';}catch(e){}

  function finish(){
    if(done) return; done=true;
    if(!h.classList.contains('is-loading')){ window.dispatchEvent(new Event('mihada:ready')); openPromo(); return; }
    h.classList.add('loader-out');
    setTimeout(function(){
      h.classList.remove('is-loading','loader-out');
      window.dispatchEvent(new Event('mihada:ready'));
      setTimeout(openPromo,350);
    },600);
  }
  function whenReady(){
    var wait=Math.max(0,MIN-(window.performance?performance.now():0));
    setTimeout(finish,wait);
  }
  if(document.readyState==='complete') whenReady(); else addEventListener('load',whenReady);
  setTimeout(finish,6000); // pengaman bila ada gambar yang lambat

  /* ---- Pop-up poster SPMB ---- */
  function openPromo(){
    if(document.body.dataset.page!=='beranda'||document.querySelector('.promo')) return;
    var root=document.body.dataset.root||'./', last=document.activeElement;
    var alt=en?'SPMB Mihada School 2027-2028 admission poster':'Poster pendaftaran SPMB Mihada School 2027-2028';
    var close=en?'Close':'Tutup';
    var el=document.createElement('div'); el.className='promo'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label',alt);
    el.innerHTML='<div class="promo-box"><button type="button" class="promo-close" aria-label="'+close+'"><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'+
      '<a href="'+root+'spmb/index.html"><img src="'+root+'public/img/spmb-poster.webp" alt="'+alt+'"></a></div>';
    document.body.appendChild(el);
    var shut=function(){
      el.classList.remove('open'); h.classList.remove('promo-lock'); document.removeEventListener('keydown',key);
      setTimeout(function(){el.remove();},450); if(last&&last.focus) try{last.focus();}catch(e){}
    };
    var key=function(e){
      if(e.key==='Escape') shut();
      else if(e.key==='Tab'){ var f=el.querySelectorAll('button,a'); if(!f.length) return;
        var a=f[0],b=f[f.length-1]; if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus();} else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus();} }
    };
    el.addEventListener('click',function(e){ if(e.target===el||e.target.closest('.promo-close')) shut(); });
    document.addEventListener('keydown',key);
    var img=el.querySelector('img'), show=function(){ h.classList.add('promo-lock'); requestAnimationFrame(function(){el.classList.add('open'); el.querySelector('.promo-close').focus({preventScroll:true});}); };
    if(img.complete) show(); else { img.addEventListener('load',show); img.addEventListener('error',function(){el.remove();}); }
  }
})();

/* Terjemahan otomatis Indonesia -> Inggris.
   Aktif bila pengunjung memilih EN (disimpan di localStorage 'mihada-lang').
   Kamus ada di content/i18n-en.js: { "teks Indonesia": "English text" }.
   Teks yang belum ada di kamus tetap tampil dalam bahasa Indonesia. */
(function(){
  const done=()=>document.documentElement.classList.remove('i18n-pending');
  if(!window.Utils||Utils.lang!=='en'){done();return;}
  const D=window.I18N_EN||{};
  const MON={Januari:'January',Februari:'February',Maret:'March',April:'April',Mei:'May',Juni:'June',Juli:'July',Agustus:'August',September:'September',Oktober:'October',November:'November',Desember:'December'};
  const monRe=new RegExp('\\b('+Object.keys(MON).join('|')+')\\b','g');
  const norm=s=>s.replace(/\s+/g,' ').trim();
  const tr=s=>{
    const k=norm(s); if(!k||!/[A-Za-z]/.test(k)) return null;
    let v=D[k]; if(v===undefined){const m=k.replace(monRe,x=>MON[x]); if(m===k) return null; v=m;}
    const a=s.match(/^\s*/)[0],b=s.match(/\s*$/)[0]; return a+v+b;
  };
  const ATTR=['alt','placeholder','aria-label','title'];
  function text(n){const v=tr(n.nodeValue); if(v!==null&&v!==n.nodeValue) n.nodeValue=v;}
  function walk(root){
    if(root.nodeType===3){ if(!/^(SCRIPT|STYLE)$/.test(root.parentNode&&root.parentNode.nodeName)) text(root); return; }
    if(root.nodeType!==1||/^(SCRIPT|STYLE|SVG)$/i.test(root.nodeName)) return;
    const els=[root,...root.querySelectorAll('*')];
    els.forEach(el=>ATTR.forEach(a=>{ if(el.hasAttribute&&el.hasAttribute(a)){const v=tr(el.getAttribute(a)); if(v!==null) el.setAttribute(a,v);} }));
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE)$/i.test(n.parentNode.nodeName)||n.parentNode.closest('svg')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
    const list=[];while(w.nextNode()) list.push(w.currentNode); list.forEach(text);
  }
  walk(document.body);
  /* judul tab: "Judul Halaman - Nama Sekolah" */
  const i=document.title.indexOf(' - ');
  if(i>0){const v=tr(document.title.slice(0,i)); if(v!==null) document.title=v.trim()+document.title.slice(i);}
  else {const v=tr(document.title); if(v!==null) document.title=v.trim();}
  document.documentElement.lang='en';
  /* konten yang dibuat ulang saat interaksi (tab berita/agenda, filter, pesan formulir) */
  new MutationObserver(ms=>ms.forEach(m=>{
    if(m.type==='characterData') text(m.target);
    else m.addedNodes.forEach(walk);
  })).observe(document.body,{childList:true,subtree:true,characterData:true});
  done();
})();

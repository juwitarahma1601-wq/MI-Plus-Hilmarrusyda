/* Skrip khusus halaman agenda & SPMB */
(function(){
  const $=id=>document.getElementById(id), page=document.body.dataset.page;
  if(page==='agenda'){
    $('list-agenda').innerHTML=[...AGENDA].sort((a,b)=>new Date(a.tanggal)-new Date(b.tanggal)).map(Cards.agenda).join('');
  }
  if(page==='kontak'){ // tautan media sosial di Kanal Resmi
    const box=$('kanal-links');
    if(box) box.innerHTML=SITE.sosmed.map(s=>`<a class="btn btn-white" href="${s.href}" target="_blank" rel="noopener noreferrer">${Utils.ic(s.ikon)} ${s.nama}</a>`).join('');
  }
  if(page==='spmb'){
    const f=$('form-minat'),msg=$('form-msg');
    f.addEventListener('submit',e=>{
      e.preventDefault(); const d=Object.fromEntries(new FormData(f));
      if(d.website) return; // honeypot: bot mengisi kolom tersembunyi
      if(!(d.wali||'').trim()||!(d.anak||'').trim()||!(d.alamat||'').trim()||!(d.asal||'').trim()){msg.textContent=Utils.t('Mohon lengkapi data dengan benar.','Please complete the form correctly.');return;}
      /* Tahap Supabase: kirim ke /api/minat-spmb, lalu tampilkan tombol WA */
      const en={'Gelombang Inden (Gratis Pendaftaran)':'Early (Inden) Wave (Free Registration)','Gelombang Reguler':'Regular Wave'};
      const teks=Utils.t(`Halo Mihada, saya ${d.wali} ingin mendaftarkan ${d.anak} (asal ${d.asal}, alamat ${d.alamat}) melalui ${d.jalur}, ${SITE.spmb}.`,
        `Hello Mihada, I am ${d.wali}. I would like to register ${d.anak} (previous school: ${d.asal}; address: ${d.alamat}) through the ${en[d.jalur]||d.jalur}, ${SITE.spmb}.`);
      msg.innerHTML=`Terima kasih! <a class="btn btn-gold" href="${Utils.wa(teks)}" target="_blank" rel="noopener">Lanjut via WhatsApp</a>`;f.reset();
    });
  }
})();
/* Halaman FAQ */
(function(){
  if(document.body.dataset.page!=='faq') return;
  document.getElementById('list-faq').innerHTML=FAQ.map(f=>`<details class="card"><summary><b>${Utils.esc(f.q)}</b></summary><p style="margin:.75rem 0 0">${Utils.esc(f.a)}</p></details>`).join('');
})();

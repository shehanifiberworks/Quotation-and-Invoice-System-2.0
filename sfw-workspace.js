/* SFW Step 36 – Screen-only navigation for the original Step 24 editor. */
(function(){
  'use strict';
  const panel=document.getElementById('sfw-workspace');
  const toggle=document.getElementById('sfw-workspace-toggle');
  const backdrop=document.getElementById('sfw-workspace-backdrop');
  function close(){panel?.classList.remove('sfw-open');backdrop?.classList.remove('sfw-visible');toggle?.setAttribute('aria-expanded','false');}
  function show(){panel?.classList.add('sfw-open');backdrop?.classList.add('sfw-visible');toggle?.setAttribute('aria-expanded','true');}
  function go(section){
    close();
    if(matchMedia('(max-width:900px)').matches && typeof window.sfgSetMobileView==='function')window.sfgSetMobileView('edit');
    const target=section==='details'?document.getElementById('sfw-details-section'):section==='items'?document.getElementById('sfw-items-section'):document.getElementById('sfw-drafts-section');
    target?.scrollIntoView({behavior:'smooth',block:'start'});
    if(section==='drafts')setTimeout(()=>document.getElementById('draft-select')?.focus({preventScroll:true}),350);
  }
  function theme(){
    const dark=document.body.classList.toggle('sfw-workspace-dark');
    try{localStorage.setItem('sfw_step36_dark',dark?'1':'0');}catch(_e){}
  }
  function clearDetails(){
    const ok=window.confirm('Clear Quotation / Invoice Details only?\n\nThis clears dates, customer, address, PR No, RD No, document number and subject in the current editor. Items, Delivery Orders, Saved Drafts, Terms and uploaded stamp will not be deleted.');
    if(!ok)return false;
    const ids=['in-date','in-cdate','in-address','in-cust-addr','in-pono','in-rdno','in-qno','in-subject'];
    ids.forEach(id=>{const e=document.getElementById(id);if(e)e.value='';});
    // Reset just the auto-complete-date override when available, not any saved records.
    try{ if(typeof window.sync==='function')window.sync(); }catch(e){console.warn('Preview update:',e);}
    try{ if(typeof window.saveAllFormState==='function')window.saveAllFormState(); }catch(e){console.warn('Local form state update:',e);}
    try{ if(typeof window.checkAutoSave==='function')window.checkAutoSave(); }catch(e){console.warn('Draft update:',e);}
    close();document.getElementById('in-address')?.focus();
    return true;
  }
  function resize(){
    if(window.matchMedia('(max-width:900px)').matches||document.body.classList.contains('sheet-view'))return;
    const host=document.querySelector('.main-wrapper > .preview-viewport');
    if(!host)return;
    const available=host.getBoundingClientRect().width;
    const scale=Math.max(.29,Math.min(1,(available-3)/(210/25.4*96)));
    host.style.setProperty('--sfw-ws-preview-scale',String(scale));
    host.style.setProperty('--sfw-ws-preview-h',`${Math.ceil(297/25.4*96*scale)+4}px`);
  }
  function cloud(){
    const status=document.getElementById('sfw-ws-cloud-status');if(!status)return;
    let enabled=false;
    try{enabled=Boolean(window.SFGCloud?.enabled?.());}catch(_e){}
    status.textContent=enabled?'Cloud configured (not yet verified as synced)':'Local storage · Cloud not configured';
  }
  window.SFWWorkspace36={go,theme,clearDetails,close,resize};
  toggle?.addEventListener('click',()=>panel?.classList.contains('sfw-open')?close():show());
  backdrop?.addEventListener('click',close);
  window.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  window.addEventListener('resize',()=>requestAnimationFrame(resize),{passive:true});
  try{if(localStorage.getItem('sfw_step36_dark')==='1')document.body.classList.add('sfw-workspace-dark');}catch(_e){}
  cloud();setInterval(cloud,5000);requestAnimationFrame(resize);
  setTimeout(resize,600);
})();

/* SFW Studio v34 — UI-only adapter. No document schema changes. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const isMobile = () => window.matchMedia('(max-width: 900px)').matches;
  const shell = $('.sfw-app-sidebar');
  const scrim = $('#sfw-sidebar-scrim');
  const safeRun = fn => { try { fn(); } catch (e) { console.warn('SFW workspace action:', e); } };
  function closeMenu(){ shell?.classList.remove('sfw-open'); scrim?.classList.remove('sfw-visible'); if(scrim) scrim.hidden=true; }
  function toggleMenu(){const opening = !shell?.classList.contains('sfw-open');shell?.classList.toggle('sfw-open',opening);scrim?.classList.toggle('sfw-visible',opening);if(scrim)scrim.hidden=!opening;}
  function go(section) {
    closeMenu();
    if (section === 'documents') return safeRun(()=>window.openDocumentsPage());
    if (section === 'editor' || section === 'items' || section === 'drafts') {
      if (isMobile() && typeof window.sfgSetMobileView === 'function') safeRun(()=>window.sfgSetMobileView('edit'));
      const target = section === 'items' ? $('#sfw-items-section') : section === 'drafts' ? $('#sfw-drafts-section') : $('.form-container');
      target?.scrollIntoView({behavior:'smooth',block:'start'});
      if(section === 'drafts') $('#draft-select')?.focus({preventScroll:true});
    }
  }
  async function create(kind){
    closeMenu();
    try {
      // The original New Document workflow handles drafts, numbering and confirmation.
      await window.newDocument();
      window.setDocType(kind);
      go('editor');
    } catch(e) { console.error('Could not start new document:',e); }
  }
  function resizePreview(){
    if (isMobile()) return; // existing mobile scaling is managed by original engine
    if (document.body.classList.contains('sheet-view')) return;
    const box=$('.main-wrapper > .preview-viewport');
    if (!box) return;
    const sheetWidth = 210/25.4*96;
    const sheetHeight = 297/25.4*96;
    const available=Math.max(350,box.getBoundingClientRect().width);
    const scale=Math.min(1,Math.max(.46,(available-3)/sheetWidth));
    box.style.setProperty('--sfw-preview-scale',String(scale));
    box.style.setProperty('--sfw-preview-height',`${Math.ceil(sheetHeight*scale)+3}px`);
  }
  function updateStatus(){
    const label=$('#sfw-workspace-indicator');
    if (!label) return;
    const hasCloud=Boolean(window.SFGCloud?.enabled?.());
    label.textContent=hasCloud?'● Cloud configured':'● Local storage';
    label.title=hasCloud?'Connection configured — not a confirmation that the latest document has synced.':'This device uses browser storage until cloud is configured.';
  }
  const api=Object.freeze({go,create,resizePreview,closeMenu});
  window.SFWStudio=api;
  $('#sfw-menu-toggle')?.addEventListener('click',toggleMenu);
  scrim?.addEventListener('click',closeMenu);
  window.addEventListener('resize',()=>window.requestAnimationFrame(resizePreview),{passive:true});
  window.addEventListener('orientationchange',()=>setTimeout(resizePreview,140),{passive:true});
  window.addEventListener('keydown',e=>{
    if(e.key === 'Escape') closeMenu();
    if((e.ctrlKey||e.metaKey) && e.key.toLowerCase() === 's'){
      e.preventDefault();
      safeRun(()=>window.saveCurrentDocument());
    }
  });
  // Keep indicator truthful: configured != connected or synced.
  updateStatus();setTimeout(resizePreview,50);setTimeout(resizePreview,800);
  setInterval(updateStatus,4000);
})();

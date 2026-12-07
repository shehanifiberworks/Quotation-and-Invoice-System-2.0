/* SFW Step 62.5: bridge the authoritative main quotation store to Worker Payments.
 * Same-origin iframe only; no passwords, Firebase credentials or payment ledgers
 * are transferred. Old receipt/worker data remains managed by the worker module.
 */
(()=>{'use strict';
 const root=document.getElementById('sfw-worker-panel');
 const frame=document.getElementById('sfw-worker-frame');
 const closeButton=document.getElementById('sfw-worker-close');
 let loaded=false;
 const read=key=>{try{const v=JSON.parse(localStorage.getItem(key)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}};
 function currentDocs(){
  const hidden=read('sfg_documents_hidden_v1');
  const pick=d=>({rdno:d.rdno,qno:d.qno,date:d.date,docType:d.docType,savedAt:d.savedAt,
   items:Array.isArray(d.items)?d.items.map(i=>({desc:i?.desc,size:i?.size,qty:i?.qty,l:i?.l,r:i?.r,doNo:i?.doNo,delDate:i?.delDate,deliveryConfirmed:i?.deliveryConfirmed})):[],
   mouldItems:Array.isArray(d.mouldItems)?d.mouldItems.map(i=>({desc:i?.desc,size:i?.size,qty:i?.qty,l:i?.l,r:i?.r,doNo:i?.doNo,delDate:i?.delDate})):[]});
  const valid=store=>Object.fromEntries(Object.entries(read(store)).filter(([key,d])=>{
   if(!d||typeof d!=='object')return false;
   if(!hidden[key])return true;
   const savedAt=Date.parse(String(d.savedAt||''));
   const deletedAt=Date.parse(String(hidden[key]||''));
   return Number.isFinite(savedAt)&&Number.isFinite(deletedAt)&&savedAt>deletedAt;
  }).map(([key,d])=>[key,pick(d)]));
  return {backupVersion:2,savedDrafts:valid('sfg_all_drafts'),autoDrafts:valid('sfg_auto_drafts_v1')};
 }
 function sendSnapshot(silent=true){
  if(!loaded || !frame.contentWindow)return;
  // Save a pending local autosave before taking a snapshot. This writes only
  // the existing edit-draft store; it never promotes a draft into a Saved Job.
  try{window.flushPendingAutoSave?.()}catch(e){console.warn('Autosave flush before worker sync:',e)}
  try{frame.contentWindow.postMessage({type:'SFW_MAIN_QUOTES_SNAPSHOT',silent:!!silent,snapshot:currentDocs()},location.origin)}
  catch(e){console.warn('Worker quotation snapshot:',e)}
 }
 function open(){
  if(!window.SFWAuth?.isLoggedIn?.())return;
  window.SFWWorkspace37?.close?.();
  root.hidden=false;document.body.classList.add('sfw-worker-visible');
  if(!loaded){frame.src='worker-payments.html?v=625';loaded=true;}
  else sendSnapshot(true);
  try{frame.contentWindow?.focus()}catch{}
 }
 function close(){root.hidden=true;document.body.classList.remove('sfw-worker-visible')}
 closeButton?.addEventListener('click',close);
 frame?.addEventListener('load',()=>{if(loaded)sendSnapshot(true)});
 window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==frame.contentWindow)return;
  if(event.data?.type==='SFW_WORKER_CLOSE')close();
  if(event.data?.type==='SFW_WORKER_REQUEST_QUOTES')sendSnapshot(!!event.data.silent);
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!root.hidden){e.preventDefault();close()}});
 function sync(){if(loaded)sendSnapshot(true)}
 window.addEventListener('focus',()=>{if(!root.hidden)sync()});
 window.SFWWorkerPanel61=Object.freeze({open,close,sync});
})();

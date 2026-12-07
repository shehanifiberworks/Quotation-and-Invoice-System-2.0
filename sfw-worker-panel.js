/* Step 61: integrated Worker Production and Payments, without modifying existing forms. */
(()=>{'use strict';
 const root=document.getElementById('sfw-worker-panel');
 const frame=document.getElementById('sfw-worker-frame');
 const closeButton=document.getElementById('sfw-worker-close');
 let loaded=false;
 function open(){
  if(!window.SFWAuth?.isLoggedIn?.())return;
  window.SFWWorkspace37?.close?.();
  root.hidden=false;document.body.classList.add('sfw-worker-visible');
  if(!loaded){frame.src='worker-payments.html?v=623';loaded=true;}
  else {try{frame.contentWindow?.postMessage({type:'SFW_SYNC_PAYMENTS'},location.origin);}catch(e){console.warn('Worker sync:',e)}}
  try{frame.contentWindow?.focus()}catch{}
 }
 function close(){root.hidden=true;document.body.classList.remove('sfw-worker-visible')}
 closeButton?.addEventListener('click',close);
 window.addEventListener('message',event=>{if(event.origin===location.origin && event.source===frame.contentWindow && event.data?.type==='SFW_WORKER_CLOSE')close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!root.hidden){e.preventDefault();close()}});
 function sync(){if(loaded){try{frame.contentWindow?.postMessage({type:'SFW_SYNC_PAYMENTS'},location.origin)}catch(e){console.warn('Worker sync:',e)}}}
 window.addEventListener('focus',()=>{if(!root.hidden)sync()});
 window.SFWWorkerPanel61=Object.freeze({open,close,sync});
})();

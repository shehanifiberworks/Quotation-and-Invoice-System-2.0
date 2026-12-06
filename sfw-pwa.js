/* PWA setup. Safe fallback: the website always works without installation. */
(() => {
 if ('serviceWorker' in navigator && (location.protocol==='https:' || location.hostname==='localhost' || location.hostname==='127.0.0.1')) {
   window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('Offline shell not available:',err)));
 }
 let installPrompt=null;
 window.addEventListener('beforeinstallprompt',event=>{
   event.preventDefault();installPrompt=event;
   const button=document.getElementById('sfw-install-app');if(button)button.hidden=false;
 });
 document.getElementById('sfw-install-app')?.addEventListener('click',async()=>{
   if(!installPrompt)return;
   installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;
   document.getElementById('sfw-install-app').hidden=true;
 });
})();

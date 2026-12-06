// SFW Studio v34 — static app shell cache only.
// No Google API, token, quotation payload, or dynamically generated PDF is cached here.
const CACHE = 'sfw-studio-shell-v34';
const FILES = [
 './index.html','./documents.html','./sfw-studio.css','./sfw-studio.js',
 './sfw-documents.css','./site.webmanifest','./cloud/cloud-client.js',
 './image/html2pdf.bundle.min.js','./image/qrcode-offline.js',
 './image/Logo01.png','./image/Logo02.png','./image/Delivery Sheet.jpg',
 './image/sign.png','./favicon.ico','./icon-192.png','./icon-512.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k=>k.startsWith('sfw-studio-shell-') && k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
 const request=event.request;
 if(request.method!=='GET' || request.mode==='no-cors')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return; // Never intercept Google Apps Script.
 const name=url.pathname.split('/').pop() || 'index.html';
 if(name==='index.html' || name==='documents.html'){
   event.respondWith(fetch(request).then(r=>r.ok?(caches.open(CACHE).then(c=>c.put(request,r.clone())).then(()=>r)):r).catch(()=>caches.match(request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
   return;
 }
 event.respondWith(caches.match(request,{ignoreSearch:true}).then(r=>r||fetch(request).then(net=>{
   if(net.ok && (['.css','.js','.png','.jpg','.jpeg','.ico','.webmanifest'].some(ext=>url.pathname.endsWith(ext)))){
     caches.open(CACHE).then(c=>c.put(request,net.clone())).catch(()=>{});
   }
   return net;
 })));
});

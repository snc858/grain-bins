/* Keeps a copy of the page so the board opens with no signal. Newest version first, saved copy if offline. */
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('grain').then(c=>c.addAll(['./','qrcode.js','icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open('grain').then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});

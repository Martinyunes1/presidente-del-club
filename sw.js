// Primero la red (para recibir mejoras); sin internet, la copia guardada
const C='pdc-2',F=['./','index.html','manifest.webmanifest','icono-180.png','icono-192.png','icono-512.png','rubik-latin-wght-normal.woff2','rubik-latin-ext-wght-normal.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});

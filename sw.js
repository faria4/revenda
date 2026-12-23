// Abre sem internet; com internet, busca sempre a versão nova.
const V='revenda-v2',A=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png','favicon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('revenda-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;const own=new URL(e.request.url).origin==location.origin;
 if(own)e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
 else if(/fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)));return n})))});

// Site : réseau d'abord (recettes à jour), copie locale sans connexion. Photos : copie locale d'abord.
const C='recettes-v2',P='photos-v1',HOTES=['images.unsplash.com','thumb.wikimedia.org'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','recettes.json','icone-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==P).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(HOTES.includes(u.hostname)){e.respondWith(caches.open(P).then(async c=>{const d=await c.match(e.request);if(d)return d;let r;try{r=await fetch(e.request.url,{mode:'cors'})}catch(x){return fetch(e.request)}if(r.ok)e.waitUntil(c.put(e.request,r.clone()));return r}));return}
 if(u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});

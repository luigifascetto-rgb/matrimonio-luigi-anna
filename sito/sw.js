const C='matrimonio-3',F=['./','dati.json','manifest.webmanifest','icona-180.png','icona-192.png','figtree.woff2','youngserif.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('matrimonio-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// prima la rete (al massimo 5 secondi), poi la copia salvata
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/api/'))return;
 const k=e.request.mode==='navigate'?'./':e.request,rete=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(k,c)))}return r});
 e.respondWith(Promise.race([rete,new Promise((_,no)=>setTimeout(no,5000))]).catch(()=>caches.match(k).then(r=>r||rete)))});

const C='spidy-v5';const A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','logos/skoda.svg','logos/vw.svg','logos/audi.svg','logos/bmw.svg','logos/mercedes.svg','logos/opel.svg','logos/renault.svg','logos/citroen.svg','logos/volvo.svg','logos/fiat.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});

const name='wc-v00441-r1-'+self.registration.scope
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','./index.html','./game.js','./economy.js','./core.js','./manifest.webmanifest','./icon.svg','./earth.webp','./jp.webp','./atlas.webp'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(name).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))}

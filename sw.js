const name='wc-v001-'+self.registration.scope
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','./index.html','./game.js','./core.js','./manifest.webmanifest','./icon.svg'])))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(name).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))}

// Service worker simples: só deixa o sistema instalável. Os dados sempre vêm da internet.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});

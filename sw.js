// Service worker simples: deixa o sistema instalável e sempre busca a versão mais nova da página.
// Os dados sempre vêm da internet (Firebase).
const VERSAO='2026-12-15';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>fetch(e.request)));
});

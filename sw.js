// Jednoduchý service worker: umožní inštaláciu na plochu, nič necachuje (vždy najnovšia verzia aplikácie).
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});

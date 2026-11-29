// Service worker mínimo: permite instalar o app na tela inicial.
// Não guarda nada em cache, então o site sempre mostra a versão mais nova.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});

// The old Tabularium web app is retired. This worker clears its caches,
// unregisters itself and sends any open page to the launchpad.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(new URL('../', self.registration.scope).href);
  })());
});

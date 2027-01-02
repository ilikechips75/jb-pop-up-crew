/* V3.3: app-scoped worker. No private data, remote push or background polling. */
self.addEventListener('install', event => {event.waitUntil(self.skipWaiting());});
self.addEventListener('activate', event => {event.waitUntil(self.clients.claim());});
// Deliberately network-only: avoids stale prototype assets and future private-data caches.
self.addEventListener('notificationclick', event => {
  event.notification.close();
  if(event.notification.data?.kind !== 'device-test') return;
  event.waitUntil((async () => {
    const scope = self.registration.scope;
    const windows = await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const existing = windows.find(client=>client.url.startsWith(scope) && new URL(client.url).origin===new URL(scope).origin);
    if(existing){try{await existing.focus();existing.postMessage({kind:'jb-device-test-click'});return;}catch{}}
    const url = new URL('./',scope);url.searchParams.set('device-test','1');
    await self.clients.openWindow(url.href);
  })());
});

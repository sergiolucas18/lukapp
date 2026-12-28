// LukApp: recibe los avisos y abre la app en su pantalla. No guarda nada.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
var d = {}; try { d = e.data.json(); } catch (x) { }
e.waitUntil(self.registration.showNotification(d.t || 'LukApp', { body: d.c || '', icon: 'icon-192.png?v=2', badge: 'icon-192.png?v=2', lang: 'es', data: { ir: /^[a-z]{2,12}$/.test(d.ir) ? d.ir : 'hoy' } }));
});
self.addEventListener('notificationclick', function (e) {
e.notification.close(); var ir = (e.notification.data || {}).ir || 'hoy';
e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (L) {
var c = L.filter(function (x) { return x.url.indexOf(self.registration.scope) === 0; })[0];
if (!c) return self.clients.openWindow('./?ir=' + ir);
c.postMessage({ lk: 1, ir: ir }); return c.focus();
}));
});

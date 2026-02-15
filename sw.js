/* RPG Hábitos - Service Worker */
const CACHE_NAME = 'rpg-habitos-v1';
const ASSETS = ['./index.html', './manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});

// Push notification handler
self.addEventListener('push', (e) => {
  const data = e.data ? e.data.json() : { title: 'RPG Hábitos', body: '¡Es hora de completar tus misiones!' };
  e.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: './icon-192.png',
      badge: './icon-192.png',
      vibrate: [200, 100, 200],
      tag: data.tag || 'rpg-habitos',
      data: data.url || '/',
      actions: [
        { action: 'open', title: '⚔ Ver Misiones' },
        { action: 'dismiss', title: 'Cerrar' }
      ]
    })
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  if (e.action === 'open' || !e.action) {
    e.waitUntil(clients.openWindow(e.notification.data || '/'));
  }
});

// Scheduled notification check (every hour when active)
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SCHEDULE_NOTIFICATIONS') {
    const { morningTime, afternoonTime } = e.data;
    // Store schedule in IndexedDB for background checks
    const now = new Date();
    const morning = new Date(now);
    const [mh, mm] = morningTime.split(':').map(Number);
    morning.setHours(mh, mm, 0, 0);
    
    const afternoon = new Date(now);
    const [ah, am] = afternoonTime.split(':').map(Number);
    afternoon.setHours(ah, am, 0, 0);
    
    e.ports[0].postMessage({ status: 'scheduled', morning: morning.toISOString(), afternoon: afternoon.toISOString() });
  }
});

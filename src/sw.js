// The build fills in both of these, see vite.config.js.
const VERSION = '__VERSION__';
const SHELL = ['__FILES__'];
const CLOUD = ['thumb.wikimedia.org', 'upload.wikimedia.org', 'cdn.jsdelivr.net', 'images.pexels.com'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('gebeta-') && k !== VERSION && k !== 'gebeta-photos').map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (CLOUD.includes(u.hostname)) {
    e.respondWith(caches.open('gebeta-photos').then(async c => {
      const hit = await c.match(e.request.url); if (hit) return hit;
      const r = await fetch(e.request); if (r.ok) c.put(e.request.url, r.clone()); return r;
    }));
  } else if (u.origin === location.origin) {
    // While testing on a computer, always show the newest files; the saved copy is only for when there is no server.
    if (location.hostname === 'localhost') return e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(async () => { const c = await caches.open(VERSION); return await c.match(e.request, { ignoreSearch: true }) || await c.match('index.html'); }));
    e.respondWith(caches.open(VERSION).then(async c => (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && await c.match('index.html')) || fetch(e.request)));
  }
});

// A reminder arrives as an empty nudge. What it says is looked up on this phone. Reminders for the same minute all show.
self.addEventListener('push', e => e.waitUntil((async () => {
  let due = [];
  try {
    const r = await (await caches.open('rem-store')).match('/__reminders'), t = Date.now(), past = (await r.json()).filter(i => i.t <= t + 60000 && i.t > t - 5400000 && i.title);
    due = past.filter(i => i.t === past.at(-1).t);
  } catch { /* use the general text */ }
  if (!due.length) due = [{ title: 'Gebeta ገበታ', body: 'ገበታዎን ይመልከቱ · See your plan for today', k: 'gebeta', go: 'today' }];
  // A note on this phone only, to find out where a missing reminder stopped.
  const note = async shown => { try { await (await caches.open('rem-store')).put('/__last', new Response(JSON.stringify({ at: Date.now(), shown }))); } catch { /* private mode */ } };
  await note(false);
  await Promise.all(due.map(x => self.registration.showNotification(x.title, { body: x.body, tag: x.k, icon: 'icons/icon-192.png', data: { go: x.go } })));
  await note(true);
})()));
self.addEventListener('notificationclick', e => { e.notification.close(); const go = e.notification.data?.go || 'today'; e.waitUntil((async () => {
  const w = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true }))[0];
  if (w) { w.postMessage({ go }); return w.focus(); }
  return self.clients.openWindow('./?go=' + go);
})()); });

const V = 'tma-1dde8fe1cc', LIST = ["./","./config.js","./manifest.webmanifest","./icons/icon-192.png","./assets/AdminApp-C8q7VdHB.js","./assets/Guide-v3TTBaFp.js","./assets/be-vietnam-pro-latin-400-normal-PpnXBOrz.woff2","./assets/be-vietnam-pro-latin-600-normal-BZDkUTrt.woff2","./assets/be-vietnam-pro-latin-800-normal-BpHZASpI.woff2","./assets/be-vietnam-pro-vietnamese-400-normal-CRcqvyg1.woff2","./assets/be-vietnam-pro-vietnamese-600-normal-nyU-ZL2p.woff2","./assets/be-vietnam-pro-vietnamese-800-normal-D4LFh2W4.woff2","./assets/browser-BhNng65n.js","./assets/browser-ml4SOLBF.js","./assets/index-Csp2HY9j.css","./assets/index-Cw5JErcb.js"]
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(LIST)).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('tma-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())))
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(w => w[0] ? w[0].focus() : self.clients.openWindow('./#/diem-danh'))) })
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url)
  if (r.method !== 'GET' || u.origin !== location.origin) return // dữ liệu và ảnh từ Supabase không bao giờ đi qua bộ nhớ đệm này
  const net = () => fetch(r).then(x => { if (x.ok) { const c = x.clone(); e.waitUntil(caches.open(V).then(k => k.put(r, c))) } return x })
  if (r.mode === 'navigate') return e.respondWith(fetch(r).catch(() => caches.match('./')))
  if (u.pathname.endsWith('/config.js')) return e.respondWith(net().catch(() => caches.match(r)))
  e.respondWith(caches.match(r).then(x => x || net()))
})

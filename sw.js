/* 2027 성경통독 · 오프라인 저장 (빌드 202612240811) */
const CACHE = 'sinan-bible-2027-202612240811';
const SHELL = ['./', './icon-192.png', './icon-512.png', './icon-180.png'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); });
self.addEventListener('activate', (e) => {
  // 예전 앱(단.단.단)의 저장본까지 모두 지우고 새 앱으로 바꿉니다.
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // 서버(Apps Script)·글꼴·영상은 건드리지 않음
  if (url.pathname.startsWith('/preview/')) return; // 확인용 화면은 앱 저장본에 섞이지 않게
  if (e.request.mode === 'navigate') {
    // 화면은 항상 새로 받아 오고, 인터넷이 끊겼을 때만 저장본을 보여 줍니다.
    e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((x) => x.put('./', c)); } return r; }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});

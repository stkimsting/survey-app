// 측량 계산 야장 서비스 워커: 앱 파일을 기기에 저장해 인터넷 없이 실행
// 앱을 수정해 다시 올릴 때는 아래 버전 숫자를 바꿔야 폰에 새 버전이 반영됩니다.
const CACHE = 'survey-fieldbook-v1.0.0';
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./vendor/xlsx.full.min.js", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// 저장본을 먼저 보여 주고, 인터넷이 되면 뒤에서 최신 파일로 갱신
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit || c.match('./index.html'));
    return hit || net;
  }));
});

// Keeps Wunderkammer's own page and code so it opens without the internet,
// and plays films and opens files from Google Drive as they download: a
// request to ./drive-media/<file id> is sent on to Drive with this browser's
// sign-in, Range headers and all, so a long film starts at once and seeks.
// Only this site's files are cached; the notes themselves are kept by the
// page in IndexedDB.
const CACHE = 'wunderkammer-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

let token = null;
let tokenUntil = 0;
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'token') { token = e.data.token; tokenUntil = e.data.until || Date.now() + 50 * 60 * 1000; }
});

async function askForToken() {
  if (token && Date.now() < tokenUntil - 60000) return token;
  const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  for (const client of all) {
    const answer = await new Promise((resolve) => {
      const ch = new MessageChannel();
      const timer = setTimeout(() => resolve(null), 8000);
      ch.port1.onmessage = (m) => { clearTimeout(timer); resolve(m.data); };
      client.postMessage({ type: 'need-token' }, [ch.port2]);
    });
    if (answer && answer.token) { token = answer.token; tokenUntil = answer.until || Date.now() + 50 * 60 * 1000; return token; }
  }
  return token;
}

async function driveMedia(req, id) {
  const headers = new Headers();
  const range = req.headers.get('range');
  if (range) headers.set('Range', range);
  for (let attempt = 0; attempt < 2; attempt++) {
    const t = await askForToken();
    if (!t) return new Response('Sign in to Google Drive first.', { status: 401 });
    headers.set('Authorization', 'Bearer ' + t);
    const res = await fetch('https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(id) + '?alt=media', { headers });
    if (res.status === 401 && attempt === 0) { token = null; continue; }
    return res;
  }
  return new Response('Google Drive refused the request.', { status: 401 });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  const media = url.origin === location.origin && /\/drive-media\/([^/?#]+)/.exec(url.pathname);
  if (media) { e.respondWith(driveMedia(req, decodeURIComponent(media[1]))); return; }
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(req).then((res) => {
    if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./') : Response.error()))));
});

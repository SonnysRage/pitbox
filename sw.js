/* PitBox offline cache: app shell cache-first, refreshed in the background */
const V = "pitbox-v2.0.1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "fonts/fonts.css",
  "fonts/chakra-petch-latin-400-normal.woff2", "fonts/chakra-petch-latin-500-normal.woff2",
  "fonts/chakra-petch-latin-600-normal.woff2", "fonts/chakra-petch-latin-700-normal.woff2",
  "fonts/jetbrains-mono-latin-400-normal.woff2", "fonts/orbitron-latin-600-normal.woff2",
  "fonts/orbitron-latin-700-normal.woff2", "fonts/orbitron-latin-800-normal.woff2",
  "vendor/three.min.js", "vendor/qrcodegen.js", "vendor/jsQR.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/favicon-64.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request; const u = new URL(r.url); if (r.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith(".apk")) return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => { if (res && res.ok) c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});

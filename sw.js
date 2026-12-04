/* Saves the whole site, recordings included, so it works offline in Malawi.
   Bump VERSION whenever you change files so phones pick up the update. */
const VERSION = "chichewa-v1";
const FILES = [
  "./",
  "audio/dialogue_1.mp3",
  "audio/dialogue_2.mp3",
  "audio/dialogue_3.mp3",
  "audio/introduction.mp3",
  "audio/lesson_1.mp3",
  "audio/lesson_10.mp3",
  "audio/lesson_11.mp3",
  "audio/lesson_12.mp3",
  "audio/lesson_13.mp3",
  "audio/lesson_2.mp3",
  "audio/lesson_3.mp3",
  "audio/lesson_4.mp3",
  "audio/lesson_5.mp3",
  "audio/lesson_6.mp3",
  "audio/lesson_7.mp3",
  "audio/lesson_8.mp3",
  "audio/lesson_9.mp3",
  "css/style.css",
  "docs/peace-corps-malawi-chichewa-intro.pdf",
  "fonts/atkinson-hyperlegible-latin-400-italic.woff2",
  "fonts/atkinson-hyperlegible-latin-400-normal.woff2",
  "fonts/atkinson-hyperlegible-latin-700-normal.woff2",
  "fonts/bricolage-grotesque-latin-600-normal.woff2",
  "fonts/bricolage-grotesque-latin-800-normal.woff2",
  "icon-192.png",
  "icon-512.png",
  "icon.svg",
  "index.html",
  "js/app.js",
  "js/data.js",
  "manifest.webmanifest"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // Audio seeking sends Range requests; answer them from the cached full file.
  const range = e.request.headers.get("range");
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(async hit => {
    if (!hit) return fetch(e.request);
    if (!range) return hit;
    const buf = await hit.arrayBuffer();
    const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
    const start = Number(m[1] || 0), end = m[2] ? Number(m[2]) : buf.byteLength - 1;
    return new Response(buf.slice(start, end + 1), {
      status: 206,
      headers: { "Content-Type": hit.headers.get("Content-Type") || "audio/mpeg", "Content-Range": `bytes ${start}-${end}/${buf.byteLength}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" }
    });
  }));
});

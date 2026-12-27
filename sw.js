// Offline cache. build.mjs fills in the version and file list.
const VERSION = "df5a98637325";
const FILES = [
 "./",
 "app.js",
 "apple-touch-icon.png",
 "content.js",
 "icon-192.png",
 "icon-512.png",
 "img/archie.webp",
 "img/cover.webp",
 "img/hoot.webp",
 "img/hush.webp",
 "img/indy.webp",
 "img/nip.webp",
 "img/penny.webp",
 "img/rumble.webp",
 "img/seamus.webp",
 "img/shadow.webp",
 "manifest.webmanifest",
 "more.js",
 "rules.js",
 "style.css"
];
const CACHE = "whisker-" + VERSION;
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
// Other apps share this web address, so only ever touch caches that start "whisker-".
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith("whisker-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== "GET") return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((hit) => hit || fetch(e.request)));
});

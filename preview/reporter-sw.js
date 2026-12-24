/* NEWS9 Reporter Portal Service Worker (Shell-Only, No API Caching) */
const CACHE_NAME = "news9-reporter-shell-v1";
const SHELL_ASSETS = [
  "./reporter-login.html",
  "./reporter-dashboard.html",
  "./news9-admin.css",
  "./js/reporter-login.js",
  "./js/reporter-dashboard.js",
  "./js/supabase-client.js"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(SHELL_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (k) { return k !== CACHE_NAME; })
          .map(function (k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  const url = event.request.url;
  if (
    event.request.method !== "GET" ||
    url.indexOf("supabase.co") !== -1 ||
    url.indexOf("/rest/v1/") !== -1 ||
    url.indexOf("/auth/v1/") !== -1 ||
    url.indexOf("/storage/v1/") !== -1 ||
    url.indexOf("/functions/v1/") !== -1
  ) {
    return;
  }
  event.respondWith(
    fetch(event.request).catch(function () {
      return caches.match(event.request);
    })
  );
});

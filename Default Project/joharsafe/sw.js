/* JoharSafe demo service worker — offline caching of the static shell.
   Registered only on http/https. Caches static assets; never stores audio. */
"use strict";

var CACHE = "joharsafe-0.9-demo";

var ASSETS = [
  "./",
  "index.html",
  "css/styles.css",
  "js/qrcode.js",
  "js/i18n-hi.js",
  "js/i18n-en.js",
  "js/i18n-sat-1.js",
  "js/i18n-sat-2.js",
  "js/i18n.js",
  "js/content.js",
  "js/content-fire.js",
  "js/content-gas.js",
  "js/content-machinery.js",
  "js/content-emergency.js",
  "js/store.js",
  "js/speech.js",
  "js/ui.js",
  "js/screen-onboard.js",
  "js/screen-learn.js",
  "js/screen-scenario.js",
  "js/screen-admin.js",
  "js/app-voice.js",
  "js/app.js"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () {
      return self.skipWaiting();
    }).catch(function () { /* partial cache ok */ })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.filter(function (n) { return n !== CACHE; }).map(function (n) { return caches.delete(n); }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      return cached || fetch(event.request).then(function (resp) {
        try {
          if (resp && resp.ok && new URL(event.request.url).origin === self.location.origin) {
            var copy = resp.clone();
            caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
          }
        } catch (e) { /* ignore */ }
        return resp;
      }).catch(function () {
        return cached || caches.match("index.html");
      });
    })
  );
});

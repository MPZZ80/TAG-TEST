/*
 * Service worker of the test prototype (Marco, 2026-12-14): every file is asked again of the server (a copy kept by the
 * browser is used only if unchanged), so that "Update" in <update-banner> loads the new code, not the old one kept.
 * Nothing is stored for offline use.
 */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  const r = e.request;
  if (r.method !== "GET" || r.mode === "navigate" || new URL(r.url).origin !== location.origin) return; // pages: the browser checks them itself
  e.respondWith(fetch(r, { cache: "no-cache" }));
});

/*
 * Script: test. The test prototype (Marco, 2026-12-14): loaded first by every page of this folder, before the data and
 * common.js. It turns the test on (window.PROTO_TEST, read by common.js as Proto.test) and keeps what the tester enters
 * apart from the main prototype: every key of localStorage and sessionStorage is written under "test:".
 */
(function () {
  window.PROTO_TEST = true;
  // Chrome's offer to install the test as an app, kept for <install-app> on the splash (Marco, 2026-12-14).
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    window.installPrompt = e;
    window.dispatchEvent(new Event("install-ready"));
  });
  ["getItem", "setItem", "removeItem"].forEach(function (m) {
    const own = Storage.prototype[m];
    Storage.prototype[m] = function (key) {
      const args = Array.prototype.slice.call(arguments);
      args[0] = "test:" + key;
      return own.apply(this, args);
    };
  });
  // A new version: the banner with "Update" on every page, and the service worker that loads the new files (Marco,
  // 2026-12-14). Not from a file on the computer, where neither works.
  if (location.protocol !== "file:") {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(function () {});
  }
  const here = document.currentScript.src;
  document.addEventListener("DOMContentLoaded", function () {
    const s = document.head.appendChild(document.createElement("script"));
    s.src = new URL("../../components/update-banner.js", here).href;
    document.body.appendChild(document.createElement("update-banner"));
    // Profile: "Search for updates" at the bottom (Marco, 2026-12-14).
    if (/\/profile\.html$/.test(location.pathname) && !/[?&]show=/.test(location.search)) s.addEventListener("load", function () {
      const main = document.querySelector("main");
      if (main) main.appendChild(document.createElement("update-check"));
    });
  });
})();

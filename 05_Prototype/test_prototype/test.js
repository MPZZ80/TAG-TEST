/*
 * Script: test. The test prototype (Marco, 2026-12-14): loaded first by every page of this folder, before the data and
 * common.js. It turns the test on (window.PROTO_TEST, read by common.js as Proto.test) and keeps what the tester enters
 * apart from the main prototype: every key of localStorage and sessionStorage is written under "test:".
 */
(function () {
  window.PROTO_TEST = true;
  ["getItem", "setItem", "removeItem"].forEach(function (m) {
    const own = Storage.prototype[m];
    Storage.prototype[m] = function (key) {
      const args = Array.prototype.slice.call(arguments);
      args[0] = "test:" + key;
      return own.apply(this, args);
    };
  });
})();

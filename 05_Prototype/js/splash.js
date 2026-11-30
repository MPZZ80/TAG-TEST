/*
 * Script: splash (page PG-19, Splash). Shows SPEC-01: the logo while the product opens, then the welcome.
 * No app bar. Uses the component <splash-screen>.
 */
(function () {
  Proto.configBar();
  document.querySelector("main").appendChild(document.createElement("splash-screen"));
})();

/*
 * Script: splash (page PG-19, Splash). Shows SPEC-01: the logo, the name and the payoff, then "Create an account" and "Log in".
 * No app bar. Uses the component <splash-screen>.
 */
(function () {
  Proto.configBar();
  document.querySelector("main").appendChild(document.createElement("splash-screen"));
})();

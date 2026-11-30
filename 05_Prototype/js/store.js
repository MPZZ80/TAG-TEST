/*
 * Script: store, the fake app store page where the prototype begins its first-opening flow (SPEC-01, Account and
 * first opening). Not a page of the product: no app bar. Uses the component <store-listing>.
 */
(function () {
  Proto.configBar();
  document.querySelector("main").appendChild(document.createElement("store-listing"));
})();

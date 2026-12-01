/*
 * Script: welcome (page PG-20, Log in or register). Shows SPEC-01: log in, or register, as chosen on the splash, then a way to pay or skip it,
 * then the set-up. No app bar: the product is not entered yet. Uses the component <account-entry> (with <payment-method>).
 */
(function () {
  Proto.configBar();
  document.querySelector("main").appendChild(document.createElement("account-entry"));
})();

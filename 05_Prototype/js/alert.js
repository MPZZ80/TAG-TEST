/*
 * Script: alert (page PG-13, Alerts: one notification, alert.html?id=). Shows SPEC-03, from "See more" on a card of Alerts.
 * Uses the component <alert-detail>.
 */
(function () {
  Proto.shell();
  document.querySelector("main").appendChild(document.createElement("alert-detail"));
})();

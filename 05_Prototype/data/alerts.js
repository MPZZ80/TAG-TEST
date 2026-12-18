/*
 * Dataset: alerts
 * What it holds: the alert settings of the usual trip (SPEC-03): kinds of event and moments of a travel day,
 *   the alerts sent in each scenario, and the works and strikes announced for coming travel days.
 * Used by: alerts.html (the news, each card read or not), welcome.html?edit=notify (the settings, from Profile), the badge on Alerts of <tab-bar>
 * Fields: kinds[{id, label, on}], moments[{id, label, from, to}], announced[{id, date, title, text, body[], sent, affects}]
 *   body: the whole text, a paragraph each, on the page of the notification (alert.html)
 *   affects: "all" (every saved trip) or the id of a line of the routes of ways.js (the trips whose way runs on it)
 * Source: mock
 * Updated: 2026-12-18
 */
window.DATA = window.DATA || {};
DATA.alerts = {
  kinds: [
    { id: "delay", label: "Delay", on: true },
    { id: "cancellation", label: "Cancellation", on: true },
    { id: "strike", label: "Strike", on: true },
    { id: "works", label: "Works", on: true },
    { id: "platform", label: "Platform change", on: false }
  ],
  moments: [
    { id: "wake", label: "When I wake up", from: "06:30", to: "06:45" },
    { id: "way", label: "On the way to the station", from: "07:25", to: "07:45" }
  ],
  // The disruptions of the scenario (a leg late or cancelled) are added before these by Proto.alertItems.
  // The news on Alerts: the date, a title in bold, the details when the card is opened, when it was sent (Marco, 2026-12-18).
  // Told as soon as announced: how early and how often is OQ-08.
  announced: [
    { id: "strike-25-nov", date: "Wednesday 25 Nov", title: "National rail strike", text: "From 09:00 to 17:00. Guaranteed trains run until 08:59 and from 18:00 to 21:00: your 7:45 runs. Trains not guaranteed may be cancelled.", sent: "13 Nov, 18:02", affects: "all",
      body: ["A national rail strike has been called for Wednesday 25 November, from 09:00 to 17:00.",
             "Trains due to leave before 09:00 will run to their destination, and so will the guaranteed trains between 06:00 and 08:59 and between 18:00 and 21:00. Other trains may be cancelled or run only part of the way.",
             "Your 7:45 from Verona Porta Nuova leaves before the strike starts and reaches Milano Centrale at 08:58: it runs. A trip back during the strike hours may not: check the trips affected below the day before.",
             "If a train you hold a ticket for is cancelled because of the strike, you can ask for a refund or travel on another train of the same day."] },
    { id: "works-brescia-verona", date: "From Monday 30 Nov", title: "Works between Brescia and Verona", text: "Trains up to 10 minutes slower in both directions, until the works end. Your 7:45 keeps its departure time.", sent: "16 Nov, 09:15", affects: "rail_vr_mi",
      body: ["From Monday 30 November, maintenance works on the line between Brescia and Verona slow down the trains in both directions.",
             "High-speed and regional trains may take up to 10 minutes longer between the two stations. Departure times from Verona Porta Nuova do not change.",
             "Your 7:45 keeps its departure and may reach Milano Centrale up to 10 minutes later than usual: allow for it at the change to the M2.",
             "The works are planned to last until mid-December; the end date will be confirmed by the operator."] }
  ]
};

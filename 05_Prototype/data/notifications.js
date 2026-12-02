/*
 * Dataset: notifications
 * What it holds: the messages that reach the commuter when the product is closed,
 *   shown on a fake lock screen of a phone (lockscreen.html), reached from the configurator (instructions, section 9).
 * Used by: lockscreen.html, today.html, tickets.html, claims.html, connection.html, sessions.html
 * Fields: screen{scenario or "any": [{channel, text, page, run}]}; page (and run): where opening the message leads, by default
 *   the page of its screen (SPEC-01, Information architecture). Shown on the lock screen (lockscreen.html) and, for today, on the leg it is about.
 * Source: mock
 * Updated: 2026-11-29
 */
window.DATA = window.DATA || {};
DATA.notifications = {
  today: {
    late:      [{ channel: "Notification", text: "9707 is 18 min late: expected 08:03, platform 5 (operator, confirmed 07:38).", page: "run.html", run: "HS9707" }],
    cancelled: [{ channel: "Notification", text: "9707 is cancelled today (operator, 07:31). Open to see the alternatives.", page: "run.html", run: "HS9707" }]
  },
  alerts: {
    late:      [{ channel: "Notification", text: "Your 7:45 is 18 minutes late. It now leaves at 8:03 from platform 5." }],
    cancelled: [{ channel: "Notification", text: "Your 7:45 is cancelled. The next high-speed train is at 8:15." }],
    on_time:   [{ channel: "Notification", text: "Strike on Wednesday 25 Nov, 09:00 – 17:00: your 7:45 is guaranteed." }]
  },
  ways_out: {
    // whether every break is sent is OQ-11: provisional, a cancellation is sent
    cancelled: [{ channel: "Notification", text: "Your trip is broken: 9707 cancelled. 5 ways still reach the Milan apartment.", page: "run.html", run: "HS9707" }]
  },
  connection: {
    late: [{ channel: "Notification", text: "Connection at Milano Centrale lost: next M2 at 09:28, at the Milan apartment at 09:39." }],
    on_time: [{ channel: "Notification", text: "Connection at Milano Centrale holds: 4 minutes to spare." }]
  },
  stop: {
    // the stop of the leg in progress of today's trip (SPEC-14), shown on Today; how far before is OQ-29
    any: [{ channel: "Notification", text: "Milano Centrale in 5 minutes. Get ready to get off.", page: "today.html" }]
  },
  drive: {
    // asked before the route changes; with no answer the route is kept (SPEC-15); no spoken messages: everything outside the app is a notification (Marco, 2026-12-02); how a driver takes it in is OQ-03
    any: [{ channel: "Notification", text: "Queue ahead after Brescia. Exit at Brescia Est to save 9 minutes? Open to answer.", page: "today.html" }]
  },
  tickets: {
    // whether the product says so first is OQ-26: provisional, it does, once the days travelled change against the fare held
    any: [{ channel: "Notification", text: "You travelled 6 days in the last 4 weeks: a carnet would cost € 60.00 less than single tickets. Open to compare." }]
  },
  claims: {
    // after a delayed trip whose delay meets the operator's conditions (SPEC-12 rule 1)
    any: [{ channel: "Notification", text: "Thursday's 17:35 was 34 minutes late: you may ask for 25% of the price back. Open to see the conditions." }]
  },
  sessions: {
    any: [{ channel: "Notification", text: "Your parking at Verona Porta Nuova is still running. End it?" }]
  }
};

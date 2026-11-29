/*
 * Dataset: stations
 * What it holds: the state of the stations on the trip at the hour the commuter will be there (SPEC-13): parking and
 *   bike places, staff, light on the walk, lifts; each as a fact with its source and age. A fact can change with the
 *   scenario (by_scenario); fails: true marks a facility that fails, shown as a line on the leg of Today that reaches
 *   the station, when it matters to that leg and to the commuter's needs.
 * Used by: station.html (<station-state>, <station-lines>), way.html (<station-lines>), today.html (<station-alert>)
 * Fields: stations[{id, name, hour, parking[], bikes[], staff[], light[], lifts[]}],
 *   each fact {label, value, source, time, status, fails, by_scenario{scenario: {value, source, time, status, fails}}}
 * Source: mock
 * Updated: 2026-11-29
 */
window.DATA = window.DATA || {};
DATA.stations = [
  { id: "VRPN", name: "Verona Porta Nuova", hour: "07:30",
    // the car park fills up when the commuter leaves later (scenarios late and cancelled, now 07:40): the facility that fails
    parking: [{ label: "Station car park", value: "42 places free, € 8 a day", source: "Car park operator", time: "07:10", status: "confirmed",
      by_scenario: { late: { value: "Full", time: "07:38", fails: true }, cancelled: { value: "Full", time: "07:38", fails: true } } },
              { label: "Car park on Via Città di Nimes", value: "About 60 places free, € 6 a day, 6 min on foot", source: "Car park operator", time: "07:10", status: "confirmed",
      by_scenario: { late: { value: "About 20 places free, € 6 a day, 6 min on foot", time: "07:38" }, cancelled: { value: "About 20 places free, € 6 a day, 6 min on foot", time: "07:38" } } }],
    bikes:   [{ label: "Covered bike park", value: "About 15 places free", source: "Other travellers, 2 reports", time: "06:55", status: "reported" }],
    staff:   [{ label: "Ticket office and staff", value: "Open 06:00 – 21:00", source: "Schedule", time: "—", status: "planned" }],
    light:   [{ label: "Walk to the car park", value: "Lit", source: "Operator, live", time: "06:30", status: "confirmed" }],
    // where the state of facilities comes from is OQ-28
    lifts:   [{ label: "Lift to platform 4", value: "Working", source: "Operator, live", time: "06:30", status: "confirmed" }] },
  { id: "MICE", name: "Milano Centrale", hour: "09:00",
    parking: [],
    bikes:   [{ label: "Shared bikes at the east exit", value: "11 bikes", source: "Bike sharing operator", time: "07:15", status: "confirmed" }],
    staff:   [{ label: "Staff at the help point", value: "Open 06:00 – 23:00", source: "Schedule", time: "—", status: "planned" }],
    light:   [{ label: "Walk to the underground", value: "Indoor, lit", source: "Schedule", time: "—", status: "planned" }],
    lifts:   [{ label: "Lift from platform 21", value: "Out of service since yesterday", source: "Operator, live", time: "07:02", status: "confirmed", fails: true },
              { label: "Lift to the M3", value: "Working", source: "Other travellers, 1 report", time: "06:40", status: "reported" }] }
];

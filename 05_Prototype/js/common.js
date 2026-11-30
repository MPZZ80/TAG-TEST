/*
 * Script: common, loaded by every screen after the data files.
 * Shows: the shared parts of SPEC-01 (Architecture): the configurator (<scenario-switch>) the app bar (<app-bar>) and the tab bar (<tab-bar>),
 *   and the helpers the web components in ../components/ use (Proto). Loaded before the components.
 */
(function () {
  const T = DATA.ui_text;
  const params = new URLSearchParams(location.search);
  // What the prototype shows: from the address if the configurator set it, otherwise from config.js.
  const scenarioKey = DATA.scenarios.list[params.get("scenario")] ? params.get("scenario") : DATA.config.scenario;
  const at = params.get("at") || DATA.config.at;
  const travelDay = (params.get("day") || DATA.config.day) !== "off";
  const signal = (params.get("signal") || DATA.config.signal) !== "off";
  // The look: the Transit style alone, or one of the two variants after the NYCTA manual layered on it (Marco, 2026-11-30).
  const THEMES = { transit: null, accents: "nycta-accents.css", nycta: "nycta.css" };
  const theme = (params.get("theme") || DATA.config.theme) in THEMES ? (params.get("theme") || DATA.config.theme) : "transit";
  if (THEMES[theme]) {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "../css/" + THEMES[theme];
    document.head.appendChild(css);
  }
  // "app": the pages alone, with no configurator and no frame, for testing on a real phone.
  const view = ["desktop", "app"].indexOf(params.get("view") || DATA.config.view) !== -1 ? (params.get("view") || DATA.config.view) : "mobile";
  if (!travelDay) Object.assign(DATA.clock, DATA.clock.off_day);
  // On a day with no travel the next trip has no live facts yet: its runs show as planned, from the on-time data.
  const dataKey = travelDay ? scenarioKey : "on_time";
  // The scenario, with the hour of the mock clock where the configurator puts the commuter.
  const base = DATA.scenarios.list[scenarioKey];
  const scenario = Object.assign({}, base, { now: (travelDay && base.times && base.times[at]) || base.now });
  const built = DATA.screens.map(function (s) { return s.file; });

  // Fill {name} placeholders of an interface text.
  function fill(text, values) {
    return String(text).replace(/\{(\w+)\}/g, function (m, k) { return values && k in values ? values[k] : m; });
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // The address of another screen, keeping what the configurator set and the chosen alternative.
  function href(file, extra) {
    const q = new URLSearchParams(extra || {});
    q.set("scenario", scenarioKey);
    ["at", "day", "signal", "view", "theme"].forEach(function (k) { if (params.get(k)) q.set(k, params.get(k)); });
    if (params.get("choice") && !q.has("choice") && !(extra && extra.nochoice)) q.set("choice", params.get("choice"));
    q.delete("nochoice");
    return file + "?" + q.toString();
  }

  // A link to another screen; a screen not built yet is plain text.
  function link(file, label, extra) {
    if (built.indexOf(file) === -1) return el("span", "not-built", label);
    const a = el("a", "", label);
    a.href = href(file, extra);
    return a;
  }

  function stateClass(state) { return "state state-" + String(state).replace(/\s+/g, "-"); }

  // The configurator, in a bar of its own at the top, then the app bar with the mock day (and the phone's status bar),
  // and the tab bar with the sections at the bottom (SPEC-01, Information architecture), in <app-bar> and <tab-bar>.
  function shell() {
    configBar();
    const page = document.querySelector(".device") || document.body;
    page.insertBefore(document.createElement("app-bar"), page.querySelector("main"));
    page.insertBefore(document.createElement("tab-bar"), page.querySelector("main").nextSibling);
  }

  // The head of a page, <page-head>: way back, title, intro, notes (see the component).
  function head(main, h) {
    const node = document.createElement("page-head");
    node.head = h;
    return main.appendChild(node);
  }

  // The configurator alone, at the very top: every screen has it, the lock screen without the app bar.
  // In the mobile view the page goes inside a phone frame (.device) under the configurator; called before the page is drawn.
  function configBar() {
    if (view === "app") return;
    if (view === "mobile") {
      const device = el("div", "device");
      while (document.body.firstChild) device.appendChild(document.body.firstChild);
      document.body.appendChild(device);
    }
    document.body.insertBefore(document.createElement("scenario-switch"), document.body.firstChild);
  }

  // The state of a run in the current scenario.
  function runState(id) {
    const r = DATA.runs[id];
    if (!r) return null;
    const s = Object.assign({ id: id, run: r }, r.by_scenario[dataKey]);
    return travelDay ? s : Object.assign(s, { state: "planned", facts: [], position: null, reason: null, planned: true });
  }

  // The facts of a run grouped by label, keeping only the labels on which two sources give different values.
  function disagreeing(facts) {
    const byLabel = {};
    facts.forEach(function (f) { (byLabel[f.label] = byLabel[f.label] || []).push(f); });
    return Object.keys(byLabel).map(function (k) { return byLabel[k]; }).filter(function (g) {
      return g.length > 1 && new Set(g.map(function (f) { return f.value; })).size > 1;
    });
  }

  // The commuter's trips (SPEC-17) and the one followed today.
  function trip(id) { return DATA.profile.trips.find(function (t) { return t.id === id; }); }
  function followedTrip() { return DATA.profile.trips.find(function (t) { return t.monitored; }) || DATA.profile.trips[0]; }

  // An alternative the commuter chose for a leg (SPEC-02): ?choice=RUN:ALT, kept from page to page.
  function choice() {
    const c = (params.get("choice") || "").split(":");
    const r = DATA.runs[c[0]];
    const alt = r && r.alternatives ? r.alternatives.find(function (a) { return a.id === c[1]; }) : null;
    return alt ? { run: c[0], alt: alt } : null;
  }

  // The trip as it is today: with a chosen alternative, the legs from the replaced one to the door come from it.
  function effectiveTrip(t, ch) {
    ch = ch === undefined ? choice() : ch;
    const i = ch ? t.legs.findIndex(function (l) { return l.run === ch.run; }) : -1;
    if (i < 0) return Object.assign({}, t, { chosen: null });
    const after = ch.alt.legs_after.map(function (l) { return Object.assign({ chosen: true }, l); });
    return Object.assign({}, t, { legs: t.legs.slice(0, i).concat(after), chosen: ch });
  }

  // The state of each leg of a trip (SPEC-01, States), from where the configurator puts the commuter: the leg they
  // are on is in progress, the legs before it completed, the legs after it to do; before the trip, all to do.
  function legStates(legs) {
    if (!travelDay || at === "before") return legs.map(function () { return "todo"; });
    const i = at === "after" ? legs.length : parseInt(at.split("-")[1], 10) - 1;
    return legs.map(function (l, n) { return n < i ? "done" : n === i ? "active" : "todo"; });
  }

  // The state of the trip of the day (SPEC-01, States; SPEC-04 rule 9): it moves with the commuter along the legs.
  function tripState() {
    if (!travelDay) return "planned";
    if (at === "after") return "completed";
    if (scenario.trip_state === "broken") return "broken";
    return at === "before" ? scenario.trip_state : "under way";
  }

  // Where the commuter is on the leg in progress: its start (the position is used with consent, SPEC-01).
  function passenger(leg) {
    const p = (leg.route && leg.route[0]) || (DATA.runs[leg.run] && DATA.runs[leg.run].stops[0]);
    return p ? { at: leg.from, lat: p.lat, lon: p.lon } : null;
  }

  // The next travel day after a day with no travel: its weekday, date and how many days away.
  function nextTravelDay() {
    const wd = T.weekdays, days = tripDays(followedTrip()), d = new Date(DATA.clock.iso + "T12:00:00");
    for (let n = 1; n <= 7; n++) {
      const next = new Date(d.getTime() + n * 86400000), name = wd[(next.getDay() + 6) % 7];
      if (days.indexOf(name) !== -1) return { weekday: name, date: next.toLocaleDateString("en-GB", { day: "numeric", month: "short" }), n: n };
    }
    return null;
  }

  // Whether the ticket held is valid on a way: valid, another ticket needed, or no ticket needed (ticket_valid null).
  function ticketLine(a) {
    const R = T.run;
    if (a.ticket_valid === null) return { cls: "muted", text: R.alt_no_ticket + " · " + a.cost };
    return { cls: a.ticket_valid ? "state-on-time" : "muted", text: (a.ticket_valid ? R.alt_ticket_valid : R.alt_ticket_not_valid) + " · " + a.cost };
  }

  // The weekdays a trip is made on: only a trip made on set days has them (profile.trips[].repeat).
  function tripDays(t) { return t && t.repeat && t.repeat.kind === "days" ? t.repeat.days : []; }

  // How often a trip is made, in words: "on Tuesday, Wednesday", "2 days a week", "1 day a month", "once, on 24 Nov".
  function repeatText(r) {
    const R = T.repeat;
    if (!r) return R.unknown;
    if (r.kind === "once") return fill(R.text_once, { date: r.date ? new Date(r.date + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : R.no_date });
    if (r.kind === "days") return r.days.length === 5 && T.weekdays.slice(0, 5).every(function (d) { return r.days.indexOf(d) !== -1; }) ? R.text_weekdays : fill(R.text_days, { days: r.days.join(", ") });
    return fill(R["text_" + r.kind + (r.n === 1 ? "_one" : "")], { n: r.n });
  }

  // The days a trip is expected to be made over 4 weeks, the period of the fare (OQ-25, provisional).
  function repeatDays(r) {
    if (!r) return null;
    return r.kind === "once" ? 1 : r.kind === "days" ? r.days.length * 4 : r.kind === "week" ? r.n * 4 : r.n;
  }

  // Where the commuter is on a leg with a run, at the hour of the scenario: the stops from boarding to the end of the leg
  // with their expected times, the stops still ahead, the minutes left and the share of the leg done (SPEC-04 rule 12,
  // SPEC-07 rule 6). Null when the leg has no run with stops, or the run is cancelled.
  function legRide(leg) {
    const s = leg && leg.run && runState(leg.run);
    if (!s || !s.run.stops || s.state === "cancelled") return null;
    const m = function (t) { const x = /(\d{1,2}):(\d{2})/.exec(t || ""); return x ? Number(x[1]) * 60 + Number(x[2]) : null; };
    const all = s.run.stops, near = function (a, b) { return a === b || b.indexOf(a) === 0 || a.indexOf(b) === 0; };
    const i0 = Math.max(0, all.findIndex(function (x) { return near(x.name, leg.from); }));
    let i1 = all.findIndex(function (x) { return near(x.name, leg.to); });
    if (i1 < 0) i1 = all.length - 1;
    const shift = s.facts && s.facts.length ? m(s.exp_dep) - m(s.run.dep) : 0;
    const stops = all.slice(i0, i1 + 1).map(function (x) { return { name: x.name, time: m(x.time) + shift }; });
    const now = m(scenario.now), dep = stops[0].time, arr = stops[stops.length - 1].time;
    return { run: s.run, state: s, stops: stops, now: now,
      ahead: stops.slice(1).filter(function (x) { return x.time > now; }).length,
      left: Math.max(0, arr - now), arr: arr,
      done: Math.max(0, Math.min(1, (now - dep) / ((arr - dep) || 1))) };
  }

  function doorName(id) { const d = DATA.profile.doors.find(function (x) { return x.id === id; }); return d ? d.name : id; }

  window.Proto = { T: T, params: params, scenarioKey: scenarioKey, scenario: scenario,
    dataKey: dataKey, at: at, travelDay: travelDay, signal: signal, view: view, theme: theme, tripState: tripState, passenger: passenger, nextTravelDay: nextTravelDay,
    configBar: configBar, head: head, fill: fill, el: el, link: link, href: href, ticketLine: ticketLine, runState: runState, stateClass: stateClass, shell: shell,
    disagreeing: disagreeing, trip: trip, followedTrip: followedTrip,
    choice: choice, effectiveTrip: effectiveTrip, doorName: doorName, legStates: legStates,
    tripDays: tripDays, repeatText: repeatText, repeatDays: repeatDays, legRide: legRide };
})();

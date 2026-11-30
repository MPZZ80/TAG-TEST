/*
 * Component: <setup-flow>
 * Defined in: SPEC-01 (Initial set-up), used only there
 * Used by: SPEC-01, the Set-up page (PG-15); reached from Today at the first opening, "Add a trip" on Trips (step trip),
 *   "Save to your trips" on Way detail (step repeat, with the way), and every "Set it up" link
 * Reads: `DATA.profile` once set up (scenario with setup), empty otherwise; `DATA.ways.search` for the ways found; `DATA.modes`;
 *   the address: ?step= (prefs, access, doors, trip, repeat, rules, channels, position, payment, done), ?way= (a way saved as a
 *   trip) and ?from=account (coming from the registration: channels, position and payment left out, as just asked)
 * Holds: <place-field> (the places of the doors, From and To), <mode-picker>, <way-results choose>, <trip-repeat>, <payment-method> (step Payment)
 * Reacts to: the steps at the top, "Back", "Skip", "Next"; in the trip step "Find the ways" and "way-choose";
 *   "Go to Today" at the end. What is typed is shown, not kept: the screens read the mock profile.
 */
(function () {
  const P = Proto, S = P.T.setup, W = P.T.ways;
  // Coming from the registration (?from=account), the channels, the position and the way to pay were just asked there.
  const ALL = ["prefs", "access", "doors", "trip", "repeat", "rules", "channels", "position", "payment", "done"];
  const STEPS = P.params.get("from") === "account" ? ALL.filter(function (k) { return ["channels", "position", "payment"].indexOf(k) === -1; }) : ALL;
  // The means offered for the long legs, between cities, and for the short ones, in a city (Marco, 2026-11-30).
  const LONG = ["high_speed", "regional", "coach", "car", "ridesharing"];
  const SHORT = ["car", "bike", "e_scooter", "bus", "tram", "underground", "taxi", "carsharing"];
  const ACCESS = ["step_free", "no_stairs", "no_escalators", "more_time", "least_walking"];
  function modeName(id) { let n = id; DATA.modes.forEach(function (g) { g.modes.forEach(function (m) { if (m.id === id) n = m.name; }); }); return n; }

  // <setup-flow>: the initial set-up, one step at a time, every step skippable (SPEC-01, Initial set-up).
  class SetupFlow extends HTMLElement {
    connectedCallback() {
      const self = this, pr = DATA.profile, set = P.scenario.setup;
      const saved = DATA.ways.search.ways.find(function (w) { return w.id === P.params.get("way"); });
      const first = set ? pr.trips[0] : null;
      // What the flow starts from: the mock profile once set up, nothing before; a way saved arrives as a new trip.
      const state = {
        // Nothing set up: three suggested names, to inspire; each kept, renamed, or left with no address (Marco, 2026-11-30).
        doors: set ? pr.doors.map(function (d) { return { name: d.name, place: d.place }; })
          : S.door_suggestions.map(function (n) { return { name: n, place: "", suggested: true }; }),
        from: set ? P.doorName(first.from) : "", to: set ? P.doorName(first.to) : "",
        way: saved || (set ? DATA.ways.search.ways.find(function (w) { return w.id === DATA.timing.way; }) : null),
        name: saved ? "" : set ? first.name : "",
        exclude: [],
        repeat: saved ? null : set ? first.repeat : null,
        rules: set ? pr.own_rules : { min_change: "", per_station: [], margin: "", max_changes: "", own_leg: "" },
        prefs: set ? { long: pr.preferences.long.slice(), short: pr.preferences.short.slice() } : { long: [], short: [] },
        access: set ? pr.needs.access.slice() : [],
        channels: set ? pr.channels.slice() : [],
        position: set ? pr.position : false,
        skipped: {}
      };
      let step = Math.max(0, STEPS.indexOf(P.params.get("step") || STEPS[0]));

      const nav = this.appendChild(P.el("ol", "steps"));
      const counter = this.appendChild(P.el("p", "meta"));
      const body = this.appendChild(P.el("section", "card"));
      const bar = this.appendChild(P.el("div", "actions"));
      this.appendChild(P.el("p", "meta", S.not_kept));

      function input(label, value, type) {
        const l = P.el("label", "", label + " ");
        const i = l.appendChild(P.el("input"));
        if (type) i.type = type;
        i.value = value == null ? "" : value;
        body.appendChild(P.el("p")).appendChild(l);
        return i;
      }
      function check(label, on) {
        const l = P.el("label");
        const i = l.appendChild(P.el("input"));
        i.type = "checkbox";
        i.checked = !!on;
        l.appendChild(document.createTextNode(" " + label));
        body.appendChild(P.el("p")).appendChild(l);
        return i;
      }
      // A place typed as in a map app, with real places as suggestions (<place-field>; Marco, 2026-11-30).
      function placeField(parent, label, value, opts) {
        const f = P.el("place-field");
        f.setAttribute("label", label);
        if (value) f.setAttribute("value", value);
        if (opts && opts.position) f.setAttribute("position", "");
        if (opts && opts.favourites) f.favourites = opts.favourites; else f.setAttribute("nofavourites", "");
        parent.appendChild(f);
        return f;
      }

      // Each step draws itself into the card and returns a function that reads it back into the state.
      const draw = {
        doors: function () {
          body.appendChild(P.el("p", "", S.doors_intro));
          const rows = body.appendChild(P.el("div"));
          const fields = [];
          function row(d) {
            const p = rows.appendChild(P.el("p", "door-row" + (d.suggested ? " door-suggested" : "")));
            const n = p.appendChild(P.el("label", "", S.door_name + " ")).appendChild(P.el("input"));
            n.value = d.name;
            n.placeholder = S.door_placeholder.split(":")[0];
            const a = placeField(p, S.door_place, d.place);
            fields.push([n, a]);
          }
          state.doors.forEach(row);
          const add = body.appendChild(P.el("button", "", S.add_door));
          add.type = "button";
          add.addEventListener("click", function () { row({ name: "", place: "" }); });
          body.appendChild(P.el("p", "meta", S.doors_one));
          // Only the rows with an address are kept: one is enough; a suggestion left empty is not saved.
          return function () {
            state.doors = fields.map(function (f) { return { name: f[0].value.trim() || f[1].value.trim(), place: f[1].value.trim() }; })
              .filter(function (d) { return d.place; });
          };
        },
        trip: function () {
          body.appendChild(P.el("p", "", S.trip_intro));
          // From and To as in a map app: From starts at the position; the doors typed in the step before come first.
          const favs = state.doors.filter(function (d) { return d.name; });
          const from = placeField(body, W.from, state.from, { position: true, favourites: favs });
          const to = placeField(body, W.to, state.to, { favourites: favs });
          const modes = document.createElement("mode-picker");
          modes.setAttribute("exclude", state.exclude.join(","));
          body.appendChild(modes);
          const go = body.appendChild(P.el("button", "button", S.trip_search));
          go.type = "button";
          const chosen = body.appendChild(P.el("p", "state"));
          chosen.setAttribute("role", "status");
          const found = body.appendChild(P.el("div"));
          const name = input(S.trip_name, state.name);
          function say() { chosen.textContent = state.way ? P.fill(S.trip_chosen, { way: state.way.label }) : S.trip_none; }
          function search() {
            found.textContent = "";
            const results = document.createElement("way-results");
            results.setAttribute("choose", "");
            if (state.way) results.setAttribute("chosen", state.way.id);
            results.query = { when: DATA.ways.search.when, time: DATA.ways.search.time, exclude: modes.excluded };
            found.appendChild(results);
          }
          go.addEventListener("click", search);
          found.addEventListener("way-choose", function (e) { state.way = e.detail.way; say(); });
          if (state.way) search();
          say();
          return function () {
            state.from = from.value; state.to = to.value; state.exclude = modes.excluded;
            state.name = name.value.trim() || (state.from && state.to ? P.fill(S.trip_name_auto, { from: state.from, to: state.to }) : "");
          };
        },
        repeat: function () {
          if (saved) body.appendChild(P.el("p", "state", P.fill(S.trip_from_way, { way: saved.label })));
          body.appendChild(P.el("p", "", S.repeat_intro));
          const r = document.createElement("trip-repeat");
          r.repeat = state.repeat;
          body.appendChild(r);
          return function () { state.repeat = r.value; };
        },
        rules: function () {
          body.appendChild(P.el("p", "", S.rules_intro));
          const ru = state.rules, ps = ru.per_station[0] || { station: "", minutes: "" };
          const f = {
            min_change: input(S.min_change, ru.min_change, "number"),
            station: input(S.per_station, ps.station),
            minutes: input("", ps.minutes, "number"),
            margin: input(S.margin, ru.margin, "number"),
            max_changes: input(S.max_changes, ru.max_changes, "number"),
            own_leg: input(S.own_leg, ru.own_leg)
          };
          f.minutes.setAttribute("aria-label", S.per_station);
          return function () {
            state.rules = { min_change: f.min_change.value, margin: f.margin.value, max_changes: f.max_changes.value, own_leg: f.own_leg.value,
              per_station: f.station.value ? [{ station: f.station.value, minutes: f.minutes.value }] : [] };
          };
        },
        // What the commuter prefers for the long legs and for the short ones, on one screen; the ways found follow it.
        prefs: function () {
          body.appendChild(P.el("p", "", S.prefs_intro));
          function group(title, hint, ids, chosen) {
            const box = body.appendChild(P.el("fieldset"));
            box.appendChild(P.el("legend", "", title));
            box.appendChild(P.el("p", "meta", hint));
            const chips = box.appendChild(P.el("div", "chips"));
            return ids.map(function (id) {
              const l = chips.appendChild(P.el("label", "chip"));
              const i = l.appendChild(P.el("input"));
              i.type = "checkbox"; i.value = id; i.checked = chosen.indexOf(id) !== -1;
              l.appendChild(P.el("span", "", modeName(id)));
              return i;
            });
          }
          const long = group(S.prefs_long, S.prefs_long_hint, LONG, state.prefs.long);
          const short = group(S.prefs_short, S.prefs_short_hint, SHORT, state.prefs.short);
          body.appendChild(P.el("p", "meta", S.prefs_note));
          function on(list) { return list.filter(function (i) { return i.checked; }).map(function (i) { return i.value; }); }
          return function () { state.prefs = { long: on(long), short: on(short) }; };
        },
        // What makes some routes harder: needs, not conditions; for anyone, optional, changed at any time.
        access: function () {
          body.appendChild(P.el("p", "", S.access_intro));
          const box = body.appendChild(P.el("fieldset"));
          box.appendChild(P.el("legend", "", S.access_legend));
          const boxes = ACCESS.map(function (k) {
            const l = box.appendChild(P.el("p")).appendChild(P.el("label"));
            const i = l.appendChild(P.el("input"));
            i.type = "checkbox"; i.value = k; i.checked = state.access.indexOf(k) !== -1;
            l.appendChild(document.createTextNode(" " + S.access_options[k]));
            return i;
          });
          body.appendChild(P.el("p", "meta", S.access_privacy));
          return function () { state.access = boxes.filter(function (i) { return i.checked; }).map(function (i) { return i.value; }); };
        },
        channels: function () {
          body.appendChild(P.el("p", "", S.channels_intro));
          const boxes = S.channel_list.map(function (c) { const i = check(c, state.channels.indexOf(c) !== -1); i.value = c; return i; });
          return function () { state.channels = boxes.filter(function (i) { return i.checked; }).map(function (i) { return i.value; }); };
        },
        position: function () {
          const i = check(S.position_label, state.position);
          body.appendChild(P.el("p", "meta", S.position_hint));
          return function () { state.position = i.checked; };
        },
        // A way to pay, if it was skipped at registration, or another one (SPEC-01, Account and first opening).
        payment: function () {
          body.appendChild(P.el("p", "", S.payment_intro));
          const pm = document.createElement("payment-method");
          pm.setAttribute("show-held", "");
          pm.addEventListener("payment-add", function (e) { state.payment = e.detail.name; });
          body.appendChild(pm);
          return function () {};
        },
        done: function () {
          body.appendChild(P.el("p", "", S.done_intro));
          const r = state.rules;
          const rows = [
            [S.doors, state.doors.map(function (d) { return d.name; }).filter(Boolean).join(", ")],
            [S.usual_trip, state.way ? (state.name || state.way.label) : ""],
            [S.steps.repeat, state.repeat && (state.repeat.kind !== "days" || state.repeat.days.length) ? P.repeatText(state.repeat) : ""],
            [S.own_rules, r.min_change !== "" || r.max_changes !== "" ? [r.min_change && r.min_change + " min", r.margin && "+" + r.margin + " min", r.max_changes !== "" && r.max_changes + " max"].filter(Boolean).join(" · ") : ""],
            [S.steps.prefs, state.prefs.long.length || state.prefs.short.length ? P.fill(S.prefs_summary, { long: state.prefs.long.map(modeName).join(", ") || "—", short: state.prefs.short.map(modeName).join(", ") || "—" }) : ""],
            [S.steps.access, state.access.map(function (k) { return S.access_options[k]; }).join("; ")],
            [S.channels, state.channels.join(", ")],
            [S.position, state.position ? S.set : ""],
            [S.steps.payment, state.payment || (set ? DATA.payments.map(function (m) { return m.name; }).join(", ") : "")]
          ];
          const dl = body.appendChild(P.el("dl", "summary"));
          rows.forEach(function (x) {
            dl.appendChild(P.el("dt", "", x[0]));
            dl.appendChild(P.el("dd", x[1] ? "" : "muted", x[1] || S.missing));
          });
          return function () {};
        }
      };

      let read = function () {};
      function go(n, moved) {
        read();
        step = n;
        body.textContent = ""; nav.textContent = ""; bar.textContent = "";
        STEPS.forEach(function (k, i) {
          const b = nav.appendChild(P.el("li")).appendChild(P.el("button", "", S.steps[k]));
          b.type = "button";
          if (i === step) b.setAttribute("aria-current", "step");
          b.addEventListener("click", function () { go(i, true); });
        });
        counter.textContent = P.fill(S.step_of, { n: step + 1, total: STEPS.length });
        const head = body.appendChild(P.el("h2", "", S.steps[STEPS[step]]));
        head.tabIndex = -1;
        if (moved) head.focus(); // the button pressed is redrawn: focus goes to the new step, not lost (WCAG 2.4.3)
        read = draw[STEPS[step]]();
        if (step > 0) button(S.back, "", function () { go(step - 1, true); });
        if (STEPS[step] === "done") { bar.appendChild(P.link("today.html", S.finish)).classList.add("button"); return; }
        button(S.skip, "", function () { read = function () {}; go(step + 1, true); }); // a skipped step stays as it was: missing, not assumed
        button(S.next, "button", function () { go(step + 1, true); });
      }
      function button(text, cls, fn) {
        const b = bar.appendChild(P.el("button", cls, text));
        b.type = "button";
        b.addEventListener("click", fn);
      }
      go(step);
    }
  }

  customElements.define("setup-flow", SetupFlow);
})();

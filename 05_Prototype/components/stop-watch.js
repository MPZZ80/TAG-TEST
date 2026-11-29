/*
 * Component: <stop-watch>
 * Defined in: SPEC-14 (Architecture), used only there
 * Used by: SPEC-14, on the Stop page
 * Reads: the leg set with .leg ({run, to}) and its run in `DATA.runs`, as it stands in the scenario; `DATA.stop`;
 *   `DATA.profile.channels`
 * Reacts to: choosing another stop to get off (rule 1); the simulation: "The train approaches the stop" (told),
 *   "No response" (told again, up to the maximum), "Arrive" (arrived)
 */
(function () {
  const P = Proto, S = P.T.stop, ST = P.T.states.stop;

  function min(t) { const m = /(\d{1,2}):(\d{2})/.exec(t || ""); return m ? Number(m[1]) * 60 + Number(m[2]) : null; }
  function hhmm(v) { return String(Math.floor(v / 60) % 24).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); }

  // <stop-watch>: the run, the stops still to come, the stop to get off, when the commuter will be told, and the
  // state of the watch: watching, told, arrived (rules 1-3).
  class StopWatch extends HTMLElement {
    connectedCallback() {
      const leg = this.leg, s = leg && P.runState(leg.run), D = DATA.stop;
      if (!s || !s.run.stops) { this.appendChild(P.el("p", "notice", S.cannot)); return; }
      const r = s.run, shift = s.facts.length && s.state !== "cancelled" ? min(s.exp_dep) - min(r.dep) : 0;
      let stop = r.stops.some(function (x) { return x.name === leg.to; }) ? leg.to : r.stops[r.stops.length - 1].name;

      const card = this.appendChild(P.el("section", "card"));
      card.appendChild(P.el("h2", "", r.service));
      const state = card.appendChild(P.el("p"));
      state.setAttribute("role", "status");
      // The stop to get off: from the trip of the day, changed here when boarding.
      const choose = P.el("select");
      r.stops.slice(1).forEach(function (x) { const o = P.el("option", "", x.name); o.value = x.name; o.selected = x.name === stop; choose.appendChild(o); });
      const label = card.appendChild(P.el("p")).appendChild(P.el("label", "", S.set_stop + " "));
      label.appendChild(choose);
      card.appendChild(P.el("p", "meta", S.from_trip_hint));
      const when = card.appendChild(P.el("p"));
      const list = card.appendChild(P.el("ol", "stop-list"));
      // How the warning reaches the commuter: the channels set up, with the ones that need no looking.
      const channels = P.scenario.setup ? DATA.profile.channels : [];
      card.appendChild(P.el("p", "meta", channels.length ? P.fill(S.channels, { channels: channels.concat(D.channels_without_looking).join(", ") }) : S.no_channel));

      // The simulation, as a control of the prototype.
      const sim = this.appendChild(P.el("section", "card"));
      sim.appendChild(P.el("h3", "", S.simulate));
      const sent = sim.appendChild(P.el("div"));
      const bar = sim.appendChild(P.el("div", "actions"));
      let st = "watching", repeats = 0;
      function button(text, fn) { const b = bar.appendChild(P.el("button", "", text)); b.type = "button"; b.addEventListener("click", fn); return b; }
      const approach = button(S.approach, function () { st = "told"; repeats = 0; sent.textContent = ""; say(); draw(); });
      const again = button(S.no_response, function () { repeats++; say(); draw(); });
      const arrive = button(S.arrive, function () { st = "arrived"; draw(); });
      function say() {
        const n = sent.appendChild(P.el("p", "notification"));
        n.appendChild(P.el("span", "meta", (repeats ? P.fill(S.repeat_channel, { n: repeats }) : S.first_warning) + " · "));
        n.appendChild(document.createTextNode(P.fill(S.warning, { stop: stop, n: D.warn_before })));
      }
      function draw() {
        const at = r.stops.find(function (x) { return x.name === stop; });
        state.textContent = "";
        state.appendChild(P.el("span", "badge" + (st === "watching" ? "" : " badge-active"), ST[st]));
        when.textContent = P.fill(S.rule, { stop: stop, arr: hhmm(min(at.time) + shift), before: D.warn_before, every: D.repeat_every, max: D.repeat_max });
        list.textContent = "";
        r.stops.slice(1, r.stops.indexOf(at) + 1).forEach(function (x) {
          list.appendChild(P.el("li", x === at ? "stop-mine" : "", x.name + " · " + hhmm(min(x.time) + shift)));
        });
        approach.disabled = st !== "watching";
        again.disabled = st !== "told" || repeats >= D.repeat_max;
        arrive.disabled = st === "arrived";
        choose.disabled = st !== "watching";
      }
      choose.addEventListener("change", function () { stop = choose.value; draw(); });
      draw();
    }
  }

  customElements.define("stop-watch", StopWatch);
})();

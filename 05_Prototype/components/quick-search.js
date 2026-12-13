/*
 * Component: <quick-search>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress), the search of SPEC-08 made as small as it can be
 * Used by: SPEC-01, Today (PG-01) with no trip in progress, over <home-map>
 * Reads: the favourite addresses and the position through <place-field>
 * Holds: two <place-field>, From (at the commuter's position) and To (empty), each suggesting the position and the
 *   favourite addresses first, any address typed; then "Search" with a magnifying glass
 * Reacts to: "Search", which opens the ways found (results.html?from=&to=); with no To, the error under it, gone at
 *   the first key
 */
(function () {
  const P = Proto, TD = P.T.today;

  // <quick-search>: From, To and Search, nothing else (Marco, 2026-12-13).
  class QuickSearch extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const fields = this.appendChild(P.el("div", "fields"));
      function place(label, start) {
        const f = document.createElement("place-field");
        f.setAttribute("label", label);
        f.setAttribute("position", ""); // "Your position" is suggested in both
        if (!start) f.setAttribute("value", ""); // To starts empty; From at the position, as in a map app
        return fields.appendChild(f);
      }
      const from = place(TD.from, true), to = place(TD.to, false);
      const go = this.appendChild(P.el("button", "button quick-go", TD.search));
      go.type = "button";
      go.insertAdjacentHTML("afterbegin", P.icon("magnify"));
      function clear() {
        const e = to.nextElementSibling;
        if (e && e.classList.contains("field-error")) e.remove();
        to.input.removeAttribute("aria-invalid");
        to.input.removeAttribute("aria-describedby");
      }
      to.input.addEventListener("input", clear);
      go.addEventListener("click", function () {
        clear();
        if (!to.value.trim()) { // the error right under the field (Style.md, AGENTS 58)
          const e = fields.insertBefore(P.el("p", "field-error", TD.to_missing), to.nextSibling);
          e.id = "quick-to-error";
          to.input.setAttribute("aria-invalid", "true");
          to.input.setAttribute("aria-describedby", e.id);
          to.input.focus();
          return;
        }
        location.href = P.href("results.html", { from: from.value.trim(), to: to.value.trim() });
      });
    }
  }

  customElements.define("quick-search", QuickSearch);
})();

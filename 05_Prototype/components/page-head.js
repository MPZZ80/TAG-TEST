/*
 * Component: <page-head>
 * Defined in: SPEC-01 (Architecture)
 * Used by: every screen of the product, at the top of the page
 * Reads: `.head` set before the element is added: {back: [file, label, extra], title, intro, action: [file, label, extra,
 *   icon], badge: [state, label], notes: [[class, text], …]}; every text comes from the data through the screen's script
 * Reacts to: the back link (plain link, "← Back to <where>" above the title, in its sticky row); the scroll of the page: the
 *   title row stays under the band, Back in it, and the title gets smaller
 */
(function () {
  const P = Proto;

  // <page-head>: the way back, the title of the page, one line under it, and the notes that belong to the whole page.
  class PageHead extends HTMLElement {
    connectedCallback() {
      const h = this.head || {};
      // The way back on a row of its own above the title, "← Back to <where>" (Marco, 2026-12-13): a label that names a
      // place only ("Trips") is said "Back to Trips".
      const top = this.appendChild(P.el("div", "page-title"));
      // In the sticky row of the title, so that it stays tappable when the page scrolls (Marco, 2026-12-18).
      if (h.back) {
        const words = /^back\b/i.test(h.back[1]) ? h.back[1] : P.fill(P.T.setup.back_to, { name: h.back[1] });
        const back = top.appendChild(P.link(h.back[0], words, h.back[2]));
        back.classList.add("back");
        // The arrow on its own, so that a style can draw it (the arrow of the NYCTA manual, style.css).
        back.insertBefore(P.el("span", "back-arrow", "←"), back.firstChild).setAttribute("aria-hidden", "true");
      }
      if (h.title) top.appendChild(P.el("h1", "", h.title));
      if (!top.firstChild) top.remove();
      // The line under the title, with the page's one action beside it as a small button (Marco, 2026-11-30).
      const row = h.action ? this.appendChild(P.el("div", "head-row")) : this;
      if (h.intro) row.appendChild(P.el("p", "muted", h.intro));
      if (h.action) {
        const act = row.appendChild(P.link(h.action[0], h.action[1], h.action[2]));
        act.className = "button button-small";
        if (h.action[3]) act.insertAdjacentHTML("afterbegin", P.icon(h.action[3]));
      }
      if (h.badge) this.appendChild(P.el("p")).appendChild(P.el("span", "badge badge-" + h.badge[0], h.badge[1]));
      (h.notes || []).forEach(function (n) { if (n[1]) this.appendChild(P.el("p", n[0], n[1])); }, this);
      // The title does not scroll away: it stays under the band and gets smaller, with its sign (Marco, 2026-11-30).
      const h1 = this.querySelector(".page-title"); // the row of the title, sticky (the name kept from when it was the h1)
      if (!h1) return;
      const fit = function () {
        const bar = document.querySelector("app-bar");
        const under = bar ? bar.getBoundingClientRect().bottom : 0;
        const scroller = h1.closest(".device") || document.scrollingElement; // the phone frame in the mobile view
        h1.style.top = (bar ? bar.offsetHeight : 0) + "px";
        h1.classList.toggle("is-small", scroller.scrollTop > 0 && h1.getBoundingClientRect().top <= under + 1);
      };
      document.addEventListener("scroll", fit, true); // capture: the scroll of the phone frame does not bubble
      addEventListener("resize", fit);
      requestAnimationFrame(fit);
    }
  }

  customElements.define("page-head", PageHead);
})();

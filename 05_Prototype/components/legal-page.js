/*
 * Component: <legal-page>
 * Defined in: SPEC-01 (Account and first opening)
 * Used by: SPEC-01, on welcome.html, from the links "Terms of Use" and "Privacy Notice" in Your details (<account-entry>)
 * Reads: `DATA.legal.<key>` (title, date, sections), set with .open(key)
 * Reacts to: "Close" and Esc, which close it and give the focus back to the link that opened it
 */
(function () {
  const P = Proto;

  // <legal-page>: a text to read, full screen over the page (in the mobile view, over the phone frame), then closed.
  class LegalPage extends HTMLElement {
    connectedCallback() {
      this.dialog = this.appendChild(P.el("dialog", "modal legal-page"));
    }
    open(key) {
      const doc = DATA.legal[key], d = this.dialog;
      d.textContent = "";
      d.setAttribute("aria-label", doc.title);
      const head = d.appendChild(P.el("div", "legal-head"));
      head.appendChild(P.el("h2", "", doc.title));
      const close = head.appendChild(P.el("button", "button-tertiary", P.T.account.legal_close));
      close.type = "button";
      close.addEventListener("click", function () { d.close(); });
      const body = d.appendChild(P.el("div", "legal-body"));
      body.appendChild(P.el("p", "meta", doc.updated));
      doc.sections.forEach(function (s) {
        body.appendChild(P.el("h3", "", s.heading));
        body.appendChild(P.el("p", "", s.text));
      });
      // In the mobile view the dialog covers the phone frame, not the whole window (the top layer ignores the frame).
      const frame = document.querySelector(".device");
      if (frame && innerWidth > 440) {
        const r = frame.getBoundingClientRect(), b = parseFloat(getComputedStyle(frame).borderTopWidth) || 0;
        Object.assign(d.style, { top: (r.top + b) + "px", left: (r.left + b) + "px", width: (r.width - 2 * b) + "px", height: (r.height - 2 * b) + "px" });
      }
      d.showModal();
      body.scrollTop = 0;
    }
  }

  customElements.define("legal-page", LegalPage);
})();

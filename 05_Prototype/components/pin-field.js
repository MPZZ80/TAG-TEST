/*
 * Component: <pin-field>
 * Defined in: SPEC-01 (Account and first opening)
 * Used by: SPEC-01, <account-entry>: the PIN chosen and confirmed at registration (step 5), and typed to log in
 * Reads: its `label` and `autocomplete` attributes (`new-password` or `current-password`)
 * Reacts to: typing, deleting and pasting in its one field; Enter on a phone, which hides the keyboard; the six boxes show what is typed. `.value` is the PIN typed
 *   (set it to prefill); `.invalid = true` marks it wrong; `.focus()` goes to the field, at the end of what is typed
 */
(function () {
  const P = Proto, N = 6;

  // <pin-field>: a PIN of 6 characters, letters, numbers or symbols, drawn as six boxes side by side (Marco, 2026-12-01).
  // Underneath it is one password field, laid over the boxes and invisible: password managers can fill and save it,
  // a screen reader hears one field, and the focus never jumps from box to box (Accessibility report, Doubts 25 and 27).
  class PinField extends HTMLElement {
    connectedCallback() {
      const label = this.appendChild(P.el("label", "pin"));
      label.appendChild(P.el("span", "", this.getAttribute("label")));
      const wrap = label.appendChild(P.el("span", "pin-wrap"));
      const cells = wrap.appendChild(P.el("span", "pin-cells"));
      cells.setAttribute("aria-hidden", "true");
      const boxes = [];
      for (let n = 0; n < N; n++) boxes.push(cells.appendChild(P.el("span", "pin-cell")));
      const i = this.input = wrap.appendChild(P.el("input", "pin-input"));
      i.type = "password"; i.maxLength = N; i.spellcheck = false;
      i.autocomplete = this.getAttribute("autocomplete") || "off";
      // Draw the boxes: a dot for each character typed, the box where the next goes marked while the field has the focus.
      function draw() {
        boxes.forEach(function (b, n) {
          b.textContent = n < i.value.length ? "•" : "";
          b.classList.toggle("is-next", n === Math.min(i.value.length, N - 1));
        });
      }
      // Always type at the end, as in a row of boxes.
      function toEnd() { const l = i.value.length; i.setSelectionRange(l, l); }
      i.addEventListener("input", function () { i.removeAttribute("aria-invalid"); draw(); });
      i.addEventListener("focus", toEnd);
      i.addEventListener("click", toEnd);
      // On a phone (or the mobile view), Enter is the key that closes the keyboard: the field lets go of the focus (Marco, 2026-12-18).
      i.addEventListener("keydown", function (e) { if (e.key === "Enter" && (P.view === "mobile" || matchMedia("(hover: none)").matches)) i.blur(); });
      this.draw = draw;
      if (this._value) i.value = this._value;
      draw();
    }
    get value() { return this.input ? this.input.value : this._value || ""; }
    set value(v) { this._value = v; if (this.input) { this.input.value = v; this.draw(); } }
    set invalid(on) { if (on) this.input.setAttribute("aria-invalid", "true"); else this.input.removeAttribute("aria-invalid"); }
    focus() { this.input.focus(); }
  }

  customElements.define("pin-field", PinField);
})();

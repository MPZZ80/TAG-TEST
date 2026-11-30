/*
 * Component: <phone-keyboard>
 * Defined in: SPEC-01 (Architecture), for the prototype only: the phone's own keyboard, drawn
 * Used by: <place-field> and any text field of the mobile view, through Proto.keyboard(input, on)
 * Reads: none
 * Reacts to: Proto.keyboard, which shows it at the bottom of the phone frame while a field has the focus; tapping a key,
 *   which types into that field (the computer's keyboard works too). Not shown in the app view: a real phone draws its own.
 */
(function () {
  const P = Proto;
  const ROWS = [["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"], ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["⇧", "z", "x", "c", "v", "b", "n", "m", "⌫"], ["123", " ", "search"]];
  let target = null, upper = false, board = null;

  function type(key) {
    if (!target) return;
    if (key === "⇧") { upper = !upper; board.classList.toggle("kb-upper", upper); return; }
    if (key === "123") return;
    if (key === "search") { target.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })); return; }
    const v = target.value, a = target.selectionStart, b = target.selectionEnd;
    if (key === "⌫") {
      const from = a === b ? Math.max(0, a - 1) : a;
      target.value = v.slice(0, from) + v.slice(b);
      target.setSelectionRange(from, from);
    } else {
      const c = upper ? key.toUpperCase() : key;
      target.value = v.slice(0, a) + c + v.slice(b);
      target.setSelectionRange(a + 1, a + 1);
      if (upper) { upper = false; board.classList.remove("kb-upper"); }
    }
    target.dispatchEvent(new Event("input", { bubbles: true }));
  }

  // <phone-keyboard>: the keys of a phone keyboard, light grey, at the bottom of the frame (iOS look).
  class PhoneKeyboard extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      this.setAttribute("aria-hidden", "true"); // the computer's keyboard is the real one; this is a picture that also types
      ROWS.forEach(function (r) {
        const row = this.appendChild(P.el("div", "kb-row"));
        r.forEach(function (k) {
          const key = row.appendChild(P.el("span", "kb-key" + (k.length > 1 || k === "⇧" || k === "⌫" ? " kb-wide" : "") + (k === " " ? " kb-space" : ""), k === " " ? P.T.place.space : k === "search" ? P.T.place.go : k));
          key.addEventListener("mousedown", function (e) { e.preventDefault(); type(k); }); // keeps the focus in the field
        });
      }, this);
    }
  }
  customElements.define("phone-keyboard", PhoneKeyboard);

  // Shows the keyboard while `input` has the focus, in the phone frame of the mobile view.
  P.keyboard = function (input, on) {
    const device = document.querySelector(".device");
    if (!device) return;
    if (!board) { board = document.createElement("phone-keyboard"); board.hidden = true; device.appendChild(board); }
    target = on ? input : null;
    board.hidden = !on;
    if (on) input.scrollIntoView({ block: "start" }); // the suggestions under the field stay above the keys
  };
})();

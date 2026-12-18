/*
 * Component: <phone-keyboard>
 * Defined in: SPEC-01 (Architecture), for the prototype only: the phone's own keyboard, drawn
 * Used by: every text field of the mobile view (text, email, password, search, number…), on its own, and <place-field>
 *   through Proto.keyboard(input, on)
 * Reads: none
 * Reacts to: the focus entering or leaving a text field of the mobile view (in the phone frame, or in the browser's phone
 *   emulation), which shows or hides it at the bottom of the phone; in a dialog, under the dialog, which moves up;
 *   in a dialog, the dialog fits in the room above the keys and scrolls, so that the field, its error and its
 *   suggestions stay above the keys, also as the commuter types (A11Y-62);
 *   tapping a key, which types into that field (the computer's keyboard works too); "123" and "ABC", which switch
 *   between letters and numbers; the key with the keyboard and the arrow, which hides it (the field loses the focus);
 *   the keys cover the page and its sticky bottom bar, not push them up (Marco, 2026-12-14). Not shown in the app view, nor on a real phone or tablet
 *   (a touch screen with no hover), where the system keyboard comes up: only on a desktop browser (Marco, 2026-12-13).
 */
(function () {
  const P = Proto;
  const LETTERS = [["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"], ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["⇧", "z", "x", "c", "v", "b", "n", "m", "⌫"], ["123", "hide", " ", "search"]];
  const NUMBERS = [["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"], ["-", "/", ":", ";", "(", ")", "€", "&", "@"],
    [".", ",", "?", "!", "'", "⌫"], ["ABC", "hide", " ", "search"]];
  const TEXT = ["text", "email", "password", "search", "tel", "url", "number"]; // not date and time: they have pickers
  let target = null, upper = false, board = null;

  function type(key) {
    if (!target) return;
    if (key === "⇧") { upper = !upper; board.classList.toggle("kb-upper", upper); return; }
    if (key === "123" || key === "ABC") { board.classList.toggle("kb-numbers", key === "123"); return; }
    if (key === "hide") { target.blur(); return; } // the focus leaves the field, and the keys go with it (Marco, 2026-12-14)
    if (key === "search") { target.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })); return; }
    const v = target.value;
    // email and number fields have no caret position to read: the keys write at the end there
    const a = target.selectionStart == null ? v.length : target.selectionStart, b = target.selectionEnd == null ? v.length : target.selectionEnd;
    let at;
    if (key === "⌫") {
      at = a === b ? Math.max(0, a - 1) : a;
      target.value = v.slice(0, at) + v.slice(b);
    } else {
      const c = upper ? key.toUpperCase() : key;
      target.value = v.slice(0, a) + c + v.slice(b);
      at = a + c.length;
      if (upper) { upper = false; board.classList.remove("kb-upper"); }
    }
    if (target.selectionStart != null) target.setSelectionRange(at, at);
    target.dispatchEvent(new Event("input", { bubbles: true }));
  }

  // <phone-keyboard>: the keys of a phone keyboard, light grey, at the bottom of the frame (iOS look).
  class PhoneKeyboard extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      this.setAttribute("aria-hidden", "true"); // the computer's keyboard is the real one; this is a picture that also types
      [[LETTERS, "kb-letters"], [NUMBERS, "kb-digits"]].forEach(function (layer) {
        const box = this.appendChild(P.el("div", layer[1]));
        layer[0].forEach(function (r) {
          const row = box.appendChild(P.el("div", "kb-row"));
          r.forEach(function (k) {
            const key = row.appendChild(P.el("span", "kb-key" + (k.length > 1 || k === "⇧" || k === "⌫" ? " kb-wide" : "") + (k === " " ? " kb-space" : ""),
              k === " " ? P.T.place.space : k === "search" ? P.T.place.go : k === "hide" ? "" : k));
            if (k === "hide") key.innerHTML = P.icon("keyboard-close");
            key.addEventListener("mousedown", function (e) { e.preventDefault(); type(k); }); // keeps the focus in the field
          });
        });
      }, this);
    }
  }
  customElements.define("phone-keyboard", PhoneKeyboard);

  // Shows the keyboard while `input` has the focus, at the bottom of the phone of the mobile view (Marco, 2026-12-12:
  // in the browser's phone emulation too, which has no system keyboard; not in the app view, where the phone has one).
  // A real phone or tablet (a touch screen with no hover) brings up its own keyboard: the drawn one only on a desktop
  // browser (Marco, 2026-12-13; the browser's phone emulation counts as a phone now).
  const touch = navigator.maxTouchPoints > 0 && matchMedia("(hover: none)").matches;
  P.keyboard = function (input, on) {
    const device = document.querySelector(".device");
    if (!device || P.view !== "mobile" || touch) return;
    if (!board) { board = document.createElement("phone-keyboard"); board.hidden = true; }
    target = on ? input : null;
    board.hidden = !on;
    if (!on) return;
    board.classList.toggle("kb-numbers", input.type === "number" || input.inputMode === "numeric");
    // In a dialog, the keys go in the dialog, drawn at the bottom of the phone, and the dialog moves up above them, as
    // on a phone: the page under a dialog is inert and blurred, the keys would not be seen (Marco, 2026-12-12). The
    // dialog stays up when the keys go down, so that a button pressed meanwhile is not moved from under the pointer.
    const dialog = input.closest("dialog[open]");
    if (dialog) {
      dialog.appendChild(board);
      const r = device.getBoundingClientRect(), b = parseFloat(getComputedStyle(device).borderTopWidth) || 0;
      const top = Math.max(r.top + b, 0), bottom = Math.min(r.bottom - b, innerHeight); // the frame, or the screen when it is the whole page
      Object.assign(board.style, { position: "fixed", bottom: "auto", left: (r.left + b) + "px", width: (r.width - 2 * b) + "px", boxSizing: "border-box", borderRadius: b ? "0 0 40px 40px" : "0" });
      board.style.top = (bottom - board.offsetHeight) + "px";
      // The dialog fits in the room above the keys and scrolls there (Marco, 2026-12-13: it scrolls with the keys up, and
      // when it has no room; otherwise not, and the suggestions fall outside it). Placed again when it closes.
      const room = bottom - board.offsetHeight - top - 16;
      if (!dialog.classList.contains("kb-up")) {
        dialog.classList.add("kb-up");
        dialog.addEventListener("close", function () {
          dialog.classList.remove("kb-up");
          ["margin", "minHeight", "maxHeight", "top", "left"].forEach(function (k) { dialog.style[k] = ""; });
        }, { once: true });
      }
      dialog.style.margin = "0";
      dialog.style.minHeight = "0";
      dialog.style.maxHeight = room + "px";
      dialog.style.left = (r.left + b + (r.width - 2 * b - dialog.offsetWidth) / 2) + "px"; // still in the middle, its margin gone
      dialog.style.top = Math.max(top + 8, bottom - board.offsetHeight - dialog.offsetHeight - 8) + "px";
      // The field typed in, its error and its suggestions are scrolled into the room above the keys (WCAG 2.4.11, A11Y-62).
      const ir = input.getBoundingClientRect(), dr = dialog.getBoundingClientRect(), list = input.closest("place-field"), box = list && list.querySelector(".place-box");
      const err = document.getElementById(input.getAttribute("aria-describedby"));
      const low = Math.max(ir.bottom, box && box.offsetHeight ? box.getBoundingClientRect().bottom : 0, err ? err.getBoundingClientRect().bottom : 0);
      const down = Math.min(low + 8 - dr.bottom, ir.top - dr.top - 8);
      if (down > 0) dialog.scrollTop += down;
      else if (ir.top < dr.top) dialog.scrollTop -= dr.top - ir.top + 8;
      return;
    }
    if (board.parentNode !== device) { board.removeAttribute("style"); device.appendChild(board); }
    // the field above the keys; an address at the top, so that its suggestions show too
    input.scrollIntoView({ block: input.closest("place-field") ? "start" : "center" });
  };

  // On a real phone, with its own keyboard, a dialog is fitted in the part of the screen left above the
  // keys, 40px from the edges of the screen, and scrolls there: the field typed in is framed, and with the suggestions
  // of an address open, it goes to the top, so that they show under it (Marco, 2026-12-18). The drawn keys have their
  // own placing, above.
  const EDGE = 40;
  P.frame = function (input) {
    const vv = window.visualViewport, dialog = input && input.closest("dialog[open]");
    if (!vv || !dialog || !touch) return; // a real phone only: the drawn keys place the dialog themselves
    if (!dialog.classList.contains("kb-up")) {
      dialog.classList.add("kb-up");
      dialog.addEventListener("close", function () {
        dialog.classList.remove("kb-up");
        ["margin", "minHeight", "maxHeight", "top", "bottom", "left"].forEach(function (k) { dialog.style[k] = ""; });
      }, { once: true });
    }
    Object.assign(dialog.style, { margin: "0", minHeight: "0", bottom: "auto", maxHeight: (vv.height - 2 * EDGE) + "px", top: (vv.offsetTop + EDGE) + "px" });
    dialog.style.left = (vv.offsetLeft + (vv.width - dialog.offsetWidth) / 2) + "px";
    const place = input.closest("place-field"), box = place && place.querySelector(".place-box:not([hidden])");
    const label = (input.labels && input.labels[0]) || input;
    const lr = label.getBoundingClientRect(), ir = input.getBoundingClientRect(), dr = dialog.getBoundingClientRect();
    if (box) dialog.scrollTop += lr.top - dr.top - 8; // the label and the field at the top, the suggestions under them
    else if (ir.bottom > dr.bottom - 8) dialog.scrollTop += ir.bottom - dr.bottom + 8;
    else if (lr.top < dr.top + 8) dialog.scrollTop -= dr.top + 8 - lr.top;
  };
  // The keys of the phone come up after the focus, and change the room: the field is framed again.
  if (window.visualViewport) visualViewport.addEventListener("resize", function () {
    const a = document.activeElement;
    if (a && a.tagName === "INPUT" && a.closest("dialog[open]")) P.frame(a);
  });

  // Every text field of the page, not only the addresses: the keys come up with the focus and go with it.
  function field(e) { const t = e.target; return t.tagName === "INPUT" && TEXT.indexOf(t.type) !== -1 && !t.readOnly && !t.disabled ? t : null; }
  document.addEventListener("focusin", function (e) { const t = field(e); if (t) P.keyboard(t, true); });
  document.addEventListener("focusout", function (e) { const t = field(e); if (t && target === t) P.keyboard(t, false); });
  // In a dialog the suggestions grow as the commuter types: the dialog is placed again above the keys (A11Y-62).
  document.addEventListener("input", function (e) { if (e.target === target && target.closest("dialog[open]")) P.keyboard(target, true); });
})();

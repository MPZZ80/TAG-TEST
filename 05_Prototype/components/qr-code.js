/*
 * Component: <qr-code>
 * Defined in: SPEC-01 (Start page: booking a way of Today, its tickets)
 * Used by: SPEC-01, in <booked-tickets> on Tickets (PG-07)
 * Reads: the attribute `code`, the code of the ticket, and `label`, what a screen reader says
 * Holds: a square of black and white modules with the three corner squares of a QR code, drawn from the code, so that
 *   the same ticket always shows the same picture. shortcut: it looks like a QR code and is not one (no encoder, no
 *   library); a real ticket shows the code the operator sends.
 * Reacts to: none
 */
(function () {
  const N = 25; // modules a side, as a QR code of version 2

  class QrCode extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const code = this.getAttribute("code") || "";
      let seed = 0;
      for (let i = 0; i < code.length; i++) seed = (seed * 31 + code.charCodeAt(i)) >>> 0;
      function rnd() { seed = (seed * 1103515245 + 12345) >>> 0; return (seed >>> 16) & 1; }
      function finder(x, y) { return x < 7 && y < 7 || x >= N - 7 && y < 7 || x < 7 && y >= N - 7; }
      function inFinder(x, y, ox, oy) {
        const a = x - ox, b = y - oy;
        return a === 0 || a === 6 || b === 0 || b === 6 || (a >= 2 && a <= 4 && b >= 2 && b <= 4);
      }
      let rects = "";
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        let on;
        if (finder(x, y)) on = inFinder(x, y, x < 7 ? 0 : N - 7, y < 7 ? 0 : N - 7);
        else if (x === 7 || y === 7 || x === N - 8 && y < 8 || y === N - 8 && x < 8) on = false; // the white ring of each corner
        else on = rnd();
        if (on) rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
      }
      this.setAttribute("role", "img");
      this.setAttribute("aria-label", this.getAttribute("label") || code);
      this.innerHTML = '<svg viewBox="-2 -2 ' + (N + 4) + " " + (N + 4) + '" shape-rendering="crispEdges" aria-hidden="true"><rect x="-2" y="-2" width="' + (N + 4) + '" height="' + (N + 4) + '" fill="#fff"/><g fill="#000">' + rects + "</g></svg>";
    }
  }

  customElements.define("qr-code", QrCode);
})();

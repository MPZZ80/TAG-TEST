/*
 * Component: <payment-method>
 * Defined in: SPEC-01 (Account and first opening)
 * Used by: SPEC-01, in <account-entry> after registration, and in <setup-flow> (step Payment) to add one later
 * Reads: `DATA.payments` once set up (attribute `show-held`); attribute `holder`, the name just registered; attribute `inline`,
 *   when the flow around it has its own button to go on (registration); `DATA.ui_text.payment`
 *   `paypal`, to offer PayPal beside the card (not used for now: a card only, Marco, 2026-12-13)
 * Reacts to: choosing a card or PayPal (with `paypal`); "Save the card" (the card details, empty to start: whoever wants
 *   fills them, Marco, 2026-12-13; each checked, its error under it); "Log in with
 *   PayPal" (a fake login); with `inline`, neither button: the flow calls `.add()`; each sends "payment-add" with the way
 *   to pay, shown, not kept
 */
(function () {
  const P = Proto, Y = P.T.payment;

  // <payment-method>: a payment method, a card or PayPal, entered with fake data; it can be skipped by whoever holds it.
  class PaymentMethod extends HTMLElement {
    connectedCallback() {
      const self = this;
      if (this.hasAttribute("show-held") && P.profile.payments.length) {
        this.appendChild(P.el("h3", "", Y.held));
        const ul = this.appendChild(P.el("ul", "list"));
        P.profile.payments.forEach(function (m) { ul.appendChild(P.el("li", "", m.name + (m.first ? " · " + Y.first : ""))); });
      }
      // For now a card only (Marco, 2026-12-13); the choice of a card or PayPal is kept, with the attribute `paypal`.
      const both = this.hasAttribute("paypal");
      const kinds = { card: { checked: true }, paypal: { checked: false } };
      if (!both) this.appendChild(P.el("h3", "", Y.card));
      const box = both ? this.appendChild(P.el("fieldset", "payment-kind")) : null;
      if (both) box.appendChild(P.el("legend", "", Y.add));
      (both ? ["card", "paypal"] : []).forEach(function (k) {
        const l = box.appendChild(P.el("p")).appendChild(P.el("label"));
        const r = l.appendChild(P.el("input"));
        r.type = "radio"; r.name = "payment-kind"; r.value = k; r.checked = k === "card";
        l.appendChild(document.createTextNode(" " + Y[k]));
        kinds[k] = r;
        r.addEventListener("change", show);
      });
      // A card: empty, filled by whoever wants to (Marco, 2026-12-13; prefilled with a test number until then). Any
      // number that looks like a card is taken: nothing is charged.
      const card = this.appendChild(P.el("div", "payment-card"));
      function field(label, value, attrs, into) {
        const l = (into || card).appendChild(P.el("p")).appendChild(P.el("label", "", label + " "));
        const i = l.appendChild(P.el("input"));
        i.value = value;
        Object.keys(attrs || {}).forEach(function (a) { i.setAttribute(a, attrs[a]); });
        return i;
      }
      const holder = field(Y.holder, "", { autocomplete: "cc-name" });
      const number = field(Y.number, "", { inputmode: "numeric", autocomplete: "cc-number", placeholder: "1234 5678 9012 3456" });
      // Expiry and security code side by side, on one row (Marco, 2026-12-02).
      const row = card.appendChild(P.el("div", "payment-row"));
      const expiry = field(Y.expiry, "", { autocomplete: "cc-exp", placeholder: "MM/YY" }, row);
      const cvc = field(Y.cvc, "", { inputmode: "numeric", autocomplete: "cc-csc", placeholder: "123" }, row);
      const inline = this.hasAttribute("inline");
      const saveCard = P.el("button", "button", Y.save_card);
      saveCard.type = "button";
      if (!inline) card.appendChild(saveCard);
      // PayPal: a fake login that comes back connected.
      const paypal = this.appendChild(P.el("div", "payment-paypal"));
      const login = P.el("button", "button", Y.paypal_login);
      login.type = "button";
      paypal.appendChild(inline ? P.el("p", "", Y.paypal_note) : login);
      // With `inline`, the flow's own button ("Proceed") saves the card or logs in with PayPal (Marco, 2026-12-02).
      this.add = function () { (kinds.card.checked ? saveCard : login).click(); };
      const status = this.appendChild(P.el("p", "notice"));
      status.setAttribute("role", "status");
      status.hidden = true;
      function done(m) {
        status.hidden = false;
        status.textContent = P.fill(Y.added, { name: m.name });
        self.dispatchEvent(new CustomEvent("payment-add", { bubbles: true, detail: m }));
      }
      // Each field checked on Save (or Proceed): its error right under it, tied to it, gone when it is typed again.
      let errs = 0;
      function mark(i, text) {
        const at = i.closest("p"), old = at.querySelector(".field-error"); // in the field's own paragraph: the row of two stays a row
        if (old) old.remove();
        i.removeAttribute("aria-invalid"); i.removeAttribute("aria-describedby");
        if (!text) return false;
        const e = P.el("p", "field-error", text);
        e.id = "pay-error-" + (++errs);
        at.appendChild(e);
        i.setAttribute("aria-invalid", "true"); i.setAttribute("aria-describedby", e.id);
        i.addEventListener("input", function () { mark(i, ""); }, { once: true });
        return true;
      }
      function valid() {
        const n = number.value.replace(/\D/g, ""), x = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry.value.trim()), c = /^\d{3,4}$/.test(cvc.value.trim());
        const bad = [
          mark(holder, holder.value.trim() ? "" : Y.need_holder) && holder,
          mark(number, n.length >= 13 && n.length <= 19 ? "" : Y.need_number) && number,
          mark(expiry, x ? "" : Y.need_expiry) && expiry,
          mark(cvc, c ? "" : Y.need_cvc) && cvc
        ].filter(Boolean);
        if (bad.length) bad[0].focus();
        return !bad.length;
      }
      saveCard.addEventListener("click", function () {
        if (!valid()) return;
        const last = number.value.replace(/\D/g, "").slice(-4);
        done({ kind: "card", name: P.fill(Y.card_name, { last: last, expiry: expiry.value, holder: holder.value }) });
      });
      login.addEventListener("click", function () { done({ kind: "paypal", name: Y.paypal_name }); });
      function show() { card.hidden = !kinds.card.checked; paypal.hidden = !kinds.paypal.checked; }
      show();
    }
  }

  customElements.define("payment-method", PaymentMethod);
})();

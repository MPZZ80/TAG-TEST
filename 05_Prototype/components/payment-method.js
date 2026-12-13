/*
 * Component: <payment-method>
 * Defined in: SPEC-01 (Account and first opening)
 * Used by: SPEC-01, in <account-entry> after registration, and in <setup-flow> (step Payment) to add one later
 * Reads: `DATA.payments` once set up (attribute `show-held`); attribute `holder`, the name just registered; attribute `inline`,
 *   when the flow around it has its own button to go on (registration); `DATA.ui_text.payment`
 *   `paypal`, to offer PayPal beside the card (not used for now: a card only, Marco, 2026-12-13)
 * Reacts to: choosing a card or PayPal (with `paypal`); "Save the card" (fake card details, prefilled with a test number); "Log in with
 *   PayPal" (a fake login); with `inline`, neither button: the flow calls `.add()`; each sends "payment-add" with the way
 *   to pay, shown, not kept
 */
(function () {
  const P = Proto, Y = P.T.payment;

  // <payment-method>: a way to pay, a card or PayPal, entered with fake data; it can be skipped by whoever holds it.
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
      // A card: fake details, prefilled with a test number so that the prototype can be clicked through.
      const card = this.appendChild(P.el("div", "payment-card"));
      function field(label, value, attrs, into) {
        const l = (into || card).appendChild(P.el("p")).appendChild(P.el("label", "", label + " "));
        const i = l.appendChild(P.el("input"));
        i.value = value;
        Object.keys(attrs || {}).forEach(function (a) { i.setAttribute(a, attrs[a]); });
        return i;
      }
      const holder = field(Y.holder, this.getAttribute("holder") || (P.scenario.setup ? DATA.profile.account.first_name + " " + DATA.profile.account.last_name : ""), { autocomplete: "cc-name" });
      const number = field(Y.number, "4242 4242 4242 4242", { inputmode: "numeric", autocomplete: "cc-number" });
      // Expiry and security code side by side, on one row (Marco, 2026-12-02).
      const row = card.appendChild(P.el("div", "payment-row"));
      const expiry = field(Y.expiry, "08/29", { autocomplete: "cc-exp", placeholder: "MM/YY" }, row);
      field(Y.cvc, "123", { inputmode: "numeric", autocomplete: "cc-csc" }, row);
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
      saveCard.addEventListener("click", function () {
        const last = number.value.replace(/\D/g, "").slice(-4) || "4242";
        done({ kind: "card", name: P.fill(Y.card_name, { last: last, expiry: expiry.value, holder: holder.value }) });
      });
      login.addEventListener("click", function () { done({ kind: "paypal", name: Y.paypal_name }); });
      function show() { card.hidden = !kinds.card.checked; paypal.hidden = !kinds.paypal.checked; }
      show();
    }
  }

  customElements.define("payment-method", PaymentMethod);
})();

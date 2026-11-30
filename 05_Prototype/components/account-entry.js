/*
 * Component: <account-entry>
 * Defined in: SPEC-01 (Account and first opening)
 * Used by: SPEC-01, on the welcome page (welcome.html), after the splash
 * Reads: `DATA.profile.account` (the mock commuter, for logging in); holds <payment-method>
 * Reacts to: "Create an account" and "Log in"; the registration form (first name, last name, email, password, terms),
 *   then the position (Allow, or Not now and once more what is lost), the channels for news, the way to pay, saved or
 *   skipped, then the set-up (setup.html?from=account, nothing set up); logging in opens Today with the
 *   mock commuter. What is typed is shown, not kept
 */
(function () {
  const P = Proto, A = P.T.account;

  // <account-entry>: log in or register; after registering, a way to pay (or later), then the set-up of doors and trips.
  class AccountEntry extends HTMLElement {
    connectedCallback() {
      const acc = DATA.profile.account;
      const card = this.appendChild(P.el("section", "card"));
      function step(title, intro) {
        card.textContent = "";
        const h = card.appendChild(P.el("h2", "", title));
        h.setAttribute("tabindex", "-1");
        if (intro) card.appendChild(P.el("p", "muted", intro));
        h.focus();
      }
      function input(label, type, value, auto) {
        const l = card.appendChild(P.el("p")).appendChild(P.el("label", "", label + " "));
        const i = l.appendChild(P.el("input"));
        i.type = type; i.value = value || ""; i.required = true;
        if (auto) i.autocomplete = auto;
        return i;
      }
      function button(text, cls, fn) { const b = card.appendChild(P.el("button", cls, text)); b.type = "button"; b.addEventListener("click", fn); return b; }
      const error = function () { const e = card.appendChild(P.el("p", "notice")); e.setAttribute("role", "alert"); e.hidden = true; return e; };

      function welcome() {
        card.textContent = "";
        card.appendChild(P.el("h2", "", A.welcome_title));
        card.appendChild(P.el("p", "", A.welcome_text));
        const row = card.appendChild(P.el("div", "actions"));
        const reg = row.appendChild(P.el("button", "button", A.register)); reg.type = "button"; reg.addEventListener("click", register);
        const log = row.appendChild(P.el("button", "", A.login)); log.type = "button"; log.addEventListener("click", login);
      }
      function login() {
        step(A.login_title);
        const email = input(A.email, "email", acc.email, "email");
        input(A.password, "password", "commute2026", "current-password");
        const e = error();
        button(A.login, "button", function () {
          if (!/.+@.+\..+/.test(email.value)) { e.hidden = false; e.textContent = A.email_invalid; return; }
          location.href = P.href("today.html", { scenario: "on_time" }); // the mock commuter, set up (shown, not checked)
        });
        button(A.back, "", welcome);
      }
      function register() {
        step(A.register_title, A.register_intro);
        const fields = [input(A.first_name, "text", "", "given-name"), input(A.last_name, "text", "", "family-name"),
          input(A.email, "email", "", "email"), input(A.password, "password", "", "new-password")];
        card.appendChild(P.el("p", "meta", A.password_hint));
        const terms = card.appendChild(P.el("p")).appendChild(P.el("label"));
        const ok = terms.appendChild(P.el("input")); ok.type = "checkbox";
        terms.appendChild(document.createTextNode(" " + A.terms));
        const e = error();
        button(A.create, "button", function () {
          const missing = fields.some(function (f) { return !f.value.trim(); });
          const why = missing ? A.missing : !/.+@.+\..+/.test(fields[2].value) ? A.email_invalid
            : fields[3].value.length < 8 ? A.password_hint : !ok.checked ? A.terms_needed : "";
          if (why) { e.hidden = false; e.textContent = why; return; }
          position(fields[0].value.trim(), fields[1].value.trim());
        });
        button(A.back, "", welcome);
      }
      // After the details: the position, asked with what it is for; if not now, once more what is lost; never forced.
      function position(name, surname) {
        step(A.position_title, A.position_text);
        button(A.allow, "button", function () { notify(name, surname, true); });
        button(A.not_now, "", function () {
          step(A.position_why_title, A.position_why_text);
          card.appendChild(P.el("p", "meta", A.position_why_more));
          button(A.allow, "button", function () { notify(name, surname, true); });
          button(A.continue_without, "", function () { notify(name, surname, false); });
        });
      }
      // Then the channels on which news may reach the commuter when the app is closed; none is on until chosen.
      function notify(name, surname, on) {
        step(A.notify_title, A.notify_text);
        if (on) card.appendChild(P.el("p", "meta", A.position_on));
        P.T.setup.channel_list.forEach(function (c) {
          const l = card.appendChild(P.el("p")).appendChild(P.el("label"));
          const i = l.appendChild(P.el("input")); i.type = "checkbox"; i.value = c;
          l.appendChild(document.createTextNode(" " + c));
        });
        card.appendChild(P.el("p", "meta", A.notify_none));
        button(A.next, "button", function () { pay(name, surname); });
      }
      // After registering: a way to pay, now or later (Marco, 2026-11-30); then the set-up from its first step.
      function pay(name, surname) {
        step(P.fill(A.pay_title, { name: name }), A.pay_intro);
        const pm = document.createElement("payment-method");
        pm.setAttribute("holder", name + " " + surname);
        card.appendChild(pm);
        const next = P.href("setup.html", { scenario: "none", from: "account" });
        pm.addEventListener("payment-add", function () {
          const go = card.appendChild(P.el("p")).appendChild(P.el("a", "button", A.continue_setup));
          go.href = next;
          go.focus();
        }, { once: true });
        const skip = card.appendChild(P.el("p")).appendChild(P.el("a", "", A.skip_pay));
        skip.href = next;
      }
      welcome();
    }
  }

  customElements.define("account-entry", AccountEntry);
})();

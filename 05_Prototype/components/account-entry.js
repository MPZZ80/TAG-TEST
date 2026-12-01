/*
 * Component: <account-entry>
 * Defined in: SPEC-01 (Account and first opening)
 * Used by: SPEC-01, on welcome.html, after "Create an account" or "Log in" on the splash (?step=register, ?step=login)
 * Reads: `DATA.profile.account` (the mock commuter, for logging in); holds <payment-method>
 * Reacts to: the step chosen on the splash; "Back", which returns to the splash; the registration form (first name, last name, email,
 *   a PIN of 6 digits typed twice, terms),
 *   then the position (Allow, or Not now and once more what is lost), the channels for news, the way to pay, saved or
 *   skipped, then the set-up (setup.html?from=account, nothing set up); logging in opens Today with the
 *   mock commuter. What is typed is shown, not kept
 */
(function () {
  const P = Proto, A = P.T.account;

  // <account-entry>: log in or register, as chosen on the splash; after registering, a way to pay (or later), then the set-up of doors and trips.
  class AccountEntry extends HTMLElement {
    connectedCallback() {
      const acc = DATA.profile.account;
      const card = this.appendChild(P.el("section", "account"));
      // n: the step of the registration (1 to 4); its stepper, then "Step n / 4" and its name in small type in place of a
      // title, then the step's own question, if any (Marco, 2026-12-01). Without n (Log in), a plain title.
      function step(title, intro, n) {
        card.textContent = "";
        let h;
        if (n) {
          const bar = card.appendChild(P.el("ol", "stepper"));
          bar.setAttribute("aria-hidden", "true"); // the label below says the same in words
          A.steps.forEach(function (s, i) { bar.appendChild(P.el("li", i < n ? "stepper-done" : "")); });
          h = card.appendChild(P.el("h2", "stepper-label", P.fill(A.step_of, { n: n, total: A.steps.length, name: A.steps[n - 1] })));
          if (title) card.appendChild(P.el("h3", "", title));
        } else h = card.appendChild(P.el("h2", "", title));
        h.setAttribute("tabindex", "-1");
        if (intro) card.appendChild(P.el("p", "muted", intro));
        h.focus();
      }
      // The last group of fields, or of buttons, on the card, or a new one (16px between components, Style.md).
      function group(cls) { const last = card.lastElementChild; return last && last.className === cls ? last : card.appendChild(P.el("div", cls)); }
      function input(label, type, value, auto) {
        const l = group("fields").appendChild(P.el("label", "", label));
        const i = l.appendChild(P.el("input"));
        i.type = type; i.value = value || ""; i.required = true;
        if (auto) i.autocomplete = auto;
        return i;
      }
      // A PIN of 6 digits, in place of a password (Marco, 2026-12-01).
      function pin(label, value, auto) {
        const i = input(label, "password", value, auto);
        i.inputMode = "numeric"; i.maxLength = 6; i.pattern = "[0-9]{6}";
        return i;
      }
      function button(text, cls, fn) { const b = group("actions").appendChild(P.el("button", cls, text)); b.type = "button"; b.addEventListener("click", fn); return b; }
      const error = function () { const e = card.appendChild(P.el("p", "notice")); e.setAttribute("role", "alert"); e.hidden = true; return e; };

      // Back to the splash, where the two ways on are (Marco, 2026-12-01).
      function welcome() { location.href = P.href("splash.html"); }
      function login() {
        step(A.login_title);
        const email = input(A.email, "email", acc.email, "email");
        const code = pin(A.pin, "246810", "current-password");
        const e = error();
        button(A.back, "", welcome); // Back on the left (Marco, 2026-12-01)
        button(A.login, "button", function () {
          const why = !/.+@.+\..+/.test(email.value) ? A.email_invalid : !/^[0-9]{6}$/.test(code.value) ? A.pin_invalid : "";
          if (why) { e.hidden = false; e.textContent = why; return; }
          location.href = P.href("today.html", { scenario: "on_time" }); // the mock commuter, set up (shown, not checked)
        });
      }
      function register() {
        step(null, null, 1);
        const fields = [input(A.first_name, "text", "", "given-name"), input(A.last_name, "text", "", "family-name"),
          input(A.email, "email", "", "email"), pin(A.pin, "", "new-password"), pin(A.pin_again, "", "new-password")];
        // The checkbox on the left of its text.
        const terms = group("fields").appendChild(P.el("label", "check"));
        const ok = terms.appendChild(P.el("input")); ok.type = "checkbox";
        terms.appendChild(P.el("span", "", A.terms));
        const e = error();
        button(A.back, "", welcome); // Back on the left (Marco, 2026-12-01)
        button(A.create, "button", function () {
          const missing = fields.some(function (f) { return !f.value.trim(); });
          const why = missing ? A.missing : !/.+@.+\..+/.test(fields[2].value) ? A.email_invalid
            : !/^[0-9]{6}$/.test(fields[3].value) ? A.pin_invalid : fields[4].value !== fields[3].value ? A.pin_mismatch
            : !ok.checked ? A.terms_needed : "";
          if (why) { e.hidden = false; e.textContent = why; return; }
          position(fields[0].value.trim(), fields[1].value.trim());
        });
      }
      // After the details: the position, asked with what it is for; if not now, once more what is lost; never forced.
      function position(name, surname) {
        step(A.position_title, A.position_text, 2);
        button(A.allow, "button", function () { notify(name, surname, true); });
        button(A.not_now, "", function () {
          step(A.position_why_title, A.position_why_text, 2);
          card.appendChild(P.el("p", "meta", A.position_why_more));
          button(A.allow, "button", function () { notify(name, surname, true); });
          button(A.continue_without, "", function () { notify(name, surname, false); });
        });
      }
      // Then the channels on which news may reach the commuter when the app is closed; none is on until chosen.
      function notify(name, surname, on) {
        step(A.notify_title, A.notify_text, 3);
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
        step(P.fill(A.pay_title, { name: name }), A.pay_intro, 4);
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
      if (P.params.get("step") === "login") login(); else register();
    }
  }

  customElements.define("account-entry", AccountEntry);
})();

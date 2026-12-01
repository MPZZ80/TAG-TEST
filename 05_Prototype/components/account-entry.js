/*
 * Component: <account-entry>
 * Defined in: SPEC-01 (Account and first opening)
 * Used by: SPEC-01, on welcome.html, after "Create an account" or "Log in" on the splash (?step=register, ?step=login)
 * Reads: `DATA.profile.account` (the mock commuter, for logging in); holds <payment-method> and <pin-field>
 * Reacts to: the step chosen on the splash; "Back", which returns to the splash or to the screen before; the registration
 *   in five steps: the details (first name, last name, email, terms), the position (Allow, or Not now and once more what
 *   is lost), the channels for news, the way to pay, saved or skipped, the PIN chosen and then confirmed on a second
 *   screen; then the set-up (setup.html?from=account, nothing set up); logging in opens Today with the
 *   mock commuter. What is typed is shown, not kept
 */
(function () {
  const P = Proto, A = P.T.account;

  // <account-entry>: log in or register, as chosen on the splash; after registering, a way to pay (or later), then the set-up of doors and trips.
  class AccountEntry extends HTMLElement {
    connectedCallback() {
      const acc = DATA.profile.account;
      const card = this.appendChild(P.el("section", "account"));
      // n: the step of the registration (1 to 5); the title "Create an account", its stepper, then "Step n / 5" and its name
      // in small type, then the step's own question, if any (Marco, 2026-12-01). Without n (Log in), a plain title.
      function step(title, intro, n) {
        card.textContent = "";
        let h;
        if (n) {
          card.appendChild(P.el("h1", "account-title", A.register_title));
          const bar = card.appendChild(P.el("ol", "stepper"));
          bar.setAttribute("aria-hidden", "true"); // the label below says the same in words
          A.steps.forEach(function (s, i) { bar.appendChild(P.el("li", i < n ? "stepper-done" : "")); });
          h = card.appendChild(P.el("h2", "stepper-label", P.fill(A.step_of, { n: n, total: A.steps.length, name: A.steps[n - 1] })));
          if (title) card.appendChild(P.el("h3", "", title));
        } else h = card.appendChild(P.el("h1", "account-title", title));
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
      // A PIN of 6 characters, letters, numbers or symbols, one box each (<pin-field>, Marco, 2026-12-01).
      function pin(label, value, auto) {
        const f = document.createElement("pin-field");
        f.setAttribute("label", label);
        f.setAttribute("autocomplete", auto || "new-password");
        if (value) f.value = value;
        return group("fields").appendChild(f);
      }
      const PIN_OK = /^.{6}$/u;
      // The buttons go at the bottom of the screen (Marco, 2026-12-01): a full-width secondary choice, if any, then the row of
      // Back and the button that goes on.
      function bottom() {
        return card.querySelector(".account-bottom") || card.appendChild(P.el("div", "account-bottom")).appendChild(P.el("div", "actions")).parentNode;
      }
      function make(text, cls, fn) { const b = P.el("button", cls, text); b.type = "button"; b.addEventListener("click", fn); return b; }
      function button(text, cls, fn) { return bottom().lastElementChild.appendChild(make(text, cls, fn)); }
      function secondary(text, fn) { const box = bottom(); return box.insertBefore(make(text, "account-secondary", fn), box.lastElementChild); }
      // Back: a tertiary button, the arrow and the word, with no outline, on the left (Marco, 2026-12-01).
      function back(fn) {
        const b = button(A.back, "button-tertiary", fn);
        const arrow = P.el("span", "back-arrow", "←");
        arrow.setAttribute("aria-hidden", "true");
        b.insertBefore(arrow, b.firstChild);
        return b;
      }
      // An error goes right under its field, in small red type (Marco, 2026-12-02), tied to the field (aria-describedby,
      // aria-invalid) so that a screen reader reads it when the field takes the focus; it goes when the field changes.
      let errors = 0;
      function control(field) { return field.input || field; }
      function host(field) { return field.input ? field : field.closest("label"); }
      function clear(field) {
        const c = control(field), next = host(field).nextElementSibling;
        if (next && next.classList.contains("field-error")) next.remove();
        c.removeAttribute("aria-invalid"); c.removeAttribute("aria-describedby");
      }
      function mark(field, text) {
        clear(field);
        const c = control(field), p = P.el("p", "field-error", text);
        p.id = "field-error-" + (++errors);
        host(field).after(p);
        c.setAttribute("aria-invalid", "true"); c.setAttribute("aria-describedby", p.id);
        c.addEventListener(c.type === "checkbox" ? "change" : "input", function () { clear(field); }, { once: true });
      }
      // checks: [field, error or ""]; every error shown at once, the focus on the first field at fault. True if none.
      function check(checks) {
        let first = null;
        checks.forEach(function (k) { if (k[1]) { mark(k[0], k[1]); first = first || k[0]; } else clear(k[0]); });
        if (first) { first.focus(); return false; }
        return true;
      }
      // The email: empty, or not in the form mail@domain.
      const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      function emailError(i) { return !i.value.trim() ? A.field_missing : !EMAIL_OK.test(i.value.trim()) ? A.email_invalid : ""; }
      // Checked also when the commuter leaves the field, once something is typed.
      function watchEmail(i) { i.addEventListener("blur", function () { if (i.value.trim() && emailError(i)) mark(i, emailError(i)); }); }

      // Back to the splash, where the two ways on are (Marco, 2026-12-01).
      function welcome() { location.href = P.href("splash.html"); }
      function login() {
        step(A.login_title);
        const email = input(A.email, "email", acc.email, "email");
        const code = pin(A.pin, "Tr4in!", "current-password");
        watchEmail(email);
        back(welcome);
        button(A.login, "button", function () {
          if (!check([[email, emailError(email)], [code, PIN_OK.test(code.value) ? "" : A.pin_invalid]])) return;
          location.href = P.href("today.html", { scenario: "on_time" }); // the mock commuter, set up (shown, not checked)
        });
      }
      function register() {
        step(null, null, 1);
        const fields = [input(A.first_name, "text", "", "given-name"), input(A.last_name, "text", "", "family-name"),
          input(A.email, "email", "", "email")];
        // The checkbox on the left of its text.
        const terms = group("fields").appendChild(P.el("label", "check"));
        const ok = terms.appendChild(P.el("input")); ok.type = "checkbox";
        terms.appendChild(P.el("span", "", A.terms));
        watchEmail(fields[2]);
        back(welcome);
        button(A.proceed, "button", function () {
          const filled = function (f) { return f.value.trim() ? "" : A.field_missing; };
          if (!check([[fields[0], filled(fields[0])], [fields[1], filled(fields[1])], [fields[2], emailError(fields[2])],
            [ok, ok.checked ? "" : A.terms_needed]])) return;
          position(fields[0].value.trim(), fields[1].value.trim());
        });
      }
      // After the details: the position, asked with what it is for; if not now, once more what is lost; never forced.
      function position(name, surname) {
        step(A.position_title, A.position_text, 2);
        secondary(A.not_now, function () {
          step(A.position_why_title, A.position_why_text, 2);
          card.appendChild(P.el("p", "meta", A.position_why_more));
          secondary(A.continue_without, function () { notify(name, surname, false); });
          back(function () { position(name, surname); });
          button(A.allow, "button", function () { notify(name, surname, true); });
        });
        back(register);
        button(A.allow, "button", function () { notify(name, surname, true); });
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
        back(function () { position(name, surname); });
        button(A.proceed, "button", function () { pay(name, surname, on); });
      }
      // A way to pay, now or later (Marco, 2026-11-30); then the PIN.
      function pay(name, surname, on) {
        step(P.fill(A.pay_title, { name: name }), A.pay_intro, 4);
        const pm = document.createElement("payment-method");
        pm.setAttribute("holder", name + " " + surname);
        card.appendChild(pm);
        const toPin = function () { choosePin(null, function () { pay(name, surname, on); }); };
        pm.addEventListener("payment-add", function () { button(A.proceed, "button", toPin).focus(); }, { once: true });
        card.appendChild(P.el("p")).appendChild(make(A.skip_pay, "button-tertiary", toPin));
        back(function () { notify(name, surname, on); });
      }
      // Step 5, on two screens: the PIN chosen, then typed again to confirm it; then the set-up (Marco, 2026-12-01).
      // toPay: Back, to the way to pay.
      function choosePin(first, toPay) {
        step(A.pin_title, A.pin_intro, 5);
        const code = pin(A.pin);
        if (first) code.value = first;
        back(toPay);
        button(A.proceed, "button", function () {
          if (!check([[code, PIN_OK.test(code.value) ? "" : A.pin_invalid]])) return;
          confirmPin(code.value, toPay);
        });
      }
      function confirmPin(first, toPay) {
        step(A.pin_again_title, A.pin_again_intro, 5);
        const code = pin(A.pin_again);
        back(function () { choosePin(first, toPay); });
        button(A.proceed, "button", function () {
          if (!check([[code, code.value === first ? "" : A.pin_mismatch]])) return;
          location.href = P.href("setup.html", { scenario: "none", from: "account" });
        });
      }
      if (P.params.get("step") === "login") login(); else register();
    }
  }

  customElements.define("account-entry", AccountEntry);
})();

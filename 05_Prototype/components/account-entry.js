/*
 * Component: <account-entry>
 * Defined in: SPEC-01 (Account and first opening)
 * Used by: SPEC-01, on welcome.html, after "Create an account" or "Log in" on the splash (?step=register, ?step=login)
 * Reads: `DATA.profile.account` (the mock commuter, for logging in), `DATA.legal` (the titles of the two texts accepted);
 *   holds <payment-method>, <pin-field>, <confirm-choice> and <legal-page>
 * Reacts to: the step chosen on the splash or on <flow-nav> (?step=, kept in the address at every step, with a "flow-step" event); "Back", which returns to the splash or to the screen before, with what
 *   was entered still there; the registration in nine steps: the details (first name, last name, email, terms, with links to the Terms of Use and the Privacy Notice; Proceed
 *   looks off until all are filled), the position (Allow, or Not now: what is lost, in a dialog, <confirm-choice>),
 *   preferences, getting around, favourite addresses (<place-field>), the channels for news, the payment method, saved or
 *   skipped, the recap of name and email, the PIN chosen and then confirmed; then Today, nothing set up. What is entered
 *   is kept in this browser (Proto.saveRegistration) and shown by the other pages; logging in opens the mock commuter
 */
(function () {
  const P = Proto, A = P.T.account, S = P.T.setup, TD = P.T.today;

  // <account-entry>: log in or register, as chosen on the splash; after registering, a payment method (or later), then the set-up of doors and trips.
  class AccountEntry extends HTMLElement {
    connectedCallback() {
      const acc = DATA.profile.account;
      const card = this.appendChild(P.el("section", "account"));
      // n: the step of the registration (1 to 9); the title "Create an account", its stepper, then "Step n / 9" and its name
      // in small type, then the step's own question, if any (Marco, 2026-12-01). Without n (Log in), a plain title.
      const KEYS = ["register", "position", "prefs", "access", "doors", "notify", "pay", "recap", "pin"];
      // The test has no payment step (Marco, 2026-12-14): the steps shown and their names, without it.
      const SHOWN = P.test ? KEYS.filter(function (k) { return k !== "pay"; }) : KEYS;
      const NAMES = A.steps.filter(function (s, i) { return SHOWN.indexOf(KEYS[i]) !== -1; });
      // ?edit=<step>: one step of the registration opened from Profile, to change what it holds (Marco, 2026-12-13): it
      // starts from the profile, its Back goes to Profile, its button that goes on is "Save", which keeps it and goes back.
      const edit = KEYS.indexOf(P.params.get("edit")) !== -1 && P.params.get("edit") !== "recap" ? P.params.get("edit") : null;
      // From Profile, the title is the name of its card (Marco, 2026-12-14).
      const PF = P.T.profile, EDIT_TITLE = { register: PF.account, position: PF.position, prefs: PF.means, access: PF.means, doors: PF.doors, notify: PF.notify, pay: PF.payment, pin: PF.pin };
      function step(title, intro, n) {
        card.textContent = "";
        // The step in the address and to <flow-nav>, the bar for testing outside the frame (Marco, 2026-12-09).
        const key = !n ? "login" : title === A.pin_again_title ? "confirm" : KEYS[n - 1];
        if (!edit) history.replaceState(null, "", P.href("welcome.html", { step: key }));
        document.dispatchEvent(new CustomEvent("flow-step", { detail: key }));
        let h;
        if (edit) {
          // Opened from Profile: the same screen, with no "Create an account" and no stepper; the name of the step as
          // its title, then the step's own question, if any (Marco, 2026-12-13).
          h = card.appendChild(P.el("h1", "account-title", title === A.pin_again_title ? title : fromBook ? TD.book_no_pay : EDIT_TITLE[edit]));
          if (title && title !== A.pin_again_title) card.appendChild(P.el("h2", "account-question", title)); // looks as the h3 of the registration
        } else if (n) {
          card.appendChild(P.el("h1", "account-title", A.register_title));
          const bar = card.appendChild(P.el("ol", "stepper"));
          bar.setAttribute("aria-hidden", "true"); // the label below says the same in words
          const d = SHOWN.indexOf(KEYS[n - 1]) + 1; // the number shown, without the steps left out
          NAMES.forEach(function (s, i) { bar.appendChild(P.el("li", i < d ? "stepper-done" : "")); });
          h = card.appendChild(P.el("h2", "stepper-label", P.fill(A.step_of, { n: d, total: NAMES.length, name: NAMES[d - 1] })));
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
      // The buttons go at the bottom of the screen, pinned as a bar (Marco, 2026-12-01): a full-width secondary choice, if
      // any, above the button that goes on, as wide (Marco, 2026-12-12).
      function bottom() {
        return card.querySelector(".account-bottom") || card.appendChild(P.el("div", "account-bottom")).appendChild(P.el("div", "actions")).parentNode;
      }
      function make(text, cls, fn) { const b = P.el("button", cls, text); b.type = "button"; b.addEventListener("click", fn); return b; }
      // From Profile "Proceed" is "Save", unless the step has a screen after it (`more`: the PIN typed again).
      function button(text, cls, fn, more) { return bottom().lastElementChild.appendChild(make(edit && !more && text === A.proceed ? S.save : text, cls, fn)); }
      function secondary(text, fn) { const box = bottom(); return box.insertBefore(make(text, "account-secondary", fn), box.lastElementChild); }
      // Back: "← Back to <the step before>", on a row of its own at the top, above the title "Create an account"
      // (Marco, 2026-12-13; Style.md "Back"). `to`: the number of the step before (0 for the first), or the start.
      function back(fn, to) {
        // From Profile, the first screen goes back to Profile (the second screen of the PIN goes back to the first).
        const home = edit && fn !== choosePin;
        const b = make(home ? (fromBook ? TD.back_booking : P.fill(S.back_to, { name: P.T.profile.title })) : to === undefined ? A.back_start : P.fill(S.back_to, { name: A.steps[to] }),
          "button-tertiary back", home ? toProfile : fn);
        const arrow = P.el("span", "back-arrow", "←");
        arrow.setAttribute("aria-hidden", "true");
        b.insertBefore(arrow, b.firstChild);
        card.querySelector(".account-title").before(b);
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
      // live: the error appears while the focus is elsewhere (on leaving the field), so it is announced as it appears (WCAG 4.1.3,
      // A11Y-59); on Proceed the focus goes to the field, which reads it through aria-describedby.
      function mark(field, text, live) {
        clear(field);
        const c = control(field), p = P.el("p", "field-error", text);
        p.id = "field-error-" + (++errors);
        if (live) p.setAttribute("role", "alert");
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
      // A field is checked also when the commuter leaves it, but only for a value typed wrong: an empty field is said on
      // Proceed, not while the commuter tabs through or goes back (Accessibility report, Doubt 29, Marco 2026-12-02).
      function watch(i, err) { i.addEventListener("blur", function () { if (i.value.trim() && err(i)) mark(i, err(i), true); }); }

      // Back to the splash, where the two ways on are (Marco, 2026-12-01).
      function welcome() { location.href = P.href("splash.html"); }
      function login() {
        step(A.login_title);
        // Empty in the test, which has no account to log in to (Marco, 2026-12-14); "← Back" goes to the splash.
        const email = input(A.email, "email", P.test ? "" : acc.email, "email");
        const code = pin(A.pin, P.test ? "" : "Tr4in!", "current-password");
        watch(email, emailError);
        back(welcome);
        button(A.login, "button", function () {
          if (!check([[email, emailError(email)], [code, PIN_OK.test(code.value) ? "" : A.pin_invalid]])) return;
          if (P.test) { mark(email, A.no_account); email.focus(); return; } // no account yet: create one
          location.href = P.href("today.html", { scenario: "on_time" }); // the mock commuter, set up (shown, not checked)
        });
      }
      // What the commuter enters, kept while they go back and forth between the steps (Marco, 2026-12-02), and from one
      // screen to the next even when the page is opened again (Marco, 2026-12-13): a draft for the visit
      // (sessionStorage), the PIN left out; gone once registered or when the registration starts again.
      const d = { first: "", last: "", email: "", terms: false, on: false, prefs: { long: [], short: [] }, access: [],
        doors: [],
        channels: [], payment: null, pin: "" };
      const DRAFT = "commute.reg_draft";
      if (!edit) { try { Object.assign(d, JSON.parse(sessionStorage.getItem(DRAFT)) || {}); } catch (e) {} }
      function draft() { if (!edit) { try { sessionStorage.setItem(DRAFT, JSON.stringify(Object.assign({}, d, { pin: "" }))); } catch (e) {} } }
      addEventListener("pagehide", draft);
      document.addEventListener("flow-step", draft);
      if (edit) { // what is set up already, to change
        const pr = P.profile;
        Object.assign(d, { first: pr.account.first_name, last: pr.account.last_name, email: pr.account.email, terms: true, on: !!pr.position,
          prefs: { long: pr.preferences.long.slice(), short: pr.preferences.short.slice() }, access: pr.access.slice(),
          doors: pr.doors.map(function (x) { return { name: x.name, place: x.place }; }), channels: pr.channels.slice(),
          payment: pr.payments[0] ? { name: pr.payments[0].name, kind: pr.payments[0].kind } : null });
      }
      // Opened from the booking (?from=book&way=&dest=, Marco, 2026-12-18): Back and Save return to it.
      const fromBook = edit === "pay" && P.params.get("from") === "book";
      function toProfile() {
        location.href = fromBook ? P.href("book.html", { way: P.params.get("way"), dest: P.params.get("dest") }) : P.href("profile.html");
      }
      // Everything entered, kept in this browser and shown by the other pages; at the end of the registration, then Today
      // with no trip yet (Marco, 2026-12-02); from Profile, then Profile.
      function finish() {
        P.saveRegistration({
          account: { first_name: d.first, last_name: d.last, email: d.email },
          position: d.on, preferences: d.prefs, access: d.access,
          doors: d.doors.filter(function (x) { return x.place; }).map(function (x, i) { return { id: "reg-" + (i + 1), name: x.name || x.place, place: x.place }; }),
          channels: d.channels,
          payments: d.payment ? [{ name: d.payment.name, kind: d.payment.kind, first: true }] : []
        });
        try { sessionStorage.removeItem(DRAFT); } catch (e) {}
        removeEventListener("pagehide", draft);
        if (edit) toProfile(); else location.href = P.href("today.html", { scenario: "none" });
      }
      // The step after this one; from Profile, Save and back.
      function next(fn) { if (edit) finish(); else fn(); }
      function register() {
        step(null, null, 1);
        const fields = [input(A.first_name, "text", d.first, "given-name"), input(A.last_name, "text", d.last, "family-name"),
          input(A.email, "email", d.email, "email")];
        // The checkbox on the left of its text.
        const terms = group("fields").appendChild(P.el("label", "check"));
        terms.hidden = !!edit; // accepted at registration
        const ok = terms.appendChild(P.el("input")); ok.type = "checkbox"; ok.checked = d.terms;
        // "Terms of Use" and "Privacy Notice" are links that open each text, full screen (<legal-page>, Marco, 2026-12-09);
        // a link inside the label opens its text without ticking the box.
        const legal = card.appendChild(document.createElement("legal-page"));
        const text = terms.appendChild(P.el("span"));
        A.terms.split(/(\{\w+\})/).forEach(function (part) {
          const key = part.slice(1, -1);
          if (!DATA.legal[key] || part[0] !== "{") { text.appendChild(document.createTextNode(part)); return; }
          const a = text.appendChild(P.el("a", "", DATA.legal[key].title));
          a.href = "#" + key;
          a.addEventListener("click", function (e) { e.preventDefault(); legal.open(key); });
        });
        const filled = function (f) { return f.value.trim() ? "" : A.field_missing; };
        watch(fields[2], emailError);
        back(welcome);
        const go = button(A.proceed, "button", function () {
          if (!check([[fields[0], filled(fields[0])], [fields[1], filled(fields[1])], [fields[2], emailError(fields[2])],
            [ok, ok.checked ? "" : A.terms_needed]])) return;
          next(position);
        });
        // Proceed looks off until every field is filled and the terms accepted (Marco, 2026-12-02); aria-disabled, not
        // disabled, so that it can still be reached and, pressed, says what is missing (Accessibility report, Doubt 28).
        function keep() {
          d.first = fields[0].value.trim(); d.last = fields[1].value.trim(); d.email = fields[2].value.trim(); d.terms = ok.checked;
          go.setAttribute("aria-disabled", String(!(d.first && d.last && d.email && d.terms)));
        }
        fields.concat(ok).forEach(function (f) { f.addEventListener("input", keep); f.addEventListener("change", keep); });
        keep();
      }
      // After the details: the position, asked with what it is for; if not now, once more what is lost; never forced.
      function position() {
        // From Profile: no question, a switch "Share position" as chosen at registration, the same text, and Save (Marco, 2026-12-14).
        if (edit) {
          step(null, A.position_text, 2);
          const l = group("fields").appendChild(P.el("label", "switch"));
          l.appendChild(P.el("span", "", PF.share_position));
          const sw = l.appendChild(P.el("input"));
          sw.type = "checkbox"; sw.setAttribute("role", "switch"); sw.checked = d.on;
          const state = l.appendChild(P.el("span", "switch-state", d.on ? PF.yes : PF.no));
          state.setAttribute("aria-hidden", "true"); // the switch says on or off itself
          sw.addEventListener("change", function () { state.textContent = sw.checked ? PF.yes : PF.no; });
          back(register, 0);
          button(A.proceed, "button", function () { d.on = sw.checked; if (d.on) P.locate(); finish(); });
          return;
        }
        step(A.position_title, A.position_text, 2);
        // Not now: what is lost without it, once, in a dialog over the step, not a page of its own (Marco, 2026-12-02).
        const dialog = card.appendChild(document.createElement("confirm-choice"));
        secondary(A.not_now, function () {
          dialog.ask(A.position_why_title, A.position_why_text, function () { d.on = true; P.locate(); next(prefs); },
            { note: A.position_why_more, yes: A.allow, no: A.continue_without, onNo: function () { d.on = false; next(prefs); } });
        });
        back(register, 0);
        // Allow: the browser asks for the real position, used on the map for this visit only (Marco, 2026-12-13).
        button(A.allow, "button", function () { d.on = true; P.locate(); next(prefs); });
      }
      // Steps 3 to 5, the first steps of the set-up, asked here after the position (Marco, 2026-12-02): what the commuter
      // prefers to travel by, what makes a route harder, and the favourite addresses. Every one can be left empty.
      function prefs() {
        step(null, S.prefs_intro, 3);
        function group(title, hint, ids, chosen) {
          const box = card.appendChild(P.el("fieldset", "account-group"));
          box.appendChild(P.el("legend", "", title));
          box.appendChild(P.el("p", "meta", hint));
          const chips = box.appendChild(P.el("div", "chips"));
          return ids.map(function (id) {
            const l = chips.appendChild(P.el("label", "chip"));
            const i = l.appendChild(P.el("input"));
            i.type = "checkbox"; i.value = id; i.checked = chosen.indexOf(id) !== -1;
            l.appendChild(P.el("span", "", P.modeName(id)));
            return i;
          });
        }
        const long = group(S.prefs_long, S.prefs_long_hint, P.options.long, d.prefs.long);
        const short = group(S.prefs_short, S.prefs_short_hint, P.options.short, d.prefs.short);
        card.appendChild(P.el("p", "meta", S.prefs_note));
        // From Profile, getting around on the same page (Marco, 2026-12-14).
        const ways = edit ? accessBoxes() : null;
        function on(list) { return list.filter(function (i) { return i.checked; }).map(function (i) { return i.value; }); }
        function keep() { d.prefs = { long: on(long), short: on(short) }; if (ways) d.access = on(ways); }
        back(function () { keep(); position(); }, 1);
        button(A.proceed, "button", function () { keep(); next(access); });
      }
      function access() {
        step(null, S.access_intro, 4);
        const boxes = accessBoxes();
        function keep() { d.access = boxes.filter(function (i) { return i.checked; }).map(function (i) { return i.value; }); }
        back(function () { keep(); prefs(); }, 2);
        button(A.proceed, "button", function () { keep(); next(doors); });
      }
      function accessBoxes() {
        const box = card.appendChild(P.el("fieldset", "account-group"));
        box.appendChild(P.el("legend", "", S.access_legend));
        const boxes = P.options.access.map(function (k) {
          const l = box.appendChild(P.el("label", "check"));
          const i = l.appendChild(P.el("input"));
          i.type = "checkbox"; i.value = k; i.checked = d.access.indexOf(k) !== -1;
          l.appendChild(P.el("span", "", S.access_options[k]));
          return i;
        });
        card.appendChild(P.el("p", "meta", S.access_privacy));
        return boxes;
      }
      // The favourite addresses (<door-list>): no box on landing, "Add a favourite address" at the top; each box closed with
      // "Close"; only the ones filled in are kept; or Skip (SPEC-01, Initial set-up; Marco, 2026-12-10).
      function doors() {
        step(null, S.doors_intro, 5);
        const list = document.createElement("door-list");
        list.doors = d.doors;
        card.appendChild(list);
        card.appendChild(P.el("p", "meta", S.doors_one));
        function keep() { d.doors = list.value; }
        // Skip: as "Not now" of step 2, full width above the row; goes on with no address saved (Marco, 2026-12-10).
        if (!edit) secondary(A.skip, function () { d.doors = []; notify(); });
        back(function () { keep(); access(); }, 3);
        button(A.proceed, "button", function () { keep(); next(notify); });
      }
      // Then the channels on which news may reach the commuter when the app is closed; none is on until chosen.
      function notify() {
        step(A.notify_title, A.notify_text, 6);
        if (d.on) card.appendChild(P.el("p", "meta", A.position_on));
        P.T.setup.channel_list.forEach(function (c) {
          const l = card.appendChild(P.el("p")).appendChild(P.el("label"));
          const i = l.appendChild(P.el("input")); i.type = "checkbox"; i.value = c; i.checked = d.channels.indexOf(c) !== -1;
          l.appendChild(document.createTextNode(" " + c));
          i.addEventListener("change", function () {
            d.channels = d.channels.filter(function (x) { return x !== c; }).concat(i.checked ? [c] : []);
          });
        });
        // From Profile only: what to be told about and when (Marco, 2026-12-18); the registration asks only the channels.
        if (edit) card.appendChild(document.createElement("alert-settings"));
        back(doors, 4);
        button(A.proceed, "button", function () { next(P.test ? recap : pay); });
      }
      // Step 4: a payment method, the details in a box; "Proceed" saves it, "Skip, add it later" goes on without it, as a
      // full-width secondary button (Marco, 2026-12-02). Then the recap.
      function pay() {
        step(null, null, 7);
        const pm = document.createElement("payment-method");
        pm.setAttribute("holder", d.first + " " + d.last);
        pm.setAttribute("inline", "");
        card.appendChild(pm);
        pm.addEventListener("payment-add", function (ev) { d.payment = ev.detail; next(recap); });
        if (!edit) secondary(A.skip_pay, function () { d.payment = null; recap(); });
        back(notify, 5);
        button(A.proceed, "button", function () { pm.add(); });
      }
      // Step 5: the recap of the name and the email, before the PIN (Marco, 2026-12-02).
      function recap() {
        step(A.recap_title, A.recap_intro, 8);
        const list = card.appendChild(P.el("dl", "recap"));
        [[A.first_name, d.first], [A.last_name, d.last], [A.email, d.email]].forEach(function (r) {
          list.appendChild(P.el("dt", "", r[0]));
          list.appendChild(P.el("dd", "", r[1]));
        });
        if (P.test) back(notify, 5); else back(pay, 6);
        button(A.proceed, "button", choosePin);
      }
      // Step 6, on two screens: the PIN chosen, then typed again to confirm it; then the set-up (Marco, 2026-12-01).
      function choosePin() {
        step(A.pin_title, A.pin_intro, 9);
        const code = pin(A.pin, d.pin);
        back(recap, 7);
        button(A.proceed, "button", function () {
          if (!check([[code, PIN_OK.test(code.value) ? "" : A.pin_invalid]])) return;
          d.pin = code.value;
          confirmPin();
        }, true);
      }
      function confirmPin() {
        step(A.pin_again_title, A.pin_again_intro, 9);
        const code = pin(A.pin_again);
        back(choosePin, 8);
        button(A.proceed, "button", function () {
          if (!check([[code, code.value === d.pin ? "" : A.pin_mismatch]])) return;
          finish();
        });
      }
      // From Profile, the PIN is not typed again: a new one is asked for by email (Marco, 2026-12-18). A moment, then "We
      // sent you an email", the link valid for 15 minutes, counted down, and "Send a new link", which starts it again.
      // Nothing is sent: a prototype.
      function newPin() {
        step(null, null, 9);
        back(toProfile); // Back to Profile
        card.appendChild(P.el("p", "", PF.pin_hint));
        const status = card.appendChild(P.el("p", "meta pin-status"));
        status.setAttribute("role", "status");
        const time = card.appendChild(P.el("p", "pin-count"));
        time.setAttribute("role", "timer"); // found by a screen reader when wanted, not read out every second (A11Y-93)
        let tick = null;
        const go = button(PF.pin_request, "button", function () {
          if (go.getAttribute("aria-busy") === "true") return;
          go.setAttribute("aria-busy", "true");
          clearInterval(tick);
          time.textContent = "";
          status.textContent = PF.pin_sending;
          setTimeout(function () {
            go.removeAttribute("aria-busy");
            go.textContent = PF.pin_resend;
            status.textContent = P.fill(PF.pin_sent, { time: PF.pin_valid });
            const end = Date.now() + 15 * 60000;
            const show = function () {
              const s = Math.max(0, Math.round((end - Date.now()) / 1000));
              time.textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
              if (!s) { clearInterval(tick); time.textContent = ""; status.textContent = PF.pin_expired; }
            };
            show();
            tick = setInterval(show, 1000);
          }, 1200);
        }, true);
      }
      // ?step= opens the prototype on a step: login, register, position, prefs, access, doors, notify, pay, recap, pin, confirm (for review).
      const steps = { login: login, register: register, position: position, prefs: prefs, access: access, doors: doors,
        notify: notify, pay: pay, recap: recap, pin: choosePin, confirm: confirmPin };
      (edit === "pin" ? newPin : edit ? steps[edit] : steps[P.params.get("step")] || register)();
    }
  }

  customElements.define("account-entry", AccountEntry);
})();

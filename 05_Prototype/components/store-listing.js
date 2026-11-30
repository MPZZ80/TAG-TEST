/*
 * Component: <store-listing>
 * Defined in: SPEC-01 (Account and first opening)
 * Used by: the fake app store page (store.html), for the prototype only: not a page of the product
 * Reads: `DATA.ui_text.store`
 * Reacts to: "Get", which simulates the download and the installation, then "Open", which opens the app (splash.html)
 */
(function () {
  const P = Proto, S = P.T.store;

  // <store-listing>: the product as it would appear in a phone's app store: icon, name, a line about it, and the button
  // that installs it. A generic store, with no store's own name or look.
  class StoreListing extends HTMLElement {
    connectedCallback() {
      const card = this.appendChild(P.el("section", "card store-card"));
      const head = card.appendChild(P.el("div", "store-head"));
      head.appendChild(P.el("span", "app-icon", S.icon)).setAttribute("aria-hidden", "true");
      const name = head.appendChild(P.el("div"));
      name.appendChild(P.el("h1", "", S.name));
      name.appendChild(P.el("p", "meta", S.tagline));
      const status = card.appendChild(P.el("p", "meta"));
      status.setAttribute("role", "status");
      const get = card.appendChild(P.el("button", "button", S.get));
      get.type = "button";
      get.addEventListener("click", function () {
        get.disabled = true;
        get.textContent = S.installing;
        status.textContent = S.installing_note;
        // shortcut: the download is a pause of a second and a half, nothing is installed
        setTimeout(function () {
          get.remove();
          status.textContent = S.installed;
          card.appendChild(P.link("splash.html", S.open)).classList.add("button");
          card.querySelector("a.button").focus();
        }, 1500);
      });
      card.appendChild(P.el("h2", "", S.about_title));
      card.appendChild(P.el("p", "", S.about));
    }
  }

  customElements.define("store-listing", StoreListing);
})();

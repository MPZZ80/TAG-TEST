/*
 * Script: common, loaded by every screen after the data files.
 * Shows: the shared parts of SPEC-01 (Architecture): the configurator (<scenario-switch>) the app bar (<app-bar>) and the tab bar (<tab-bar>),
 *   and the helpers the web components in ../components/ use (Proto). Loaded before the components.
 */
(function () {
  const T = DATA.ui_text;
  const params = new URLSearchParams(location.search);
  // What the prototype shows: from the address if the configurator set it, otherwise from config.js.
  // The test prototype (05_Prototype/archive/test_prototype/, test.js sets PROTO_TEST; Marco, 2026-12-14): a tester registers and
  // uses the real search, with no configurator, no payment and no prices; nothing set up from the mock data.
  const test = !!window.PROTO_TEST;
  const scenarioKey = DATA.scenarios.list[params.get("scenario")] ? params.get("scenario") : test ? "none" : DATA.config.scenario;
  const at = params.get("at") || DATA.config.at;
  const travelDay = (params.get("day") || DATA.config.day) !== "off";
  const signal = (params.get("signal") || DATA.config.signal) !== "off";
  // "app": the pages alone, with no configurator and no frame, for testing on a real phone.
  // In the test, a phone shows the pages alone, a computer the phone frame (Marco, 2026-12-14).
  const asked = params.get("view") || (test ? (matchMedia("(hover: none)").matches ? "app" : "mobile") : DATA.config.view);
  const view = ["desktop", "app"].indexOf(asked) !== -1 ? asked : "mobile";
  if (!travelDay) Object.assign(DATA.clock, DATA.clock.off_day);
  // On a day with no travel the next trip has no live facts yet: its runs show as planned, from the on-time data.
  const base = DATA.scenarios.list[scenarioKey];
  const dataKey = travelDay ? (base.data || scenarioKey) : "on_time";
  // The scenario, with the hour of the mock clock where the configurator puts the commuter.
  const scenario = Object.assign({}, base, { now: (travelDay && base.times && base.times[at]) || base.now });
  // The drill of the test, also where nothing is set up (the scenario Registration, the QR code of the pitch; Marco,
  // 2026-12-18): a leg of the trip started is cancelled 5 seconds later, with its notification on Alerts.
  const drill = test || !scenario.setup;
  const built = DATA.screens.map(function (s) { return s.file; });

  // Fill {name} placeholders of an interface text.
  function fill(text, values) {
    return String(text).replace(/\{(\w+)\}/g, function (m, k) { return values && k in values ? values[k] : m; });
  }

  // The icons of the prototype: Pictogrammers Material Design Icons (assets/icons/mdi/, Apache 2.0), filled, 24 × 24,
  // in the colour of the text (Marco, 2026-11-30, AGENTS.md 55). The path of each SVG file, copied here so that the
  // pages work without a server. To add one, copy the "d" of assets/icons/mdi/<name>.svg under its name.
  const ICONS = {
    "check-circle": "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",
    "qrcode": "M3,11H5V13H3V11M11,5H13V9H11V5M9,11H13V15H11V13H9V11M15,11H17V13H19V11H21V13H19V15H21V19H19V21H17V19H13V21H11V17H15V15H17V13H15V11M19,19V15H17V19H19M15,3H21V9H15V3M17,5V7H19V5H17M3,3H9V9H3V3M5,5V7H7V5H5M3,15H9V21H3V15M5,17V19H7V17H5Z",
    "open-in-new": "M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z",
    "credit-card": "M20 4H4A2 2 0 0 0 2 6V18A2 2 0 0 0 4 20H20A2 2 0 0 0 22 18V6A2 2 0 0 0 20 4M20 11H4V8H20Z",
    "alert": "M13 14H11V9H13M13 18H11V16H13M1 21H23L12 2L1 21Z",
    "keyboard-close": "M12,23L16,19H8M19,8H17V6H19M19,11H17V9H19M16,8H14V6H16M16,11H14V9H16M16,15H8V13H16M7,8H5V6H7M7,11H5V9H7M8,9H10V11H8M8,6H10V8H8M11,9H13V11H11M11,6H13V8H11M20,3H4C2.89,3 2,3.89 2,5V15A2,2 0 0,0 4,17H20A2,2 0 0,0 22,15V5C22,3.89 21.1,3 20,3Z",
    "walk": "M14.12,10H19V8.2H15.38L13.38,4.87C13.08,4.37 12.54,4.03 11.92,4.03C11.74,4.03 11.58,4.06 11.42,4.11L6,5.8V11H7.8V7.33L9.91,6.67L6,22H7.8L10.67,13.89L13,17V22H14.8V15.59L12.31,11.05L13.04,8.18M14,3.8C15,3.8 15.8,3 15.8,2C15.8,1 15,0.2 14,0.2C13,0.2 12.2,1 12.2,2C12.2,3 13,3.8 14,3.8Z",
    "train": "M12,2C8,2 4,2.5 4,6V15.5A3.5,3.5 0 0,0 7.5,19L6,20.5V21H8.23L10.23,19H14L16,21H18V20.5L16.5,19A3.5,3.5 0 0,0 20,15.5V6C20,2.5 16.42,2 12,2M7.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,14A1.5,1.5 0 0,1 9,15.5A1.5,1.5 0 0,1 7.5,17M11,10H6V6H11V10M13,10V6H18V10H13M16.5,17A1.5,1.5 0 0,1 15,15.5A1.5,1.5 0 0,1 16.5,14A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 16.5,17Z",
    "subway-variant": "M18,11H13V6H18M16.5,17A1.5,1.5 0 0,1 15,15.5A1.5,1.5 0 0,1 16.5,14A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 16.5,17M11,11H6V6H11M7.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,14A1.5,1.5 0 0,1 9,15.5A1.5,1.5 0 0,1 7.5,17M12,2C7.58,2 4,2.5 4,6V15.5A3.5,3.5 0 0,0 7.5,19L6,20.5V21H18V20.5L16.5,19A3.5,3.5 0 0,0 20,15.5V6C20,2.5 16.42,2 12,2Z",
    "tram": "M19,16.94V8.5C19,5.71 16.39,5.1 13,5L13.75,3.5H17V2H7V3.5H11.75L11,5C7.86,5.11 5,5.73 5,8.5V16.94C5,18.39 6.19,19.6 7.59,19.91L6,21.5V22H8.23L10.23,20H14L16,22H18V21.5L16.5,20H16.42C18.11,20 19,18.63 19,16.94M12,18.5A1.5,1.5 0 0,1 10.5,17A1.5,1.5 0 0,1 12,15.5A1.5,1.5 0 0,1 13.5,17A1.5,1.5 0 0,1 12,18.5M17,14H7V9H17V14Z",
    "bus": "M18,11H6V6H18M16.5,17A1.5,1.5 0 0,1 15,15.5A1.5,1.5 0 0,1 16.5,14A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 16.5,17M7.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,14A1.5,1.5 0 0,1 9,15.5A1.5,1.5 0 0,1 7.5,17M4,16C4,16.88 4.39,17.67 5,18.22V20A1,1 0 0,0 6,21H7A1,1 0 0,0 8,20V19H16V20A1,1 0 0,0 17,21H18A1,1 0 0,0 19,20V18.22C19.61,17.67 20,16.88 20,16V6C20,2.5 16.42,2 12,2C7.58,2 4,2.5 4,6V16Z",
    "car": "M5,11L6.5,6.5H17.5L19,11M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M18.92,6C18.72,5.42 18.16,5 17.5,5H6.5C5.84,5 5.28,5.42 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V19H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6Z",
    "scooter-electric": "M7.82 16H15V15C15 12.79 16.79 11 19 11H19.74L17.84 2.56C17.63 1.65 16.82 1 15.89 1H12V3H15.89L17.29 9.25H17.28C15.12 9.9 13.47 11.73 13.09 14H7.82C7.34 12.66 5.96 11.76 4.4 12.06C3.22 12.29 2.27 13.26 2.05 14.44C1.7 16.34 3.16 18 5 18C6.3 18 7.4 17.16 7.82 16M5 16C4.45 16 4 15.55 4 15S4.45 14 5 14 6 14.45 6 15 5.55 16 5 16M19 12C17.34 12 16 13.34 16 15S17.34 18 19 18 22 16.66 22 15 20.66 12 19 12M19 16C18.45 16 18 15.55 18 15S18.45 14 19 14 20 14.45 20 15 19.55 16 19 16M11 20H7L13 23V21H17L11 18V20Z",
    "calendar-today": "M7,10H12V15H7M19,19H5V8H19M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z",
    "bookmark-multiple": "M15,5A2,2 0 0,1 17,7V23L10,20L3,23V7C3,5.89 3.9,5 5,5H15M9,1H19A2,2 0 0,1 21,3V19L19,18.13V3H7A2,2 0 0,1 9,1Z", // the tab Trips (Marco, 2026-12-16)
    "map-marker-path": "M18,15A3,3 0 0,1 21,18A3,3 0 0,1 18,21C16.69,21 15.58,20.17 15.17,19H14V17H15.17C15.58,15.83 16.69,15 18,15M18,17A1,1 0 0,0 17,18A1,1 0 0,0 18,19A1,1 0 0,0 19,18A1,1 0 0,0 18,17M18,8A1.43,1.43 0 0,0 19.43,6.57C19.43,5.78 18.79,5.14 18,5.14C17.21,5.14 16.57,5.78 16.57,6.57A1.43,1.43 0 0,0 18,8M18,2.57A4,4 0 0,1 22,6.57C22,9.56 18,14 18,14C18,14 14,9.56 14,6.57A4,4 0 0,1 18,2.57M8.83,17H10V19H8.83C8.42,20.17 7.31,21 6,21A3,3 0 0,1 3,18C3,16.69 3.83,15.58 5,15.17V14H7V15.17C7.85,15.47 8.53,16.15 8.83,17M6,17A1,1 0 0,0 5,18A1,1 0 0,0 6,19A1,1 0 0,0 7,18A1,1 0 0,0 6,17M6,3A3,3 0 0,1 9,6C9,7.31 8.17,8.42 7,8.83V10H5V8.83C3.83,8.42 3,7.31 3,6A3,3 0 0,1 6,3M6,5A1,1 0 0,0 5,6A1,1 0 0,0 6,7A1,1 0 0,0 7,6A1,1 0 0,0 6,5M11,19V17H13V19H11M7,13H5V11H7V13Z",
    "ticket-confirmation": "M13,8.5H11V6.5H13V8.5M13,13H11V11H13V13M13,17.5H11V15.5H13V17.5M22,10V6C22,4.89 21.1,4 20,4H4A2,2 0 0,0 2,6V10C3.11,10 4,10.9 4,12A2,2 0 0,1 2,14V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V14A2,2 0 0,1 20,12A2,2 0 0,1 22,10Z",
    "bell": "M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21",
    "account-circle": "M12,19.2C9.5,19.2 7.29,17.92 6,16C6.03,14 10,12.9 12,12.9C14,12.9 17.97,14 18,16C16.71,17.92 14.5,19.2 12,19.2M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z",
    "share-variant": "M18,16.08C17.24,16.08 16.56,16.38 16.04,16.85L8.91,12.7C8.96,12.47 9,12.24 9,12C9,11.76 8.96,11.53 8.91,11.3L15.96,7.19C16.5,7.69 17.21,8 18,8A3,3 0 0,0 21,5A3,3 0 0,0 18,2A3,3 0 0,0 15,5C15,5.24 15.04,5.47 15.09,5.7L8.04,9.81C7.5,9.31 6.79,9 6,9A3,3 0 0,0 3,12A3,3 0 0,0 6,15C6.79,15 7.5,14.69 8.04,14.19L15.16,18.34C15.11,18.55 15.08,18.77 15.08,19C15.08,20.61 16.39,21.91 18,21.91C19.61,21.91 20.92,20.61 20.92,19A2.92,2.92 0 0,0 18,16.08Z",
    "tune-variant": "M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z",
    "clock-time-four": "M12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22C17.5 22 22 17.5 22 12S17.5 2 12 2M16.3 15.2L11 12.3V7H12.5V11.4L17 13.9L16.3 15.2Z",
    "signal-cellular-3": "M21,4H16V20H21V4M14,9H9V20H14V9M7,14H2V20H7V14Z",
    "pencil": "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z",
    "map-marker": "M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z",
    "star": "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z",
    "history": "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3",
    "star-plus": "M5.8 21L7.4 14L2 9.2L9.2 8.6L12 2L14.8 8.6L22 9.2L18.8 12H18C14.9 12 12.4 14.3 12 17.3L5.8 21M17 14V17H14V19H17V22H19V19H22V17H19V14H17Z",
    "chevron-left": "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z",
    "chevron-right": "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",
    "chevron-down": "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",
    "magnify": "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z",
    "crosshairs-gps": "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M3.05,13H1V11H3.05C3.5,6.83 6.83,3.5 11,3.05V1H13V3.05C17.17,3.5 20.5,6.83 20.95,11H23V13H20.95C20.5,17.17 17.17,20.5 13,20.95V23H11V20.95C6.83,20.5 3.5,17.17 3.05,13M12,5A7,7 0 0,0 5,12A7,7 0 0,0 12,19A7,7 0 0,0 19,12A7,7 0 0,0 12,5Z",
    "plus": "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",
    "eye": "M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z",
    "delete": "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z",
    "close": "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
    "wifi": "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z",
    "battery-80": "M16,9H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z"
  };
  function icon(name, cls) {
    return '<svg viewBox="0 0 24 24"' + (cls ? ' class="' + cls + '"' : "") + ' aria-hidden="true" focusable="false"><path d="' + (ICONS[name] || "") + '"/></svg>';
  }

  // The focus ring only for the keyboard (Marco, 2026-12-13): <html data-input> says how the tester last moved, "pointer"
  // (a tap or a click, to start) or "keyboard" (Tab, the arrows, Escape, Enter or Space); the CSS hides the ring on
  // "pointer". Typing letters in a field does not change it.
  const root = document.documentElement;
  root.dataset.input = "pointer";
  addEventListener("pointerdown", function () { root.dataset.input = "pointer"; }, true);
  addEventListener("keydown", function (e) {
    if (/^(Tab|Arrow|Escape|Enter| $|Home|End|Page)/.test(e.key)) root.dataset.input = "keyboard";
  }, true);

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // The address of another screen, keeping what the configurator set and the chosen alternative.
  function href(file, extra) {
    const q = new URLSearchParams(extra || {});
    if (!q.has("scenario")) q.set("scenario", scenarioKey); // a scenario asked for wins: after registering, "none"
    ["at", "day", "signal", "view"].forEach(function (k) { if (params.get(k)) q.set(k, params.get(k)); });
    if (params.get("choice") && !q.has("choice") && !(extra && extra.nochoice)) q.set("choice", params.get("choice"));
    q.delete("nochoice");
    return file + "?" + q.toString();
  }

  // A link to another screen; a screen not built yet is plain text.
  function link(file, label, extra) {
    if (built.indexOf(file) === -1) return el("span", "not-built", label);
    const a = el("a", "", label);
    a.href = href(file, extra);
    return a;
  }

  function stateClass(state) { return "state state-" + String(state).replace(/\s+/g, "-"); }

  // The configurator, in a bar of its own at the top, then the app bar with the mock day (and the phone's status bar),
  // and the tab bar with the sections at the bottom (SPEC-01, Information architecture), in <app-bar> and <tab-bar>.
  function shell() {
    configBar();
    const page = document.querySelector(".device") || document.body;
    page.insertBefore(document.createElement("app-bar"), page.querySelector("main"));
    const tabs = page.insertBefore(document.createElement("tab-bar"), page.querySelector("main").nextSibling);
    // On a real phone the height of the tab bar, --tab-h, read by style.css for the tallest the alert over the map can be.
    if (view === "app" && window.ResizeObserver) new ResizeObserver(function () {
      document.documentElement.style.setProperty("--tab-h", tabs.offsetHeight + "px");
    }).observe(tabs, { box: "border-box" }); // the safe area is its padding, which the default box does not watch
  }

  // The head of a page, <page-head>: way back, title, intro, notes (see the component).
  function head(main, h) {
    const node = document.createElement("page-head");
    node.head = h;
    return main.appendChild(node);
  }

  // In the mobile view every dialog opens over the phone, not the window (Marco, 2026-12-12): centred on the screen of
  // the frame, its dark and blurred backdrop cut to that screen (--frame-*, read by .modal::backdrop). The top layer
  // ignores the frame, so the place is set by hand, again on scroll and resize while the dialog is open.
  function frameDialogs(device) {
    const show = HTMLDialogElement.prototype.showModal;
    function place(d) {
      if (innerWidth <= 440) { d.removeAttribute("data-framed"); return; } // the frame is the whole screen there (style.css)
      const r = device.getBoundingClientRect(), b = parseFloat(getComputedStyle(device).borderTopWidth) || 0;
      const top = r.top + b, left = r.left + b, w = r.width - 2 * b, h = r.height - 2 * b;
      d.setAttribute("data-framed", "");
      Object.entries({ top: top, left: left, right: innerWidth - left - w, bottom: innerHeight - top - h })
        .forEach(function (e) { d.style.setProperty("--frame-" + e[0], e[1] + "px"); });
      if (d.classList.contains("legal-page")) return; // it fills the screen of the frame on its own (<legal-page>)
      // With the drawn keys up in it, the dialog sits above them: <phone-keyboard> places both.
      if (d.querySelector("phone-keyboard:not([hidden])") && d.contains(document.activeElement)) { Proto.keyboard(document.activeElement, true); return; }
      d.style.margin = "0";
      d.style.top = Math.max(top, top + (h - d.offsetHeight) / 2) + "px";
      d.style.left = (left + (w - d.offsetWidth) / 2) + "px";
    }
    HTMLDialogElement.prototype.showModal = function () { show.call(this); place(this); };
    function again() { document.querySelectorAll("dialog[open]").forEach(place); }
    addEventListener("scroll", again, { passive: true });
    addEventListener("resize", again);
  }

  // The configurator alone, at the very top: every screen has it, the lock screen without the app bar.
  // In the mobile view the page goes inside a phone frame (.device) under the configurator; called before the page is drawn.
  // The configurator and the bar of the registration flow only on Marco's computer (file:// or localhost), never on the
  // published site (Marco, 2026-12-18).
  const local = ["", "localhost", "127.0.0.1"].indexOf(location.hostname) !== -1;
  function configBar() {
    if (view === "app") return;
    if (test) { // the frame only: no configurator, no bar of the registration flow
      if (view === "mobile") {
        const box = el("div", "device");
        while (document.body.firstChild) box.appendChild(document.body.firstChild);
        document.body.appendChild(box);
        frameDialogs(box);
      }
      return;
    }
    if (view === "mobile") {
      const device = el("div", "device");
      while (document.body.firstChild) device.appendChild(document.body.firstChild);
      document.body.appendChild(device);
      frameDialogs(device);
    }
    if (!local) return;
    const config = document.body.insertBefore(document.createElement("scenario-switch"), document.body.firstChild);
    // The bar of the registration flow, outside the frame, on the pages that load <flow-nav> (Marco, 2026-12-09).
    if (customElements.get("flow-nav")) config.after(document.createElement("flow-nav"));
  }

  // The state of a run in the current scenario.
  function runState(id) {
    const r = DATA.runs[id];
    if (!r) return null;
    const s = Object.assign({ id: id, run: r }, r.by_scenario[dataKey]);
    return travelDay ? s : Object.assign(s, { state: "planned", facts: [], position: null, reason: null, planned: true });
  }

  // The facts of a run grouped by label, keeping only the labels on which two sources give different values.
  function disagreeing(facts) {
    const byLabel = {};
    facts.forEach(function (f) { (byLabel[f.label] = byLabel[f.label] || []).push(f); });
    return Object.keys(byLabel).map(function (k) { return byLabel[k]; }).filter(function (g) {
      return g.length > 1 && new Set(g.map(function (f) { return f.value; })).size > 1;
    });
  }

  // The commuter's trips (SPEC-17) and the one followed today.
  function trip(id) { return DATA.profile.trips.find(function (t) { return t.id === id; }); }
  function followedTrip() { return DATA.profile.trips.find(function (t) { return t.monitored; }) || DATA.profile.trips[0]; }

  // An alternative the commuter chose for a leg (SPEC-02): ?choice=RUN:ALT, kept from page to page.
  function choice() {
    const c = (params.get("choice") || "").split(":");
    const r = DATA.runs[c[0]];
    const alt = r && r.alternatives ? r.alternatives.find(function (a) { return a.id === c[1]; }) : null;
    return alt ? { run: c[0], alt: alt } : null;
  }

  // The trip as it is today: with a chosen alternative, the legs from the replaced one to the door come from it.
  function effectiveTrip(t, ch) {
    ch = ch === undefined ? choice() : ch;
    const i = ch ? t.legs.findIndex(function (l) { return l.run === ch.run; }) : -1;
    if (i < 0) return Object.assign({}, t, { chosen: null });
    const after = ch.alt.legs_after.map(function (l) { return Object.assign({ chosen: true }, l); });
    return Object.assign({}, t, { legs: t.legs.slice(0, i).concat(after), chosen: ch });
  }

  // The state of each leg of a trip (SPEC-01, States), from where the configurator puts the commuter: the leg they
  // are on is in progress, the legs before it completed, the legs after it to do; before the trip, all to do.
  function legStates(legs) {
    if (!travelDay || at === "before") return legs.map(function () { return "todo"; });
    const i = at === "after" ? legs.length : parseInt(at.split("-")[1], 10) - 1;
    return legs.map(function (l, n) { return n < i ? "done" : n === i ? "active" : "todo"; });
  }

  // The state of the trip of the day (SPEC-01, States; SPEC-04 rule 9): it moves with the commuter along the legs.
  function tripState() {
    if (!travelDay) return "planned";
    if (at === "after") return "completed";
    if (scenario.trip_state === "broken") return "broken";
    return at === "before" ? scenario.trip_state : "under way";
  }

  // Where the commuter is on the leg in progress: its start (the position is used with consent, SPEC-01).
  function passenger(leg) {
    const p = (leg.route && leg.route[0]) || (DATA.runs[leg.run] && DATA.runs[leg.run].stops[0]);
    return p ? { at: leg.from, lat: p.lat, lon: p.lon } : null;
  }

  // The next travel day after a day with no travel: its weekday, date and how many days away.
  function nextTravelDay() {
    const wd = T.weekdays, days = tripDays(followedTrip()), d = new Date(DATA.clock.iso + "T12:00:00");
    for (let n = 1; n <= 7; n++) {
      const next = new Date(d.getTime() + n * 86400000), name = wd[(next.getDay() + 6) % 7];
      if (days.indexOf(name) !== -1) return { weekday: name, date: next.toLocaleDateString("en-GB", { day: "numeric", month: "short" }), n: n };
    }
    return null;
  }

  // Whether the ticket held is valid on a way: valid, another ticket needed, or no ticket needed (ticket_valid null).
  function ticketLine(a) {
    const R = T.run;
    if (a.ticket_valid === null) return { cls: "muted", text: R.alt_no_ticket + " · " + a.cost };
    return { cls: a.ticket_valid ? "state-on-time" : "muted", text: (a.ticket_valid ? R.alt_ticket_valid : R.alt_ticket_not_valid) + " · " + a.cost };
  }

  // The weekdays a trip is made on: only a trip made on set days has them (profile.trips[].repeat).
  function tripDays(t) { return t && t.repeat && t.repeat.kind === "days" ? t.repeat.days : []; }

  // How often a trip is made, in words: "on Tuesday, Wednesday", "2 days a week", "1 day a month", "once, on 24 Nov".
  function repeatText(r) {
    const R = T.repeat;
    if (!r) return R.unknown;
    if (r.kind === "once") return fill(R.text_once, { date: r.date ? new Date(r.date + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : R.no_date });
    if (r.kind === "days") return r.days.length === 5 && T.weekdays.slice(0, 5).every(function (d) { return r.days.indexOf(d) !== -1; }) ? R.text_weekdays : fill(R.text_days, { days: r.days.join(", ") });
    if (r.kind === "month" && r.month_days) return fill(R.text_month_days, { days: r.month_days.join(", ") }); // a trip saved (Marco, 2026-12-13)
    if (r.kind === "rule") { // a repeat as in a calendar app (Marco, 2026-12-14)
      const s = new Date(r.start + "T12:00:00"), more = r.every > 1;
      const on = r.freq === "week" ? (r.days.length === 5 && T.weekdays.slice(0, 5).every(function (d) { return r.days.indexOf(d) !== -1; }) && !more ? R.rule_weekdays
          : fill(R["rule_week" + (more ? "s" : "")], { n: r.every, days: r.days.join(", ") }))
        : r.freq === "month" ? fill(R["rule_month" + (more ? "s" : "")], { n: r.every, day: s.getDate() })
        : r.freq === "year" ? fill(R["rule_year" + (more ? "s" : "")], { n: r.every, date: s.toLocaleDateString("en-GB", { day: "numeric", month: "long" }) })
        : fill(R["rule_day" + (more ? "s" : "")], { n: r.every });
      return on + (r.end ? " " + fill(R.rule_until, { date: new Date(r.end + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) }) : "");
    }
    return fill(R["text_" + r.kind + (r.n === 1 ? "_one" : "")], { n: r.n });
  }

  // The days a trip is expected to be made over 4 weeks, the period of the fare (OQ-25, provisional).
  function repeatDays(r) {
    if (!r) return null;
    if (r.kind === "rule") return Math.max(1, Math.round(r.freq === "day" ? 28 / r.every : r.freq === "week" ? r.days.length * 4 / r.every : 1));
    return r.kind === "once" ? 1 : r.kind === "days" ? r.days.length * 4 : r.kind === "week" ? r.n * 4 : r.month_days ? r.month_days.length : r.n;
  }

  // Where the commuter is on a leg with a run, at the hour of the scenario: the stops from boarding to the end of the leg
  // with their expected times, the stops still ahead, the minutes left and the share of the leg done (SPEC-04 rule 12,
  // SPEC-07 rule 6). Null when the leg has no run with stops, or the run is cancelled.
  function legRide(leg) {
    const s = leg && leg.run && runState(leg.run);
    if (!s || !s.run.stops || s.state === "cancelled") return null;
    const m = function (t) { const x = /(\d{1,2}):(\d{2})/.exec(t || ""); return x ? Number(x[1]) * 60 + Number(x[2]) : null; };
    const all = s.run.stops, near = function (a, b) { return a === b || b.indexOf(a) === 0 || a.indexOf(b) === 0; };
    const i0 = Math.max(0, all.findIndex(function (x) { return near(x.name, leg.from); }));
    let i1 = all.findIndex(function (x) { return near(x.name, leg.to); });
    if (i1 < 0) i1 = all.length - 1;
    const shift = s.facts && s.facts.length ? m(s.exp_dep) - m(s.run.dep) : 0;
    const stops = all.slice(i0, i1 + 1).map(function (x) { return { name: x.name, time: m(x.time) + shift }; });
    const now = m(scenario.now), dep = stops[0].time, arr = stops[stops.length - 1].time;
    return { run: s.run, state: s, stops: stops, now: now,
      ahead: stops.slice(1).filter(function (x) { return x.time > now; }).length,
      left: Math.max(0, arr - now), arr: arr,
      done: Math.max(0, Math.min(1, (now - dep) / ((arr - dep) || 1))) };
  }

  function doorName(id) { const d = DATA.profile.doors.find(function (x) { return x.id === id; }); return d ? d.name : id; }

  // What was entered at registration, kept in this browser (localStorage) so that the other pages show it (Marco,
  // 2026-12-02). Choosing the scenario Registration starts again from nothing; logging in uses the mock commuter.
  // From nothing only on entering it (Marco, 2026-12-13: what is chosen is remembered from one screen to the next):
  // when the page before was of another scenario, or the test starts in a new tab; not at every page of the registration.
  const REG_KEY = "commute.registration", LAST_KEY = "commute.scenario";
  let fresh = false;
  try { fresh = scenarioKey === "registration" && sessionStorage.getItem(LAST_KEY) !== "registration"; sessionStorage.setItem(LAST_KEY, scenarioKey); } catch (e) {}
  let registered = null;
  try { registered = JSON.parse(localStorage.getItem(REG_KEY)); } catch (e) { registered = null; }
  if (fresh) { try { localStorage.removeItem(REG_KEY); sessionStorage.removeItem("commute.reg_draft"); } catch (e) {} registered = null; }
  function saveRegistration(data) { try { localStorage.setItem(REG_KEY, JSON.stringify(data)); } catch (e) {} }
  // The profile the pages read: the mock commuter's once set up; with nothing set up, what was registered, or nothing.
  const mock = DATA.profile, r = registered || {};
  const profile = scenario.setup ? {
    account: mock.account, preferences: mock.preferences, access: mock.needs.access, doors: mock.doors,
    channels: mock.channels, position: mock.position, payments: DATA.payments
  } : {
    account: r.account || mock.account, preferences: r.preferences || { long: [], short: [] }, access: r.access || [],
    doors: r.doors || [], channels: r.channels || [], position: !!r.position, payments: r.payments || []
  };
  // The profile icon: the initials of the first and last name, when both are there, or the icon alone; no ring around
  // it (Marco, 2026-12-14).
  function avatar(link) {
    const a = profile.account || {}, ini = ((a.first_name || "").trim().charAt(0) + (a.last_name || "").trim().charAt(0)).toUpperCase();
    if (ini.length < 2) { link.innerHTML = icon("account-circle"); return; }
    link.textContent = "";
    link.appendChild(el("span", "app-initials", ini)).setAttribute("aria-hidden", "true"); // the link's label says "Profile"
  }
  // The real position of the tester, once the position is allowed at registration (Marco, 2026-12-13: not always Verona):
  // asked to the browser once (Marco, 2026-12-14: the browser kept asking at every page), then kept in this browser
  // (localStorage, like the registration; cleared on entering the scenario Registration) and only refreshed in silence,
  // when the browser already grants it. Without it, or refused, the start is asked (SPEC-01).
  const HERE_KEY = "commute.here";
  function realHere() { try { return JSON.parse(localStorage.getItem(HERE_KEY)); } catch (e) { return null; } }
  function ask(done, fail) {
    if (!navigator.geolocation) { if (fail) fail(); return; }
    navigator.geolocation.getCurrentPosition(function (p) {
      const h = { lat: p.coords.latitude, lon: p.coords.longitude };
      try { localStorage.setItem(HERE_KEY, JSON.stringify(h)); } catch (e) {}
      if (done) done(h);
    }, function () { if (fail) fail(); }, { maximumAge: 60000, timeout: 10000 });
  }
  function locate(done, fail) {
    const known = realHere();
    if (!known) { ask(done, fail); return; } // the only time the browser asks
    if (done) done(known);
    if (navigator.permissions) navigator.permissions.query({ name: "geolocation" }).then(function (s) { if (s.state === "granted") ask(); }, function () {});
  }
  // Where the tester starts when they typed it in From, for the visit (Marco, 2026-12-14: without the position, the
  // start is asked, or the way cannot be made). needStart: no start known, outside the scenarios set up from the data.
  const START_KEY = "commute.start";
  function start() { try { return sessionStorage.getItem(START_KEY) || ""; } catch (e) { return ""; } }
  function setStart(text) { try { if (text) sessionStorage.setItem(START_KEY, text); else sessionStorage.removeItem(START_KEY); } catch (e) {} }
  function needStart() { return !scenario.setup && !realHere() && !start(); }
  // The way on the map, ending at the destination chosen (Marco, 2026-12-14: the map goes to the destination), starting
  // from the place typed in From, else from the tester's real position (Marco, 2026-12-13: the tester may not be in
  // Verona), else (the scenarios set up from the data) from the start of the mock way. A destination where the mock way stops: the way up to there, along its railway or road;
  // anywhere else, along the roads (Marco, 2026-12-14: realistic, following the map, not curves), in the colour of the
  // way's longest ride. Null when the destination cannot be placed (the mock way is drawn as it is). shortcut: the road
  // a car would take, not the railway of a train; the legs, times and stops stay those of the mock ways.
  function placeOf(text) {
    const known = readJSON(sessionStorage, "commute.places2", {})[text]; // found by the geocoder of the real search
    if (known) return known;
    const parts = (text || "").split(","), name = parts[0].trim(), city = parts[parts.length - 1].trim();
    let found = null;
    (DATA.ways ? DATA.ways.search.ways : []).forEach(function (w) { w.route.forEach(function (p) { if (!found && p.name === name) found = p; }); });
    return found || (DATA.map && DATA.map.cities && DATA.map.cities[city]) || null;
  }
  function realRoute(w, to) {
    const d = placeOf(to), typed = !scenario.setup && start(), real = !scenario.setup && !typed && realHere();
    if (!d || !w || w.real) return null; // a real way has its own shape
    if (!real && !typed) {
      const k = w.route.indexOf(d);
      if (k === w.route.length - 1) return null;
      if (k > 0) return w.route.slice(0, k + 1);
    }
    const h = (typed && placeOf(typed)) || real || w.route[0];
    const rides = w.legs.filter(function (l) { return l.mode !== "walk"; });
    const main = rides.reduce(function (a, b) { return (b.minutes || 0) > (a.minutes || 0) ? b : a; }, rides[0] || { mode: "car" });
    return [{ lat: h.lat, lon: h.lon, mode: main.mode, road: true }, { lat: d.lat, lon: d.lon }]; // along the roads (<home-map>)
  }
  // The trips saved from a way found (Marco, 2026-12-13: "Save to your trips"), kept in this browser as the registration:
  // [{id, way, to, name, repeat}]; repeat as the trips of profile.js, or {kind: "month", month_days[]}.
  const TRIPS_KEY = "commute.trips";
  function savedTrips() { try { return JSON.parse(localStorage.getItem(TRIPS_KEY)) || []; } catch (e) { return []; } }
  function saveTrips(list) { try { localStorage.setItem(TRIPS_KEY, JSON.stringify(list)); } catch (e) {} }
  // The trips already saved that go the same way: to the same place, from the same start (within 150 m, as a position is
  // never the same twice), by the same legs, whatever the minutes on foot (Marco, 2026-12-18: the same trip saved twice).
  function sameStart(t, from, at) {
    if ((t.from || "") === (from || "")) return true;
    const a = t.from_at;
    return !!(a && at) && Math.hypot((a.lat - at.lat) * 111320, (a.lon - at.lon) * 111320 * Math.cos(at.lat * Math.PI / 180)) < 150;
  }
  function legsKey(w) {
    return w.legs.filter(function (l) { return l.mode !== "walk"; }).map(function (l) { return [l.mode, l.text.replace(/\s+[\d.]+\s*km$/, ""), l.from, l.to].join("|"); }).join(" > ");
  }
  function savedLike(w, to, from, at) {
    return savedTrips().filter(function (t) {
      if (t.to !== to) return false;
      if (t.way === w.id) return true;
      const x = DATA.ways.search.ways.find(function (y) { return y.id === t.way; });
      return !!x && sameStart(t, from, at) && legsKey(x) === legsKey(w);
    });
  }
  // A name free among the trips from the same start to the same place: "… alternative 1", then 2 (Marco, 2026-12-18).
  function freeName(name, to, from, at) {
    const taken = savedTrips().filter(function (t) { return t.to === to && sameStart(t, from, at); }).map(function (t) { return t.name; });
    let free = name;
    for (let n = 1; taken.indexOf(free) !== -1; n++) free = fill(T.today.trip_alternative, { name: name, n: n });
    return free;
  }
  // The mock commuter of the scenarios set up has its usual trip saved and planned, so that Trips shows it at the top as
  // the next trip (Marco, 2026-12-14: no page of the trip of today any more); once, then it is the commuter's to change
  // or delete. The way of the trip is that of timing.js (W1).
  // Added next to the trips already saved, once per browser (Marco, 2026-12-14: with other trips saved, it was never added
  // and no next trip showed); a flag, so that once deleted it stays deleted.
  const SEED_KEY = "commute.seeded";
  if (scenario.setup && !localStorage.getItem(SEED_KEY)) {
    const t = followedTrip();
    try { localStorage.setItem(SEED_KEY, "1"); } catch (e) {}
    saveTrips(savedTrips().filter(function (x) { return x.id !== t.id; }).concat([{ id: t.id, way: DATA.timing ? DATA.timing.way : "W1", from: doorName(t.from), to: doorName(t.to), name: t.name, named: true,
      repeat: t.repeat && t.repeat.kind === "days" ? { kind: "rule", freq: "week", every: 1, days: t.repeat.days, start: DATA.clock.iso, end: null } : t.repeat }])); // as the repeat picker writes it
  }
  // The trips started and not saved, newest first, so that they can be found again (Marco, 2026-12-13): [{way, to, day}].
  const HISTORY_KEY = "commute.history";
  function history() { try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch (e) { return []; } }
  function addHistory(item) {
    if (savedTrips().some(function (t) { return t.way === item.way && t.to === item.to; })) return; // saved: it is there already
    const list = [item].concat(history().filter(function (h) { return !(h.way === item.way && h.to === item.to); })).slice(0, 20);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list)); } catch (e) {}
  }
  // The way a saved trip takes on a day: the one switched to for that day, if any (Marco, 2026-12-14), or its own.
  function tripWay(t, iso) { return t.switch && t.switch.day === iso ? t.switch.way : t.way; }
  // A problem on a leg of the next trip, from the scenario (Late, Cancelled), on a day with no travel too, as news
  // announced for that trip (Marco, 2026-12-14): {state: "late"|"cancelled", delay, text}, or null.
  // In the test, the leg cancelled 5 seconds after the trip is started (`cancelled` of the trip under way), on that
  // way only; `i` and `legs`, as given by legs.map(legProblem), tell which leg it is.
  function legProblem(l, i, legs) {
    if (drill) {
      const a = activeTrip(), w = a && a.cancelled != null && DATA.ways && DATA.ways.search.ways.find(function (x) { return x.id === a.way; });
      if (!w || legs !== w.legs || i !== a.cancelled) return null;
      const name = l.text.replace(/\s+[\d.]+\s*km$/, "");
      return { state: "cancelled", text: fill(l.mode === "car" ? T.today.leg_closed : T.today.leg_cancelled, { leg: name }) };
    }
    const r = l && l.run && DATA.runs && DATA.runs[l.run], s = r && r.by_scenario[scenario.data || scenarioKey];
    if (!s || (s.state !== "late" && s.state !== "cancelled")) return null;
    const leg = l.text.replace(/\s+[\d.]+\s*km$/, "");
    return { state: s.state, delay: s.delay, text: s.state === "late" ? fill(T.today.leg_late, { leg: leg, n: s.delay }) : fill(T.today.leg_cancelled, { leg: leg }) };
  }
  // End of the trip under way: no trip under way, and the saved trips to the same place are made: Next trip says "Next
  // week" for them, not the day of the trip just made (Marco, 2026-12-14).
  function endTrip() {
    const a = activeTrip();
    setActive(null);
    if (!a) return;
    const iso = DATA.clock.iso;
    saveTrips(savedTrips().map(function (t) { if (t.to === a.dest) t.done = iso; return t; })); // whatever its day
  }
  // A later run of the same line as leg l: in way w, or in any way found (the next bus, Marco, 2026-12-14).
  function laterRun(l, w) {
    // shortcut: times compared as "HH:MM", so a run after midnight is not later; fine for a trip of the day.
    // The earliest such leg, or null.
    let best = null;
    (w ? [w] : DATA.ways.search.ways).forEach(function (x) {
      x.legs.forEach(function (k) { if (k.mode === l.mode && k.text === l.text && k.dep && k.dep > l.dep && (!best || k.dep < best.dep)) best = k; });
    });
    return best;
  }
  // The search of alternatives for a trip of a day keeps, from page to page, which trip and which way it replaces.
  // A trip by its id: a saved trip, or "active", the trip under way as a trip of today (the test, Marco, 2026-12-14).
  function tripById(id) {
    if (id !== "active") return savedTrips().find(function (t) { return t.id === id; });
    const a = activeTrip();
    return a && { id: "active", way: a.way, to: a.dest, from: a.from || "", name: fill(T.today.trip_name, { to: a.dest.split(",")[0] }), repeat: { kind: "once", date: DATA.clock.iso } };
  }
  function withSwitch(o) { ["switch", "exclude"].forEach(function (k) { if (params.get(k)) o[k] = params.get(k); }); return o; }
  // The trip under way, once started (Marco, 2026-12-14): {way, dest}; Today opens on the search and says it is under
  // way, with a way into it.
  const ACTIVE_KEY = "commute.active";
  function activeTrip() { try { return JSON.parse(localStorage.getItem(ACTIVE_KEY)); } catch (e) { return null; } }
  function setActive(t) { try { localStorage.setItem(ACTIVE_KEY, JSON.stringify(t)); } catch (e) {} }
  if (fresh) { try { localStorage.removeItem(TRIPS_KEY); localStorage.removeItem(HISTORY_KEY); localStorage.removeItem(ACTIVE_KEY); localStorage.removeItem("commute.seeded"); } catch (e) {} }
  // The next day a saved trip is made, from the day of the scenario on (today included); null when it is not known
  // (some days a week, not always the same).
  // Whether a day falls on a repeat of a calendar app: from its start, every n days, weeks (on its weekdays), months (on
  // the date of its start) or years, until its end if it has one.
  function onRule(r, d, iso) {
    if (iso < r.start || (r.end && iso > r.end)) return false;
    const s = new Date(r.start + "T12:00:00"), days = Math.round((d - s) / 864e5);
    if (r.freq === "day") return days % r.every === 0;
    if (r.freq === "week") {
      const monday = function (x) { return Math.floor((Math.round(x / 864e5) + 3) / 7); }; // weeks from Monday to Sunday
      return r.days.indexOf(T.weekdays[(d.getDay() + 6) % 7]) !== -1 && (monday(d) - monday(s)) % r.every === 0;
    }
    const months = (d.getFullYear() - s.getFullYear()) * 12 + d.getMonth() - s.getMonth();
    if (r.freq === "month") return d.getDate() === s.getDate() && months % r.every === 0;
    return d.getDate() === s.getDate() && d.getMonth() === s.getMonth() && (months / 12) % r.every === 0;
  }
  function nextDay(r, done) {
    if (!r) return null; // saved with no day
    const today = new Date(DATA.clock.iso + "T12:00:00");
    for (let n = 0; n < (r.kind === "rule" ? 800 : 62); n++) {
      const d = new Date(today.getTime() + n * 86400000), iso = d.toISOString().slice(0, 10);
      const ok = r.kind === "rule" ? onRule(r, d, iso)
        : r.kind === "once" ? iso === r.date
        : r.kind === "days" ? (r.days || []).indexOf(T.weekdays[(d.getDay() + 6) % 7]) !== -1
        : r.kind === "month" ? (r.month_days || []).indexOf(d.getDate()) !== -1 : false;
      if (ok && !(done && iso <= done)) return d; // a day already made is past (endTrip)
    }
    return null;
  }
  function dayName(d) { return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }); }

  // When the commuter leaves, chosen under From and To on Today (Marco, 2026-12-13): {when: "now"} or {when: "leave_after"
  // or "arrive_by", date, time}; kept for the visit (sessionStorage), so that the ways, their detail and booking agree.
  const WHEN_KEY = "commute.when";
  function when() { try { return JSON.parse(sessionStorage.getItem(WHEN_KEY)) || { when: "now" }; } catch (e) { return { when: "now" }; } }
  function setWhen(c) { try { if (c.when === "now") sessionStorage.removeItem(WHEN_KEY); else sessionStorage.setItem(WHEN_KEY, JSON.stringify(c)); } catch (e) {} }
  // The ways of the mock data moved to the time chosen: leaving after it, the earliest way leaves at it; arriving by it, the
  // latest way arrives at it. At night (23:00 to 05:30) no train, bus or underground runs: those ways are marked `night`
  // and left out of the list. shortcut: one shift for every way and no other weekday; real timetables replace it.
  const whenNow = when();
  if (DATA.ways && whenNow.when !== "now") {
    const mm = function (s) { const p = s.split(":"); return +p[0] * 60 + +p[1]; };
    const hm = function (n) { n = ((n % 1440) + 1440) % 1440; return String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0"); };
    const ws = DATA.ways.search.ways, t = mm(whenNow.time);
    const off = whenNow.when === "leave_after" ? t - Math.min.apply(null, ws.map(function (w) { return mm(w.dep); }))
      : t - Math.max.apply(null, ws.map(function (w) { return mm(w.arr_door); }));
    ws.forEach(function (w) {
      const d = ((mm(w.dep) + off) % 1440 + 1440) % 1440;
      w.dep = hm(mm(w.dep) + off);
      w.arr_door = hm(mm(w.arr_door) + off);
      w.night = (d >= 1380 || d < 330) && w.legs.some(function (l) { return ["train", "bus", "coach", "underground", "tram"].indexOf(l.mode) !== -1; });
      w.legs.forEach(function (l) { delete l.run; }); // the runs of runs.js are those of 07:45: not this hour
    });
  }
  // The day the ways are for: the day chosen, or today.
  function whenDay() { return whenNow.when === "now" ? DATA.clock.iso : whenNow.date; }

  // The tickets booked in the product (Marco, 2026-12-13), kept in this browser as the trips saved: [{id, way, to, day, dep,
  // legs[{text, operator, line, colour, fare, ticket, item, dep, arr, from, to, code}], total, paid}].
  const BOOKED_KEY = "commute.booked";
  function booked() { try { return JSON.parse(localStorage.getItem(BOOKED_KEY)) || []; } catch (e) { return []; } }
  function addBooked(b) { try { localStorage.setItem(BOOKED_KEY, JSON.stringify([b].concat(booked()))); } catch (e) {} }
  // The news of Alerts already opened, by id, kept in this browser (Marco, 2026-12-18): a dot on each card not read, their
  // number on the bell of Alerts; none with no usual trip (Alerts then shows the way to make one).
  const READ_KEY = "commute.alerts_read";
  function alertsRead() { try { return JSON.parse(localStorage.getItem(READ_KEY)) || []; } catch (e) { return []; } }
  function readAlert(id) {
    const r = alertsRead(); if (r.indexOf(id) !== -1) return;
    try { localStorage.setItem(READ_KEY, JSON.stringify(r.concat([id]))); } catch (e) {}
    document.dispatchEvent(new Event("alerts-read"));
  }
  // The notifications of Alerts (Marco, 2026-12-18), each leading to the trips it touches ({t, on, leg}): first a leg
  // late or cancelled on the next day of a saved trip, from the scenario, the same the trip shows, at the hour of the
  // mock clock; then the news announced, which touch every trip ("all") or those whose way runs on a line.
  function alertItems() {
    if (!scenario.setup || !window.DATA.alerts || !window.DATA.ways) return [];
    const A = T.alerts, trips = savedTrips(), items = [];
    const wayOf = function (t, iso) { const id = iso ? tripWay(t, iso) : t.way; return DATA.ways.search.ways.find(function (w) { return w.id === id; }); };
    trips.forEach(function (t) {
      const d = nextDay(t.repeat, t.done), iso = d && d.toISOString().slice(0, 10), w = d && wayOf(t, iso);
      (w ? w.legs : []).forEach(function (l, i, legs) {
        const p = legProblem(l, i, legs);
        if (!p) return;
        const run = DATA.runs[l.run], s = run.by_scenario[scenario.data || scenarioKey];
        const v = Object.assign({}, run, s, { usual: run.usual_platform, reason: (s.reason || "").toLowerCase(), trip: t.name });
        items.push({ id: ["leg", scenarioKey, t.id, iso, i].join("-"), date: dayName(d), title: p.text, text: fill(p.state === "late" ? A.leg_late_text : A.leg_cancelled_text, { trip: t.name }),
          body: (p.state === "late" ? A.late_body : A.cancelled_body).map(function (x) { return fill(x, v); }),
          sent: fill(A.sent_today, { time: scenario.now }), trips: [{ t: t, on: iso, leg: i }] });
      });
    });
    DATA.alerts.announced.forEach(function (n) {
      const hit = trips.filter(function (t) { const w = wayOf(t); return n.affects === "all" || (w && w.route.some(function (r) { return r.line === n.affects; })); });
      items.push(Object.assign({}, n, { sent: n.sent, trips: hit.map(function (t) { return { t: t }; }) }));
    });
    return items;
  }
  function alertsUnread() {
    const r = alertsRead();
    return alertItems().filter(function (a) { return r.indexOf(a.id) === -1; }).length;
  }
  if (fresh) { try { localStorage.removeItem(READ_KEY); } catch (e) {} }
  if (fresh) { try { localStorage.removeItem(BOOKED_KEY); sessionStorage.removeItem(WHEN_KEY); localStorage.removeItem(HERE_KEY); sessionStorage.removeItem(START_KEY); } catch (e) {} }

  // Real ways for the From and To the tester enters (Marco, 2026-12-14: the results depend on From and To), outside the
  // scenarios set up from the data: public transport from Transitous (api.transitous.org, a free router on the open
  // timetables of Europe, no key), the car from OSRM (router.project-osrm.org); the places from Transitous' geocoder.
  // Converted into ways of the shape of ways.js, so that the detail, the trip started and saving work on them; kept in
  // this browser (commute.found) with the mock ways, and the last search for the visit (commute.results). No price is
  // known: an estimate is given, by the minutes of each ride, so that they can be booked (Marco, 2026-12-18). shortcut: public demo services for light use; the date is today's
  // real date (the timetables are real), the hour the mock clock's or the one chosen.
  const FOUND_KEY = "commute.found", RESULTS_KEY = "commute.results", PLACES_KEY = "commute.places2"; // 2: by address, not by the name of a favourite
  function realSearch() { return !scenario.setup; }
  function readJSON(store, k, d) { try { return JSON.parse(store.getItem(k)) || d; } catch (e) { return d; } }
  function writeJSON(store, k, v) { try { store.setItem(k, JSON.stringify(v)); } catch (e) {} }
  const places = readJSON(sessionStorage, PLACES_KEY, {});
  function geocode(text, near) {
    // A favourite address is searched by its address, not its name (Marco, 2026-12-14: "Home" was found in Scotland).
    const door = (profile.doors || []).find(function (d) { return d.name === text; });
    const q = door ? door.place : text;
    if (places[q]) return Promise.resolve(places[q]); // kept by the address searched
    return fetch("https://api.transitous.org/api/v1/geocode?text=" + encodeURIComponent(q) + (near ? "&place=" + near.lat + "," + near.lon : ""))
      .then(function (r) { return r.json(); })
      .then(function (list) {
        const p = list && list[0];
        if (!p) return null;
        places[q] = { lat: p.lat, lon: p.lon };
        writeJSON(sessionStorage, PLACES_KEY, places);
        return places[q];
      });
  }
  // The address of a point, "Via Conegliano 8, Milano" (Marco, 2026-12-14: a trip saved from "Your position" keeps the
  // address it was saved at); kept with its point, so that it is found again as a start. A promise; null if none.
  function addressOf(h) {
    return fetch("https://api.transitous.org/api/v1/reverse-geocode?place=" + h.lat + "," + h.lon + "&type=ADDRESS")
      .then(function (r) { return r.json(); })
      .then(function (list) {
        const p = list && list[0];
        if (!p) return null;
        const city = (p.areas || []).filter(function (a) { return a.default; }).map(function (a) { return a.name; })[0];
        const text = (p.street ? p.street + (p.houseNumber ? " " + p.houseNumber : "") : p.name) + (city ? ", " + city : "");
        rememberPlace(text, h);
        return text;
      }).catch(function () { return null; });
  }
  // Places for what is typed, from the real address search (Marco, 2026-12-14: "Padova" found only "Via Padova, Milan"
  // in the places of four cities): any city, address or stop, near the commuter first. lookedUp(q) gives what is known
  // (undefined until asked); lookup(q) asks, after a pause in the typing, and resolves when the answer is in.
  const looked = {};
  let lookTimer = null;
  function lookedUp(q) { return looked[q.toLowerCase()]; }
  function lookup(q) {
    const key = q.toLowerCase();
    clearTimeout(lookTimer);
    return new Promise(function (done) {
      lookTimer = setTimeout(function () {
        const near = realHere() || (start() && places[start()]);
        fetch("https://api.transitous.org/api/v1/geocode?text=" + encodeURIComponent(q) + (near ? "&place=" + near.lat + "," + near.lon : ""))
          .then(function (r) { return r.json(); })
          .then(function (list) {
            looked[key] = (list || []).slice(0, 6).map(function (p) {
              const areas = p.areas || [], city = (areas.filter(function (a) { return a.default; })[0] || {}).name || "";
              const region = (areas.filter(function (a) { return a.adminLevel === 4; })[0] || {}).name || "";
              const kind = p.type === "ADDRESS" ? "address" : p.type === "STOP" ? "stop" : p.name === city ? "city" : "place";
              const name = p.type === "ADDRESS" ? (p.street || p.name) + (p.houseNumber ? " " + p.houseNumber : "") : p.name;
              return { kind: kind, text: kind === "city" || !city ? name : name + ", " + city, sub: T.place.kinds[kind] + " · " + (kind === "city" ? region || city : city), at: { lat: p.lat, lon: p.lon } };
            }).filter(function (x, i, all) { return all.findIndex(function (y) { return y.text === x.text; }) === i; })
              .sort(function (a, b) { return (b.kind === "city") - (a.kind === "city"); }); // a city first, as typed most often
          })
          .catch(function () { looked[key] = []; })
          .then(done);
      }, 300);
    });
  }
  function rememberPlace(text, at) { if (!text || !at) return; places[text] = { lat: at.lat, lon: at.lon }; writeJSON(sessionStorage, PLACES_KEY, places); }
  // Google's encoded polyline, at 10^precision.
  function decode(str, precision) {
    const f = Math.pow(10, precision || 6), out = [];
    let i = 0, lat = 0, lon = 0;
    while (i < str.length) {
      [0, 1].forEach(function (k) {
        let r = 0, s = 0, b;
        do { b = str.charCodeAt(i++) - 63; r |= (b & 31) << s; s += 5; } while (b >= 32);
        const d = r & 1 ? ~(r >> 1) : r >> 1;
        if (k) lon += d; else lat += d;
      });
      out.push([lat / f, lon / f]);
    }
    return out;
  }
  // The means of a leg: [mode of the map and the colours, id of modes.js, word before the line].
  const KIND = { HIGHSPEED_RAIL: ["train", "high_speed", "High-speed"], LONG_DISTANCE: ["train", "high_speed", "Intercity"],
    NIGHT_RAIL: ["train", "regional", "Night train"], REGIONAL_FAST_RAIL: ["train", "regional", "Regional express"],
    REGIONAL_RAIL: ["train", "regional", "Regional"], SUBURBAN: ["train", "regional", "Suburban"], RAIL: ["train", "regional", "Train"],
    SUBWAY: ["underground", "underground", "M"], METRO: ["underground", "underground", "M"], TRAM: ["tram", "tram", "Tram"],
    BUS: ["bus", "bus", "Bus"], COACH: ["coach", "coach", "Coach"], FERRY: ["bus", "bus", "Ferry"] };
  function operatorOf(name) {
    const n = (name || "").toLowerCase();
    return /trenitalia/.test(n) ? "trenitalia" : /italo|ntv/.test(n) ? "italo" : /^atm\b/.test(n) ? "atm" : /flix/.test(n) ? "flixbus" : /blablacar/.test(n) ? "blablacar" : /^atv\b/.test(n) ? "atv" : undefined;
  }
  function sane(path, a, b) {
    const pad = 0.2 + Math.max(Math.abs(a.lat - b.lat), Math.abs(a.lon - b.lon));
    return path && path.every(function (q) { return Math.abs(q[0] - (a.lat + b.lat) / 2) <= pad && Math.abs(q[1] - (a.lon + b.lon) / 2) <= pad; }) ? path : null;
  }
  function clock(iso) { const d = new Date(iso); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); }
  function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function wayOf(it, fromName, toText) {
    const toName = toText.split(",")[0];
    let prevEnd = null;
    const legs = [], route = [];
    it.legs.forEach(function (l) {
      const k = KIND[l.mode], mode = l.mode === "WALK" ? "walk" : k ? k[0] : "bus";
      const minutes = Math.max(1, Math.round(l.duration / 60));
      const r = l.routeShortName || "", trip = l.tripShortName || "";
      const leg = { mode: mode, minutes: minutes };
      if (mode === "walk") leg.text = minutes + " min";
      else if (mode === "train") leg.text = k[2] + " " + (trip || r);
      else if (mode === "underground") leg.text = /^\d+$/.test(r) ? "M" + r : r || "Metro";
      else leg.text = (k ? k[2] : "Bus") + (r ? " " + r : "");
      if (mode !== "walk") {
        leg.kind = k ? k[1] : "bus";
        leg.operator = operatorOf(l.agencyName);
        leg.agency = l.agencyName;
        if (r && r.length <= 4) leg.line = r; // a line badge for a short name; a long one stays in the text
        if (l.routeColor && /^f+$/i.test(l.routeTextColor || "ffffff")) leg.colour = "#" + l.routeColor; // white text on it
        leg.from = l.from.name; leg.to = l.to.name; leg.dep = clock(l.startTime); leg.arr = clock(l.endTime);
        if (l.headsign) leg.headsign = l.headsign;
        // The stops in between, for "More details" of the trip under way (Marco, 2026-12-14).
        leg.stops = (l.intermediateStops || []).map(function (s) { return { name: s.name, lat: s.lat, lon: s.lon, time: clock(s.arrival || s.departure) }; });
        leg.from_at = { lat: l.from.lat, lon: l.from.lon }; leg.to_at = { lat: l.to.lat, lon: l.to.lon };
      }
      const wait = prevEnd ? Math.round((new Date(l.startTime) - prevEnd) / 60000) : 0;
      if (wait > 0) leg.wait_before = wait;
      prevEnd = new Date(l.endTime);
      legs.push(leg);
      // A shape that strays far from its two stops is broken in the data (Marco, 2026-12-14: a tram of Milan drawn to the
      // Gulf of Guinea): left out, the leg drawn straight from stop to stop.
      const path = sane(l.legGeometry ? decode(l.legGeometry.points, +l.legGeometry.precision) : null, l.from, l.to);
      route.push({ name: l.from.name === "START" ? fromName : l.from.name, lat: l.from.lat, lon: l.from.lon, mode: mode, path: path });
    });
    const last = it.legs[it.legs.length - 1].to;
    route.push({ name: toName, lat: last.lat, lon: last.lon });
    const rides = legs.filter(function (l) { return l.mode !== "walk"; });
    const modes = []; rides.forEach(function (l) { if (modes.indexOf(l.kind) === -1) modes.push(l.kind); });
    const ops = []; rides.forEach(function (l) { if (l.agency && ops.indexOf(l.agency) === -1) ops.push(l.agency); });
    // A price for each ride, so that the way can be booked as the mock ones (Marco, 2026-12-18: "Book for" on the QR code
    // of the pitch). shortcut: an estimate, a flat urban fare and a train by its minutes; real fares need the operators' APIs.
    rides.forEach(function (l) {
      const eur = l.mode === "train" ? Math.max(2.5, Math.round(l.minutes * 2.2) / 10) : l.minutes > 60 ? Math.round(l.minutes) / 10 : 1.7;
      l.fare = "€ " + eur.toFixed(2); l.ticket = "qr";
    });
    const cost = rides.reduce(function (s, l) { return s + Number(l.fare.slice(2)); }, 0);
    const price = rides.length ? "€ " + cost.toFixed(2) : null;
    return { id: "R" + hash(fromName + "|" + toText + "|" + it.startTime + "|" + legs.map(function (l) { return l.text; }).join()),
      real: true, to: toText, source: "Timetable (Transitous)", label: rides.map(function (l) { return l.text; }).join(", ") || T.ways.walk_only,
      modes: modes, legs: legs, route: route, dep: clock(it.startTime), arr_door: clock(it.endTime), minutes: Math.round(it.duration / 60),
      fare: price, price: price, operators: ops.join(", "), back_home: null, fullness: null };
  }
  function carWay(r, a, b, fromName, toText, at, arriveBy) {
    const minutes = Math.round(r.duration / 60), km = Math.round(r.distance / 1000);
    const dep = arriveBy ? new Date(at - minutes * 60000) : at, arr = arriveBy ? at : new Date(+at + minutes * 60000);
    return { id: "R" + hash("car|" + fromName + "|" + toText + "|" + dep.toISOString()), real: true, to: toText, source: "Roads (OSRM)",
      label: T.ways.car_only, modes: ["car"], legs: [{ mode: "car", text: "Car " + km + " km", minutes: minutes }],
      route: [{ name: fromName, lat: a.lat, lon: a.lon, mode: "car", path: r.geometry.coordinates.map(function (c) { return [c[1], c[0]]; }) }, { name: toText.split(",")[0], lat: b.lat, lon: b.lon }],
      dep: clock(dep), arr_door: clock(arr), minutes: minutes, fare: null, price: null, operators: "", back_home: null, fullness: null };
  }
  // The ways from the start (typed, or the position) to `to`, at the time chosen: a promise of their ids, kept for the visit.
  function findWays(to) {
    const w = when(), from = start();
    const address = function (t) { const d = (profile.doors || []).find(function (x) { return x.name === t; }); return d ? d.place : t; };
    const key = [from ? address(from) : "here", address(to), w.when, w.date || "", w.time || ""].join("|"); // a favourite by its address
    const last = readJSON(sessionStorage, RESULTS_KEY, null);
    if (last && last.key === key) return Promise.resolve(last.ids);
    const t = (w.when === "now" ? scenario.now : w.time).split(":").map(Number);
    const days = w.when === "now" ? 0 : Math.round((new Date(w.date + "T12:00:00") - new Date(DATA.clock.iso + "T12:00:00")) / 864e5);
    const at = new Date(); at.setDate(at.getDate() + days); at.setHours(t[0], t[1], 0, 0);
    const arriveBy = w.when === "arrive_by", fromName = from ? from.split(",")[0] : T.place.position;
    return Promise.resolve(from ? geocode(from) : realHere()).then(function (a) {
      return geocode(to, a).then(function (b) {
        if (!a || !b) throw new Error("place");
        const transit = fetch("https://api.transitous.org/api/v5/plan?fromPlace=" + a.lat + "," + a.lon + "&toPlace=" + b.lat + "," + b.lon +
          "&time=" + encodeURIComponent(at.toISOString()) + "&arriveBy=" + arriveBy + "&maxPreTransitTime=1800&maxPostTransitTime=1800") // up to 30 min on foot at each end
          .then(function (r) { return r.json(); }).then(function (j) { return (j.itineraries || []).map(function (it) { return wayOf(it, fromName, to); }); })
          .catch(function () { return []; });
        const car = fetch("https://router.project-osrm.org/route/v1/driving/" + a.lon + "," + a.lat + ";" + b.lon + "," + b.lat + "?overview=full&geometries=geojson")
          .then(function (r) { return r.json(); }).then(function (j) { return j.routes && j.routes[0] ? [carWay(j.routes[0], a, b, fromName, to, at, arriveBy)] : []; })
          .catch(function () { return []; });
        return Promise.all([transit, car]);
      });
    }).then(function (both) {
      const ways = both[0].concat(both[1]);
      if (!ways.length) throw new Error("none");
      const ids = ways.map(function (x) { return x.id; });
      const kept = readJSON(localStorage, FOUND_KEY, []).filter(function (x) { return ids.indexOf(x.id) === -1; });
      writeJSON(localStorage, FOUND_KEY, ways.concat(kept).slice(0, 80));
      writeJSON(sessionStorage, RESULTS_KEY, { key: key, ids: ids });
      DATA.ways.search.ways = DATA.ways.search.ways.filter(function (x) { return ids.indexOf(x.id) === -1; }).concat(ways);
      return ids;
    });
  }
  // "Take the next <bus>" (Marco, 2026-12-14): the same way, its leg k on the next run of the line, the legs after it
  // later by as much; kept as a way found, and switched to for that day: the trip under way goes on by it, or the saved
  // trip takes it on that day. Returns the page of the trip of that day.
  function takeNext(w, k, trip, day) {
    const l = w.legs[k], next = laterRun(l), mm = function (s) { const p = s.split(":"); return +p[0] * 60 + +p[1]; };
    if (!next) return null;
    const off = mm(next.dep) - mm(l.dep);
    const hm = function (s) { if (!s) return s; const n = (mm(s) + off + 1440) % 1440; return String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0"); };
    const c = JSON.parse(JSON.stringify(w));
    c.id = w.id + "n" + next.dep.replace(":", "");
    c.arr_door = hm(c.arr_door); c.arr = hm(c.arr); c.minutes = (c.minutes || 0) + off;
    c.legs[k].wait_before = (c.legs[k].wait_before || 0) + off; // a longer wait for the next run
    delete c.legs[k].run; // not the run cancelled any more
    c.legs.slice(k).forEach(function (x) { x.dep = hm(x.dep); x.arr = hm(x.arr); (x.stops || []).forEach(function (s) { s.time = hm(s.time); }); });
    c.real = true;
    writeJSON(localStorage, FOUND_KEY, [c].concat(readJSON(localStorage, FOUND_KEY, []).filter(function (x) { return x.id !== c.id; })).slice(0, 80));
    DATA.ways.search.ways = DATA.ways.search.ways.filter(function (x) { return x.id !== c.id; }).concat([c]);
    if (trip === "active") {
      const a = activeTrip();
      setActive({ way: c.id, dest: a.dest, from: a.from, started: Date.now(), simulate: drill });
    } else saveTrips(savedTrips().map(function (t) { return t.id === trip ? Object.assign(t, { switch: { day: day, way: c.id } }) : t; }));
    return href("save.html", { trip: trip, on: day, from: trip === "active" ? "" : "map" });
  }
  // "On time", a badge with a green dot under the pill of a trip with no problem (Marco, 2026-12-14).
  function onTimeBadge() {
    const b = el("span", "next-trip next-ok");
    b.appendChild(el("span", "ok-dot")).setAttribute("aria-hidden", "true");
    b.appendChild(el("span", "", T.today.on_time));
    return b;
  }
  // The button "Take the next <bus>" by leg k of way w, asked first in a dialog, then the trip of that day with the new
  // times (Marco, 2026-12-14). `ask` is a <confirm-choice> on the page.
  function takeNextButton(w, k, trip, day, ask) {
    const l = w.legs[k], next = laterRun(l), TD = T.today;
    const b = el("button", "button button-small button-secondary leg-alts", fill(TD.take_next, { line: l.text }));
    b.type = "button";
    b.addEventListener("click", function () {
      const mm = function (s) { const p = s.split(":"); return +p[0] * 60 + +p[1]; };
      ask.ask(fill(TD.take_next_q, { line: l.text }), fill(TD.take_next_text, { dep: next.dep, n: mm(next.dep) - mm(l.dep), day: trip === "active" ? TD.day_today : dayName(new Date(day + "T12:00:00")) }), function () {
        const go = takeNext(w, k, trip, day);
        if (go) location.href = go;
      }, { yes: TD.take_next_yes, no: TD.cancel, yesRight: true });
    });
    return b;
  }
  function results() { const r = readJSON(sessionStorage, RESULTS_KEY, null); return r ? r.ids : []; }
  // The real ways found before, next to the mock ones, so that a way opened, started or saved is found again by its id.
  // In every scenario (Marco, 2026-12-14: a trip in progress or saved on a real way opened from a scenario set up); the
  // lists of the scenarios set up leave the real ways out.
  if (DATA.ways) DATA.ways.search.ways = DATA.ways.search.ways.concat(readJSON(localStorage, FOUND_KEY, []).map(function (w) {
    w.route.forEach(function (p, i) { if (p.path && w.route[i + 1]) p.path = sane(p.path, p, w.route[i + 1]); }); // kept before the check
    return w;
  }));
  // The page of Plan seen last, the results of a destination or a way opened from them, so that the tab Plan goes back to
  // it from another section, as from Tickets after a booking (Marco, 2026-12-19): {file, q} or null, for the visit.
  const PLAN_KEY = "commute.plan_page";
  if (fresh) { try { sessionStorage.removeItem(PLAN_KEY); } catch (e) {} }
  function planPage() { return readJSON(sessionStorage, PLAN_KEY, null); }
  function keepPlan(p) { writeJSON(sessionStorage, PLAN_KEY, p); }
  // The recent searches of the tester: none the first time, then those made in this visit (Marco, 2026-12-18); the mock
  // ones of recents.js belong to the commuter already set up.
  const RECENTS_KEY = "commute.recents";
  if (fresh) { try { sessionStorage.removeItem(RECENTS_KEY); } catch (e) {} }
  if (!scenario.setup) DATA.recents = readJSON(sessionStorage, RECENTS_KEY, []);
  function setRecents(list) { DATA.recents = list; if (!scenario.setup) writeJSON(sessionStorage, RECENTS_KEY, list); }
  if (fresh) { try { localStorage.removeItem(FOUND_KEY); sessionStorage.removeItem(RESULTS_KEY); sessionStorage.removeItem(PLACES_KEY); } catch (e) {} }

  // The means and the needs offered in the set-up and at registration (Marco, 2026-11-30).
  const options = {
    long: ["high_speed", "regional", "coach", "ridesharing", "car"],
    short: ["walk", "bike", "e_scooter", "bus", "tram", "underground", "taxi", "carsharing", "car"], // car last (Marco, 2026-12-10)
    access: ["step_free", "no_stairs", "no_escalators", "more_time", "least_walking"]
  };
  // The name of a means; walk is not in modes.js, so it is "On foot" from the interface texts.
  function modeName(id) { let n = T.modes[id] || id; DATA.modes.forEach(function (g) { g.modes.forEach(function (m) { if (m.id === id) n = m.name; }); }); return n; }

  // The test (Marco, 2026-12-14): 5 seconds after the trip is started, one of its legs can no longer be made, the
  // first ride after the first leg (else the first ride, else the car); the pages showing it are told ("trip-problem").
  let problemSet = false;
  function scheduleProblem() {
    const a = drill && DATA.ways && activeTrip();
    if (problemSet || !a || !a.started || a.cancelled != null || a.simulate) return;
    problemSet = true;
    setTimeout(function () {
      const now = activeTrip(), w = now && now.way === a.way && DATA.ways.search.ways.find(function (x) { return x.id === a.way; });
      if (!w || now.cancelled != null) return;
      const ride = function (l, n) { return l.mode !== "walk" && n >= 1; };
      let k = w.legs.findIndex(ride);
      if (k < 0) k = w.legs.findIndex(function (l) { return l.mode !== "walk"; });
      if (k < 0) return;
      now.cancelled = k;
      now.problem_at = Date.now(); // the time of the notification (Marco, 2026-12-14)
      now.seen = false; // a red dot on Notifications until they are opened
      setActive(now);
      document.dispatchEvent(new CustomEvent("trip-problem"));
    }, Math.max(0, a.started + 5000 - Date.now()));
  }
  scheduleProblem();

  window.Proto = { T: T, test: test, drill: drill, tripById: tripById, laterRun: laterRun, takeNext: takeNext, onTimeBadge: onTimeBadge, lookup: lookup, lookedUp: lookedUp, takeNextButton: takeNextButton, endTrip: endTrip, scheduleProblem: scheduleProblem, params: params, scenarioKey: scenarioKey, scenario: scenario,
    dataKey: dataKey, at: at, travelDay: travelDay, signal: signal, view: view, tripState: tripState, passenger: passenger, nextTravelDay: nextTravelDay,
    configBar: configBar, head: head, fill: fill, el: el, icon: icon, link: link, href: href, ticketLine: ticketLine, runState: runState, stateClass: stateClass, shell: shell,
    disagreeing: disagreeing, trip: trip, followedTrip: followedTrip,
    choice: choice, effectiveTrip: effectiveTrip, doorName: doorName, legStates: legStates,
    tripDays: tripDays, repeatText: repeatText, repeatDays: repeatDays, legRide: legRide,
    profile: profile, avatar: avatar, registered: registered, saveRegistration: saveRegistration, options: options, modeName: modeName,
    savedTrips: savedTrips, saveTrips: saveTrips, activeTrip: activeTrip, setActive: setActive, tripWay: tripWay, legProblem: legProblem, withSwitch: withSwitch, nextDay: nextDay, dayName: dayName, history: history, addHistory: addHistory,
    realHere: realHere, locate: locate, realRoute: realRoute, placeOf: placeOf, addressOf: addressOf, rememberPlace: rememberPlace, setRecents: setRecents, planPage: planPage, keepPlan: keepPlan, savedLike: savedLike, freeName: freeName, realSearch: realSearch, findWays: findWays, results: results, start: start, setStart: setStart, needStart: needStart, when: when, setWhen: setWhen, whenDay: whenDay, booked: booked, addBooked: addBooked, alertsRead: alertsRead, readAlert: readAlert, alertItems: alertItems, alertsUnread: alertsUnread };
})();

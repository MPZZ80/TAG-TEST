/*
 * Dataset: payments
 * What it holds: the payment methods of the mock commuter (SPEC-01, Account and first opening), entered at registration
 *   or later in the set-up: fake data, nothing is charged. With nothing set up, there are none.
 * Used by: welcome.html (<account-entry> with <payment-method>), setup.html (<setup-flow>, step Payment)
 * Fields: [{id, kind ("card" or "paypal"), name, first}]
 * Source: mock; the card number is a test number, the PayPal account a fake address
 * Updated: 2026-11-30
 */
window.DATA = window.DATA || {};
DATA.payments = [
  { id: "PM1", kind: "card",   name: "Visa ending 4242, expires 08/29", first: true },
  { id: "PM2", kind: "paypal", name: "PayPal, alex.bianchi@example.com", first: false }
];

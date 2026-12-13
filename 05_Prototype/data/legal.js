/*
 * Dataset: legal
 * What it holds: the Terms of Use and the Privacy Notice accepted at registration (SPEC-01, Account and first opening),
 *   each a title and its sections; placeholder text, written to look real, not reviewed by a lawyer
 * Used by: welcome.html (<account-entry> with <legal-page>)
 * Fields: {terms, privacy}: {title, updated, sections: [{heading, text}]}
 * Source: mock
 * Updated: 2026-12-09
 */
window.DATA = window.DATA || {};
DATA.legal = {
  terms: {
    title: "Terms of Use",
    updated: "Last updated: 1 December 2026",
    sections: [
      { heading: "1. About these terms", text: "These Terms of Use govern your use of the Commute app and its services. By creating an account you agree to them. If you do not agree, do not use the app." },
      { heading: "2. Your account", text: "You must be at least 16 years old to create an account. Keep your PIN secret: you are responsible for what is done with your account. Tell us at once if you think someone else has used it." },
      { heading: "3. What Commute does", text: "Commute shows the state of your trips from door to door, using information from transport operators and other sources. We show where each fact comes from and how old it is, but we cannot guarantee that the information given by operators is complete, correct or on time." },
      { heading: "4. Tickets and payments", text: "Tickets bought through Commute are sold by the operator that runs the service, under its own conditions of carriage. Commute passes your payment to the operator and does not charge any fee unless it is shown before you pay. Refunds and changes follow the operator's rules." },
      { heading: "5. Compensation claims", text: "Commute can tell you when a delay may give you a right to compensation and take you to the operator's claim form. The claim is filed with the operator, which alone decides on it." },
      { heading: "6. Acceptable use", text: "Do not use the app in a way that breaks the law, harms other people, or interferes with the service, for example by trying to access data that is not yours or by sending automated requests." },
      { heading: "7. Liability", text: "Commute is not liable for missed connections, delays, costs or other losses caused by the transport services or by information received from them. Nothing in these terms limits liability that cannot be limited by law." },
      { heading: "8. Changes and closing your account", text: "We may change these terms; we will tell you in the app at least 30 days before a change takes effect. You can close your account at any time from your profile." },
      { heading: "9. Contact", text: "For any question about these terms write to support@commute.example. These terms are governed by the law of the country where you live, as far as the law allows." }
    ]
  },
  privacy: {
    title: "Privacy Notice",
    updated: "Last updated: 1 December 2026",
    sections: [
      { heading: "1. Who we are", text: "Commute is responsible for the personal data described in this notice. You can reach our data protection officer at privacy@commute.example." },
      { heading: "2. What we collect", text: "The details you give at registration (name, email, PIN), your favourite addresses and usual trips, your travel preferences and needs, the payment methods you add, and, only if you allow it, the position of your phone." },
      { heading: "3. Why we use it", text: "To show the state of your trips and warn you when something changes, to find ways from door to door that suit you, to sell and show your tickets, and to keep your account safe. We do not sell your data and do not use it for advertising." },
      { heading: "4. Your position", text: "Your position is used only while a trip is in progress, to know which leg you are on and to warn you before your stop. You can turn it off at any time in your phone settings; the app keeps working without it, with fewer automatic updates." },
      { heading: "5. Needs for getting around", text: "What you tell us about your needs, for example step-free access, is used only to choose the ways we suggest. It is never shared with operators unless you ask us to book assistance for you." },
      { heading: "6. Who we share it with", text: "Transport operators, only for the tickets you buy and the claims you file; payment providers, to process your payments; and service providers that host our systems in the European Union under contract." },
      { heading: "7. How long we keep it", text: "As long as your account is open. Trip history is deleted after 24 months. When you close your account, your data is deleted within 30 days, except what the law requires us to keep." },
      { heading: "8. Your rights", text: "You can see, correct, download or delete your data, object to its use, and withdraw any consent, from your profile or by writing to us. You can also complain to your data protection authority." }
    ]
  }
};

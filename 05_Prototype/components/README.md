# Prototype Components

The web components of the prototype, one file per component, named after its tag. Each file starts with a comment: the component, the specification that defines it, the specifications that use it, the data it reads and the events it reacts to. A component uses the helpers of `../js/common.js` (`Proto`), so a screen loads `common.js` first, then the components it needs, then its own script.

| File | Component | Defined in | Used by |
| --- | --- | --- | --- |
| `scenario-switch.js` | `<scenario-switch>`: the configurator, in a bar at the top: scenario (Registration opens the splash), where the commuter is (before, leg 1 to 4, after), travel day or not, signal, mobile or desktop view (phone frame, or a hidden gear top right on desktop), and the link to the lock screen; for testing | SPEC-01 | every screen |
| `flow-nav.js` | `<flow-nav>`: on the splash and Log in or register, under the configurator and outside the phone frame, a list of every screen of the registration flow with Previous and Next, to move between them with nothing to fill in; for testing | SPEC-01 | SPEC-01 |
| `fact-line.js` | `<fact-line>`: one fact with its source, time and status | SPEC-01 | SPEC-02, SPEC-04, SPEC-12, SPEC-13 |
| `run-card.js` | `<run-card>`: one run, its state first with an information button when sources disagree, "Why" only for a problem, the facts under "Details" | SPEC-01 | SPEC-02, SPEC-04, SPEC-07 |
| `usual-delay.js` | `<usual-delay>`: how late a run usually is | SPEC-01 | SPEC-02, SPEC-09 |
| `way-search.js` | `<way-search>`: From (at the position) and To as `<place-field>`s, the day, leave after or arrive by and the time, the means (`<mode-picker>`); "Search" opens `results.html`; also on Today when nothing is set up | SPEC-08 | SPEC-08 |
| `mode-picker.js` | `<mode-picker>`: the three groups of means (public transport, cars, bikes and scooters) as checkboxes, all included; the filter button beside each opens a modal to leave out its means one at a time | SPEC-08 | SPEC-08, SPEC-01 |
| `way-facts.js` | `<way-facts>`: on Way detail, what the compact row leaves out: times, full price, the road and tolls of a driven way, what was found in another service, who runs it, how full, the way back, the source | SPEC-08 | SPEC-08, SPEC-15 |
| `way-actions.js` | `<way-actions>`: on Way detail, take the way today (asked first) or save it to the trips (opens the set-up at How often) | SPEC-08 | SPEC-08 |
| `works-note.js` | `<works-note>`: the arrival at the door, planned, expected at real times and with the works | SPEC-09 | SPEC-09 |
| `leg-timing.js` | `<leg-timing>`: each part of the trip, planned and real, with its source | SPEC-09 | SPEC-09 |
| `change-tightness.js` | `<change-tightness>`: how tight the change is against the commuter's rule, on paper and with the usual delay | SPEC-09 | SPEC-09 |
| `way-booking.js` | `<way-booking>`: a way booked as one journey, with one price | SPEC-10 | SPEC-10 |
| `ticket-card.js` | `<ticket-card>`: a ticket held, with `<ticket-show>` and `<ticket-move>` | SPEC-10 | SPEC-10 |
| `ticket-show.js` | `<ticket-show>`: the ticket ready to show in one step, also with no signal | SPEC-10 | SPEC-10 |
| `ticket-move.js` | `<ticket-move>`: the runs or days a ticket can be moved to, with the cost, before yes | SPEC-10 | SPEC-10 |
| `ticket-entry.js` | `<ticket-entry>`: adding a ticket bought elsewhere | SPEC-10 | SPEC-10 |
| `claim-list.js` | `<claim-list>`: the past trips with a delay; "Ask for compensation" only where the operator's conditions are met | SPEC-12 | SPEC-12 |
| `claim-conditions.js` | `<claim-conditions>`: the modal with the operator's conditions, the message that the claim is filed on the operator's website, and "File claim" (does nothing) | SPEC-12 | SPEC-12 |
| `stop-track.js` | `<stop-track>`: on the leg in progress of Today, "N stops to <stop>" with a chevron; the stops on the line of the leg with a moving cursor, delays on the names and the minutes to each | SPEC-14 | SPEC-14, SPEC-04 |
| `lock-trip-card.js` | `<lock-trip-card>`: on the lock screen, the card of the leg under way: means and line, the stops left to get off or to the change, a bar of progress, arrival and minutes left | SPEC-04 | SPEC-04, SPEC-07 |
| `way-summary.js` | `<way-summary>`: on Way detail, the card floating over the map of the way, with `<way-chain>`; pulled up, the legs one by one | SPEC-09 | SPEC-09 |
| `splash-screen.js` | `<splash-screen>`: the placeholder logo, the name, the payoff, and "Create an account" and "Log in" at the bottom | SPEC-01 | SPEC-01 |
| `account-entry.js` | `<account-entry>`: log in, or register in nine steps under a stepper, as chosen on the splash: details, position, preferences, getting around, favourite addresses, channels, a payment method, recap, the PIN; kept in this browser, then Today; with `?edit=<step>`, one step opened from Profile, with no title "Create an account" and no stepper, "Back to Profile" and "Save" | SPEC-01 | SPEC-01 |
| `legal-page.js` | `<legal-page>`: the Terms of Use or the Privacy Notice, full screen (over the phone frame in the mobile view), with the title and Close at the top, opened from the links of Your details | SPEC-01 | SPEC-01 |
| `pin-field.js` | `<pin-field>`: a PIN of 6 characters, one password field drawn as six boxes side by side | SPEC-01 | SPEC-01 |
| `payment-method.js` | `<payment-method>`: a payment method, a fake card (for now the only one); a fake PayPal login beside it with the attribute `paypal`, kept for later; `inline` for a flow with its own Proceed | SPEC-01 | SPEC-01 |
| `fare-advice.js` | `<fare-advice>`: the days expected and the days travelled, corrected one day at a time, the cost of each fare for them, the cheapest and the saving against the fare held | SPEC-11 | SPEC-11 |
| `message-preview.js` | `<message-preview>`: the messages outside the product, as notifications on the lock screen | SPEC-01 | the lock screen, for SPEC-02, SPEC-03, SPEC-05 and later the others |
| `missing-setup.js` | `<missing-setup>`: what is missing and where it is set up | SPEC-01 | every specification |
| `source-gap.js` | `<source-gap>`: two sources that disagree, and the gap, shown in a dialog | SPEC-02 | SPEC-02 |
| `today-trip.js` | `<today-trip>`: the trip followed today divided into legs, each a section leading to its detail on Run, with the change, the arrival at the door, and the choice of the run taken today | SPEC-04 | SPEC-04 |
| `leg-alternatives.js` | `<leg-alternatives>`: the other ways to make a leg that is late or cancelled, in grey; tapping one selects it and shows "Choose" | SPEC-02 | SPEC-02 |
| `leg-map.js` | `<leg-map>`: the map of a leg: route, stops, the vehicle at its simulated live position, the alternatives in grey (one in colour when tapped), blocked points and ways round | SPEC-02 | SPEC-02 |
| `map-base.js` | `MapBase`, a helper (not a component): the grey background of the maps, from `data/map_features.js` | SPEC-02 | `<leg-map>`, `<route-map>` |
| `run-stops.js` | `<run-stops>`: the stops of a run, with planned and expected times | SPEC-02 | SPEC-02 |
| `route-map.js` | `<route-map>`: a sketch of a route from approximate points: an alternative, or a whole way on Way detail | SPEC-02 | SPEC-02, SPEC-09 |
| `confirm-choice.js` | `<confirm-choice>`: asks yes or no in a dialog before anything changes; the words of the buttons can be given | SPEC-01 | SPEC-01 (position at registration), SPEC-02, later SPEC-05, SPEC-10, SPEC-15 |
| `trip-card.js` | `<trip-card>`: one trip door to door, its legs as a `<way-chain>`, leading to its runs | SPEC-01 | SPEC-02, SPEC-17 |
| `alert-settings.js` | `<alert-settings>`: the kinds of event and the moments of a travel day, each with a switch | SPEC-03 | SPEC-03 |
| `alert-log.js` | `<alert-log>`: the alerts sent today, with time, text and source; nothing outside the days of travel | SPEC-03 | SPEC-03 |
| `connection-state.js` | `<connection-state>`: the change ahead, its state, the margin against the commuter's own rule, the next connection that holds | SPEC-07 | SPEC-07 |
| `announced-list.js` | `<announced-list>`: works and strikes announced for coming travel days, and when the commuter is told | SPEC-03 | SPEC-03 |
| `share-updates.js` | `<share-updates>`: "Share updates" with the share icon: the trip's link handed to the phone's share sheet, or a sheet of the prototype's own that sends nothing | SPEC-06 | SPEC-06, on Today (SPEC-04) and every leg of Run (SPEC-02, SPEC-05) |
| `first-trip-cta.js` | `<first-trip-cta>`: the invitation to set up the first trip, leading to the set-up | SPEC-01 | SPEC-01, SPEC-02, SPEC-17 |
| `setup-flow.js` | `<setup-flow>`: the initial set-up step by step: preferences for long and short legs, getting around, doors, trip, how often, own rules, channels, position, payment, done | SPEC-01 | SPEC-01, SPEC-17 |
| `trip-repeat.js` | `<trip-repeat>`: how often a trip is made: once, on set weekdays, some days a week, some days a month | SPEC-01 | SPEC-01, SPEC-17, SPEC-11 |
| `app-bar.js` | `<app-bar>`: the white band at the top, always visible: logo placeholder and name, the mock day, the profile icon to Profile; in the mobile view the phone's status bar above it (time, notch, icons) | SPEC-01 | every screen of the product |
| `tab-bar.js` | `<tab-bar>`: the navigation always at the bottom, Trips, Tickets, Alerts (Today and Trips one section since 2026-12-13), with icons, the section open marked; in the mobile view the phone's home indicator under it | SPEC-01 | every screen of the product |
| `page-head.js` | `<page-head>`: the way back (the NYCTA arrow alone, on the left of the title), the title (it stays under the band and gets smaller while the page scrolls), the line under it with the page's action beside it as a small button, a state badge and the notes of the whole page | SPEC-01 | every screen of the product |
| `profile-summary.js` | `<profile-summary>`: on Profile, one card per element entered at registration and in the set-up, each with "Change" to its screen of the registration (`welcome.html?edit=`), own rules to the set-up | SPEC-01 | SPEC-01 |
| `trip-edit.js` | `<trip-edit>`: one trip's name in a field, its way (`<way-chain>`, "Change the way" to Ways), how often (`<trip-repeat>`), "Save", and "Delete this trip" at the bottom, asked first with `<confirm-choice>` (not kept) | SPEC-17 | SPEC-17 (Edit trip) |
| `trip-list.js` | `<trip-list>`: the trips as `<trip-card>`s; with `manage`, "Edit" by each name, the trip followed today and "Follow today" on the others (not kept) | SPEC-17 | SPEC-04, SPEC-17 |
| `leg-card.js` | `<leg-card>`: a leg with no run of the schedule: on one's own (with `<leg-problem>`) or from a chosen alternative | SPEC-02 | SPEC-02 |
| `sources-dialog.js` | `<sources-dialog>`: the dialog with what each source says, opened from the info button of `<run-card>` | SPEC-02 | SPEC-02 |
| `alternative-detail.js` | `<alternative-detail>`: an alternative's details, its route, the trip with it, the arrival at the door, "Choose this way" | SPEC-02 | SPEC-02 |
| `way-strip.js` | `<way-strip>`: a way as one row of segments, each as long as its leg, the waits in grey with a clock and their minutes | SPEC-01 | SPEC-08 (on the time axis of the ways found, under `<way-chain>`) |
| `door-list.js` | `<door-list>`: the favourite addresses, one box each with its name and address; no box to start, only "Add a favourite address", which opens a dialog: Close top right, the title over a thin line, a name (the first hinted "e.g. Home") and an address, "Cancel" (secondary) above "Save"; each box its name, address and "Delete" (a bin) | SPEC-01 | SPEC-01 (`<account-entry>` step 5, `<setup-flow>`) |
| `place-field.js` | `<place-field>`: a place typed as in Google Maps: "Your position" and the favourites first when focused, the real places of `data/places.js` (OpenStreetMap) as one types, with the keyboard in the mobile view | SPEC-01 | SPEC-01 (set-up), SPEC-08 (`<way-search>`), SPEC-17 |
| `home-map.js` | `<home-map>`: the map of Today with no trip in progress, a light grey vector map (MapLibre) with its labels in Schibsted Grotesk, from the top of the phone to the tab bar, the way chosen drawn on it, the commuter a blue dot in the middle, dragged, pinched, zoomed; a round button back to the position; the credit behind "ⓘ" | SPEC-01 | SPEC-01, SPEC-04 (Today) |
| `dest-search.js` | `<dest-search>`: "Search destination" at the bottom of the map of Today, and the page of the search it opens: favourites, recent destinations, places typed | SPEC-01 | SPEC-01, SPEC-04, SPEC-08 (Today) |
| `trip-ends.js` | `<trip-ends>`: From and To, small, with the dots of the way, no box around them, at the top of the map once a destination is chosen; To opens the search again | SPEC-01 | SPEC-01, SPEC-08 (Today) |
| `when-pick.js` | `<when-pick>`: "Leave now ▾" in the drawer above the results, a dialog as in a map app: Leave or Arrive tabs, hour and minute wheels, the day with ‹ ›, Reset to now, Cancel and Set | SPEC-01 | SPEC-01 (Today) |
| `way-drawer.js` | `<way-drawer>`: the ways to the destination in a drawer from the bottom, with "Save to favourites" / "Delete from favourites" and a banner, and "Options" (long and short distances, "Update results"); with `way`, the detail of one way with "Back to results" and Start, Save and Book | SPEC-01 | SPEC-01, SPEC-08 (Today), SPEC-09 (Way detail) |
| `way-list.js` | `<way-list>`: the ways of the drawer in one list, each card opening its detail, each with its own timeline (times above, words always written) (outside the data scenarios, the real ways of the last search, Marco 2026-12-14) | SPEC-01 | SPEC-01, SPEC-08 (Today) |
| `way-legs.js` | `<way-legs>`: a way step by step as in Google Maps: dots and lines, walking and waiting between rides, a pin at the door; in the drawer of Way detail opened from Today | SPEC-01 | SPEC-01, SPEC-09 (Way detail) |
| `trip-live.js` | `<trip-live>`: a trip started: the legs as cards to swipe straight on the map above the tab bar, small dots under them (the leg in sight marked), from the leg where the commuter is, "More details" with the stops and times; "You have arrived" at the end | SPEC-01 | SPEC-01 (Today, `?live=`) |
| `trip-save.js` | `<trip-save>`: the page Save a trip: From and To, the way as in the results, an optional name, the date, a repeat as in a calendar app, "Save"; for a trip saved, also "Delete this trip" and "Start the trip" | SPEC-01 | SPEC-01 (Save a trip) |
| `repeat-pick.js` | `<repeat-pick>`: "Repeat", "Does not repeat ⌄" and its menu (every day, week, month, year, Custom…), Custom in a dialog (start, every n, weekdays, end) | SPEC-01 | SPEC-01 (Save a trip) |
| `saved-trips.js` | `<saved-trips>`: in Profile, the trips saved with their next day, "Open" and "Delete", and the history of the trips started and not saved | SPEC-01 | SPEC-01 (Profile) |
| `next-trip.js` | `<next-trip>`: at the top of the map of Today, "Next trip · <day> · <name>" or "Saved trips (n)", with "Line works from <day>" under it when the works touch its railway | SPEC-01 | SPEC-01 (Today) |
| `trip-book.js` | `<trip-book>`: the page Book a trip: what is booked leg by leg with estimated prices, the total, the payment method, "Confirm and pay"; then "Booked" | SPEC-01 | SPEC-01 (Book a trip) |
| `booked-tickets.js` | `<booked-tickets>`: on Tickets, the trips with tickets (mock and booked here), each with its day, destination, means and number of tickets; a trip (`?trip=`, or the only one) shows one card per leg with its ticket, a card opens its QR code big; for a ride shared, "Open in <service>" | SPEC-01 | SPEC-01, SPEC-10 (Tickets) |
| `qr-code.js` | `<qr-code>`: a QR code drawn from a ticket's code (looks like one, is not one) | SPEC-01 | SPEC-01 (`<booked-tickets>`) |
| `phone-keyboard.js` | `<phone-keyboard>`: the phone's keyboard drawn at the bottom of the phone in the mobile view of a desktop browser while any text field has the focus (never on a real phone or tablet, Marco, 2026-12-13), letters and "123" numbers; under a dialog, which moves up, far enough that the field, its error and its suggestions stay above the keys; not in the app view; also `Proto.keyboard` | SPEC-01 | every page, on its own; `<place-field>` |
| `way-chain.js` | `<way-chain>`: a way as a chain of its legs, as in Google Maps: means icon, operator mark (`data/operators.js`), line badge in the line's colour, the minutes of a leg with no line, "›" between legs | SPEC-01 | SPEC-08 (each row of `<way-results>`), SPEC-09 (`<way-summary>`), SPEC-17 (`<trip-card>`) |
| `way-results.js` | `<way-results>`: the ways found in three tabs by group of means (public transport first, each with its fastest time), one row each as in Google Maps (total time large with the price under it, times, `<way-chain>`, the strip on the time axis), the best for the commuter first, the means left out leaving their ways out; rows open Way detail, or are picked in the set-up; the road and tolls of a driven way by its price | SPEC-08 | SPEC-08, SPEC-01, SPEC-15 |
| `ticket-list.js` | `<ticket-list>`: the tickets held, the way to book, adding a ticket bought elsewhere | SPEC-10 | SPEC-10 |
| `screen-index.js` | `<screen-index>`: the starting notifications and the list of the screens, for review | Prototype_Instructions.md, section 9 | `index.html` |
| `lock-phone.js` | `<lock-phone>`: the fake phone of the lock screen, holding `<message-preview>` | SPEC-01 | the lock screen |

- Every icon is a Pictogrammers Material Design Icon drawn by `Proto.icon(name)` of `../js/common.js` (`06_Design/Style.md`, Icons); a component never draws its own.

- The screens' scripts only place components and pass them what they need; every part of a page is a component (2026-11-23).
- Only the components of the screens built so far are here; the others are described in the specifications (`../../04_Specifications/`, section "Architecture") and are added when their screen is built.

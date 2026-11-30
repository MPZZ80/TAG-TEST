---
source: Claude
date: 2026-11-30 20:52
method: synthesis
status: draft
grade: n/a
confidence: n/a
tags: [design, internal, output, planning, mode-choice, tools, habit]
related: [US-F-04_one-search-one-booking.md, US-F-10_car-against-train-office.md, F-04_one-search-one-booking.md, F-10_car-against-train-office.md, HMW-06_help-verona-milan-commuter-booking.md, HMW-07_let-verona-milan-commuter-he.md, HMW-13_help-como-commuter-looking-timetables.md, SPEC-00_overview.md, SPEC-01_foundation.md, SPEC-09_times-that-can-be-kept.md, SPEC-04_todays-trip-at-a-glance.md, SPEC-05_ways-out-when-the-trip-breaks.md, SPEC-10_tickets-that-work-when-needed.md, SPEC-17_trips.md, OQ-19_a-lift-as-a-way.md, OQ-20_which-car-costs-are-counted.md, OQ-38_city-traffic-on-the-legs-in-a-city.md, OQ-39_own-or-shared-bike-and-scooter.md]
---

# SPEC-08: Every Way Door to Door

Use this file as a prompt: it describes one behaviour to build within the architecture of the foundation: a frontend-only prototype made of web components, with all data from mock datasets in `data/`.

## User stories served

One row per story this specification serves, copied as written.

| Story ID or feature | Persona | Story | What this specification covers of it |
| --- | --- | --- | --- |
| [F-04](../02_Analysis/03_User_Stories/US-F-04_one-search-one-booking.md) | the Verona–Milan commuter | As the Verona–Milan commuter, booking three or four days ahead and finding the train he wanted sold out, I want every way to make the trip door to door shown with its time and price, and booked as one journey, so that he still finds a train at the time he wants. | Showing every way with time and price; booking as one journey is in SPEC-10 |
| [F-10](../02_Analysis/03_User_Stories/US-F-10_car-against-train-office.md) | the Como commuter | As the Como commuter, looking at the timetables to see whether he can go back from the car to the train, I want the train and the car compared door to door for a given day and departure, on time, cost and arrival home, so that he can see whether the train still brings him back to Como when the working day ends. | All of it |

**Why these stories belong together:** Both stories compare the ways of making one trip, door to door, before travelling.

## Traceability

| | |
| --- | --- |
| **Features** | [F-04](../02_Analysis/02_Features/F-04_one-search-one-booking.md), [F-10](../02_Analysis/02_Features/F-10_car-against-train-office.md) |
| **Touchpoints** | [TP-005](../02_Analysis/01_Touchpoints/TP-005_booking-train-days-ahead.md), [TP-013](../02_Analysis/01_Touchpoints/TP-013_choosing-each-day-means.md), [TP-016](../02_Analysis/01_Touchpoints/TP-016_knowing-public-transport-option.md), [TP-019](../02_Analysis/01_Touchpoints/TP-019_choosing-slower-route-because.md), [TP-020](../02_Analysis/01_Touchpoints/TP-020_booking-online-without-comparing.md), [TP-021](../02_Analysis/01_Touchpoints/TP-021_deciding-combine-means-operators.md), [TP-022](../02_Analysis/01_Touchpoints/TP-022_searching-each-leg-different.md), [TP-065](../02_Analysis/01_Touchpoints/TP-065_topping-up-card-middle.md), [TP-009](../02_Analysis/01_Touchpoints/TP-009_keeping-car-after-pass.md), [TP-010](../02_Analysis/01_Touchpoints/TP-010_weighing-car-against-train.md), [TP-011](../02_Analysis/01_Touchpoints/TP-011_looking-timetables-decide-whether.md), [TP-044](../02_Analysis/01_Touchpoints/TP-044_taking-car-keys-late.md) |
| **Problem questions** | [HMW-06](../03_Ideation/01_How_Might_We/HMW-06_help-verona-milan-commuter-booking.md), [HMW-07](../03_Ideation/01_How_Might_We/HMW-07_let-verona-milan-commuter-he.md), [HMW-13](../03_Ideation/01_How_Might_We/HMW-13_help-como-commuter-looking-timetables.md) |
| **Concepts** | [C06-01](../03_Ideation/02_Ideas/C06-01_nearest-arrival.md), [C06-02](../03_Ideation/02_Ideas/C06-02_sell-warning.md), [C06-03](../03_Ideation/02_Ideas/C06-03_standing-hold.md), [C06-04](../03_Ideation/02_Ideas/C06-04_extra-seats-evening-trains.md), [C06-05](../03_Ideation/02_Ideas/C06-05_waiting-list.md), [C06-06](../03_Ideation/02_Ideas/C06-06_booking-handover.md), [C06-07](../03_Ideation/02_Ideas/C06-07_lift-verona.md), [C06-08](../03_Ideation/02_Ideas/C06-08_any-train-pass.md), [C06-09](../03_Ideation/02_Ideas/C06-09_quota-regulars.md), [C06-10](../03_Ideation/02_Ideas/C06-10_every-seller-together.md), [C06-11](../03_Ideation/02_Ideas/C06-11_someone-finds.md), [C06-12](../03_Ideation/02_Ideas/C06-12_travel-same-morning.md), [S06](../03_Ideation/02_Ideas/S06_alternatives-estimated-delays.md), [C07-01](../03_Ideation/02_Ideas/C07-01_all-ways-one-page.md), [C07-02](../03_Ideation/02_Ideas/C07-02_runs-each-leg.md), [C07-03](../03_Ideation/02_Ideas/C07-03_real-door-time.md), [C07-04](../03_Ideation/02_Ideas/C07-04_only-those-fit.md), [C07-05](../03_Ideation/02_Ideas/C07-05_only-differs.md), [C07-06](../03_Ideation/02_Ideas/C07-06_one-price.md), [C07-07](../03_Ideation/02_Ideas/C07-07_whole-trip-protection.md), [C07-08](../03_Ideation/02_Ideas/C07-08_duty-sell-through.md), [C07-09](../03_Ideation/02_Ideas/C07-09_doors-known.md), [C07-10](../03_Ideation/02_Ideas/C07-10_person-assembles.md), [C07-11](../03_Ideation/02_Ideas/C07-11_regulars-accounts.md), [C07-12](../03_Ideation/02_Ideas/C07-12_lifts-count-way.md), [C13-01](../03_Ideation/02_Ideas/C13-01_side-side-door-door.md), [C13-02](../03_Ideation/02_Ideas/C13-02_evening-times-apply.md), [C13-03](../03_Ideation/02_Ideas/C13-03_home-answer.md), [C13-04](../03_Ideation/02_Ideas/C13-04_latest-office-exit.md), [C13-05](../03_Ideation/02_Ideas/C13-05_trial-week.md), [C13-06](../03_Ideation/02_Ideas/C13-06_mixed-day.md), [C13-07](../03_Ideation/02_Ideas/C13-07_those-moved-back.md), [C13-08](../03_Ideation/02_Ideas/C13-08_colleagues-way-back.md), [C13-09](../03_Ideation/02_Ideas/C13-09_evening-departure-added.md), [C13-10](../03_Ideation/02_Ideas/C13-10_true-cost-both.md), [C13-11](../03_Ideation/02_Ideas/C13-11_earlier-end-train-days.md), [C13-12](../03_Ideation/02_Ideas/C13-12_return-time-holds.md) |
| **Families** | [FAM-03](../03_Ideation/02_Ideas/FAM-03_travellers-report.md) Travellers report, [FAM-04](../03_Ideation/02_Ideas/FAM-04_source-made-visible.md) The source made visible, [FAM-05](../03_Ideation/02_Ideas/FAM-05_honest-uncertainty.md) Honest uncertainty, [FAM-06](../03_Ideation/02_Ideas/FAM-06_times-allow-reality.md) Times that allow for reality, [FAM-08](../03_Ideation/02_Ideas/FAM-08_one-answer-data.md) One answer, not data, [FAM-09](../03_Ideation/02_Ideas/FAM-09_less-way.md) Less in the way, [FAM-14](../03_Ideation/02_Ideas/FAM-14_step-done-them.md) The step done for them, [FAM-15](../03_Ideation/02_Ideas/FAM-15_knows-traveller.md) It knows the traveller, [FAM-18](../03_Ideation/02_Ideas/FAM-18_all-ways-side-side.md) All ways side by side, [FAM-19](../03_Ideation/02_Ideas/FAM-19_trip-one-purchase.md) The trip as one purchase, [FAM-20](../03_Ideation/02_Ideas/FAM-20_place-kept.md) A place kept, [FAM-21](../03_Ideation/02_Ideas/FAM-21_prices-tickets-fit-real.md) Prices and tickets that fit the real use, [FAM-24](../03_Ideation/02_Ideas/FAM-24_more-different-service.md) More or different service, [FAM-25](../03_Ideation/02_Ideas/FAM-25_rules-rights.md) Rules and rights, [FAM-26](../03_Ideation/02_Ideas/FAM-26_travellers-carry-together.md) Travellers carry it together, [FAM-27](../03_Ideation/02_Ideas/FAM-27_change-trip-habit.md) Change the trip or the habit |
| **Stages covered** | planning, before departure, transfer |
| **Marks** | FAM-03 2 · 2 · 3; FAM-04 2 · 1 · 3; FAM-05 2 · 1 · 3; FAM-06 2 · 1 · 3; FAM-08 3 · 1 · 3; FAM-09 2 · 1 · 3; FAM-14 3 · 1 · 3; FAM-15 2 · 3 · 2; FAM-18 3 · 1 · 3; FAM-19 1 · 1 · 1; FAM-20 3 · 1 · 3; FAM-21 2 · 1 · 1; FAM-24 2 · 1 · 1; FAM-25 2 · 1 · 1; FAM-26 1 · 2 · 3; FAM-27 1 · 1 · 0 (valuable · feasible · relevant, by family, from [04_Ideas_prioritization.md](../03_Ideation/02_Ideas/04_Ideas_prioritization.md)) |
| **Foundation** | The things it deals with (way, door); Sources of information |

Concepts and families are references only: the behaviour below comes from the stories.

## Description

Shows every way of making a trip door to door, for a given day and time, side by side: public transport, car, and combinations, each with its time, price and arrival at the door.

## Operating logic

- **Starts when:** The commuter asks for ways between two places for a day and a time to leave after or to arrive by, on the Ways page, on Today when nothing is set up, or in the trip step of the set-up.
- **Needs to know:** The doors (SPEC-01) or places the commuter enters; schedules of the services; travel times by car (third party); prices (operators, third parties); timing of each leg and connection (SPEC-09).
- **Rules:**
  1. List every way that reaches the destination door, side by side, including car and public transport and their combinations. The car between cities is a way of one leg from door to door; the means of each leg follow its kind, in a city or between cities ([SPEC-02](SPEC-02_real-state-of-the-run.md) rule 20). Added by Marco on 2026-11-21.
  2. Show for each: departure, arrival at the door, total time, price, and who runs each leg. The list shows only the legs, the times, the length and the price; the rest is on the Way detail page (rule 13).
  3. When the wanted service is sold out, put first the way arriving closest to the wanted time.
  4. For a return, show when each way brings the commuter back to the door at the end of the working day.
  5. Mark a price that is unknown as unknown.
  6. Let the commuter choose a way for a trip, on its Way detail page: it becomes the trip of the day (SPEC-04), or it is saved to their trips ([SPEC-17](SPEC-17_trips.md)), the free list of trips that replaced the single usual trip on 2026-11-18. Saving opens the set-up at the step that asks how often the trip is made ([SPEC-01](SPEC-01_foundation.md), Initial set-up, step 3; Marco, 2026-11-29).
  7. The two places are typed as in an address search, with suggestions as the commuter types: their favourite addresses (the doors of [SPEC-01](SPEC-01_foundation.md), Initial set-up) first, marked, then the matching addresses and stations. Before the set-up there are no favourites. Marco, 2026-11-22. **As in Google Maps** (Marco, 2026-11-30): two fields, From and To; From starts at the commuter's position, "Your position", and can be changed; focusing either field shows the position (From) and the favourite places first, before anything is typed; typing shows the real places that match, streets, stations, squares, districts and notable places, from a free database (OpenStreetMap, credited under the suggestions); the phone's keyboard comes up as the commuter types (in the prototype's phone frame, a drawn keyboard; [SPEC-01](SPEC-01_foundation.md), `<phone-keyboard>`).
  8. Let the commuter search by a time to leave after or a time to arrive by. Leave after: the earliest departure first. Arrive by: the arrival closest to that time first, the ways that arrive in time before those that arrive late, each late one marked; a sold-out way goes last.
  9. Let the commuter choose which means a way may use, one choice per means, each on or off, as in a map app; ways that use a means turned off are left out, and the product says how many (Marco's note on the moodboard image 1Jelbi-Home, 2026-11-23). Every means is included unless turned off, in three groups as Citymapper has them: **public transport** (high-speed train, regional train, underground, tram, local bus, coach such as FlixBus or Itabus); **cars** (car, car sharing such as Enjoy or Share Now, ride sharing such as BlaBlaCar, taxi); **bikes and scooters** (bike, e-scooter such as Lime or Dott, moped), the vehicles picked up and left in the street, which make the legs inside a city, the first and last mile, where city traffic counts, and never the main leg between cities. Only the three groups are shown, as checkboxes, each turned on or off at once (partly on when some of its means are left out, with "2 of 3"); beside each, a filter button opens a modal with the means of that group, each a checkbox, to leave out one at a time, closed with "Done" (Marco, 2026-11-30). Whether a bike or a scooter is the commuter's own or a shared one is not told apart ([OQ-39](01_Open_Questions/OQ-39_own-or-shared-bike-and-scooter.md)). Walking is always included (Marco, 2026-11-29).
  10. Lay the ways out on one time axis: each way is a row of segments that starts at its departure and is as long as it takes, a segment per leg in the colour of its line or means, walking and waiting in grey (Marco's note on the moodboard images transit-hero and transit-itinerary, 2026-11-23: "i risultati della ricerca disposti in una linea temporale in base a che ora partono e quanto durano"). The axis is long, at a fixed scale (provisional: 5 px a minute at 100% text), wider than the screen: the commuter scrolls it sideways, and the axis with its times every half hour and every row's strip scroll together; each strip runs across the whole row, with a dotted lead-in up to its departure; each wait is a grey segment with a clock and its minutes (Marco, 2026-11-30: "inserisci la durata e metti una iconcina con una clessidra o un orologino") (Marco, 2026-11-30, after the left screen of transit-itinerary: "hai fatto la timeline troppo corta, facciamola più lunga e l'utente può scorrere").
  11. The ways found open on a page of their own, Ways found (PG-18), not on the Ways page, which holds only the search (Marco, 2026-11-29).
  12. Each way found is one row, laid out as the results of Google Maps (Marco, 2026-11-30, from two screenshots of its public transport results): on the left, the total time, large (hours over minutes), and the price under it; on the right, departure – arrival at the door, then the chain of the legs, each with the icon of its means, the mark of the operator that runs it and the badge of its line in the line's colour, "›" between legs, and the minutes by the icon for a leg with no line (walking, a car, a scooter); under the chain, the way on the time axis of rule 10, so the ways can be compared (Marco, 2026-11-30: the time axis stays). The operator marks are drawn from a mock dataset, in place of the real logos. The way that fits the commuter best comes first, marked "Best for you", with why: not sold out, at the door in time (arrive by), within their maximum number of changes once the own rules are set, then one that matches the means the commuter prefers (its longest leg by a means preferred for long legs, the others by preferred means; [SPEC-01](SPEC-01_foundation.md), Initial set-up, Preferences), then the shortest; when it matches, the line says so. The car the whole way is shown when cars are included, but is never "Best for you": the product is not used to be told to drive between cities (Marco, 2026-11-29). With no own rules set, the time alone counts, and the commuter is told so. When none fits, the product says so and the order of the search follows (Marco, 2026-11-29).
  13. For the services of others (ride sharing such as BlaBlaCar, shared scooters and bikes such as Lime), the search is made inside that service, and the way says what it found there and which offer it took: "Searched in BlaBlaCar: 3 found; this one leaves Verona Sud at 07:40, 1 seat left" (Marco, 2026-11-29).
  14. Opening a way found shows its Way detail (PG-06): departure, arrival, total time, the full price, what was found in another service, who runs it, how full, the way back, the source; then "Take this way today" and "Save to your trips", then booking ([SPEC-10](SPEC-10_tickets-that-work-when-needed.md)) and its real times ([SPEC-09](SPEC-09_times-that-can-be-kept.md)).
  15. Walking the whole way is offered only when it is a sensible way to make the trip, not as a way of hours or days between cities, as map apps do (Marco, 2026-11-29); the length up to which it is offered is provisional: 30 minutes.
- **States:** A search has no state; a chosen way becomes a trip (`planned`).
- **The user receives:** Inside the product: the ways side by side.
- **Depends on:** Doors ([SPEC-01](SPEC-01_foundation.md), Initial set-up); Own rules ([SPEC-01](SPEC-01_foundation.md), Initial set-up); Timing of legs and connections ([SPEC-09](SPEC-09_times-that-can-be-kept.md))
- **Provides:** Ways between two places, to [SPEC-01](SPEC-01_foundation.md), [SPEC-17](SPEC-17_trips.md), [SPEC-10](SPEC-10_tickets-that-work-when-needed.md); A way chosen for today, to [SPEC-04](SPEC-04_todays-trip-at-a-glance.md)

## Architecture

- **Pages** (from the information architecture of [SPEC-01](SPEC-01_foundation.md)): **Today (start page)** (PG-01), when nothing is set up: `<way-search>` under "Plan a trip" (Marco, 2026-11-22); **Ways** (PG-05): the search, reached from "Change" on a trip of Trips, with a way back to Trips (Marco, 2026-11-30); **Ways found** (PG-18): the whole page, the ways found by the search of Ways or of Today, with "Change the search" back to Ways (Marco, 2026-11-29); **Way detail** (PG-06): `<way-facts>` and `<way-actions>` for a way found, with [SPEC-09](SPEC-09_times-that-can-be-kept.md) and [SPEC-10](SPEC-10_tickets-that-work-when-needed.md); **Set-up** (PG-15): `<mode-picker>` and `<way-results>` in the trip step ([SPEC-01](SPEC-01_foundation.md)); **Trips** (PG-16): a way saved arrives here through the set-up ([SPEC-17](SPEC-17_trips.md)).
- **Components:**
  - `<way-search>`: From and To as two `<place-field>`s (rule 7), From at the commuter's position, the day, a time to leave after or to arrive by, and `<mode-picker>`; reads `ways.search{from, to, day, when, time}`; reacts to "Search", which opens Ways found (PG-18) with the search in the address (`from`, `to`, `when`, `time`, `exclude`). The places and the day are shown, not kept.
  - `<mode-picker>` (defined here): the three groups of `modes` as checkboxes, all on, each turned on or off at once, partly on ("2 of 3") when some means are left out; beside each, a filter button (sliders icon, named "Choose the means of <group>") that opens a modal with the group's means as checkboxes and "Done"; reads `modes`; sends the means left out. Used by `<way-search>` and the trip step of the set-up.
  - `<way-results>` (defined here): the ways found, one row each (rule 12): total time large with the short price under it, departure – arrival, `<way-chain>`, `<way-strip>` on the time axis, "Best for you" with why, "Arrives after" or "Sold out", what was found in another service; the means left out leave their ways out, and the number left out is said; reads `ways.search`, `profile.own_rules.max_changes` once set up, the search; each row opens its Way detail; with the attribute `choose` (the set-up), each row is selected instead and sends "way-choose".
  - `<way-facts>` (defined here): on Way detail, what the compact row leaves out: departure, arrival at the door, total time, the full price (unknown when not known), what was found in another service, who runs it, how full (unknown when not known), when it brings the commuter back home at the end of the working day, its source.
  - `<way-actions>` (defined here): on Way detail, "Take this way today" (asked first, with `<confirm-choice>`, said so and not kept) and "Save to your trips", which opens the set-up at the step "How often" with the way; nothing for a sold-out way.
  - `<way-chain>`: defined in the foundation ([SPEC-01](SPEC-01_foundation.md), Architecture); reused, in each row of `<way-results>`, above the strip (rule 12).
  - `<way-strip>`: defined in the foundation ([SPEC-01](SPEC-01_foundation.md), Architecture); reused, in each row of `<way-results>` under `<way-chain>`, placed on one long time axis from the earliest departure to the latest arrival (rule 10), scrolled sideways together with the axis and the other rows: it starts at the way's departure, after a dotted lead-in, and is as long as it takes, each segment as long as its leg, the waits in grey; the times of the axis, every half hour, are written above the rows.
  - `<confirm-choice>`: defined in the foundation; asks before a way becomes the trip of today.
- **Datasets:**
  - `ways` (defined in the foundation): `search{from, to, day, when, time, back_after, ways[{id, label, modes[], legs[{mode, text, operator, line, colour, minutes, wait_before}], route[{name, lat, lon, mode}], dep, arr_door, minutes, fare, price, operators, back_home, fullness, sold_out, source, searched{service, found, pick}}]}`; `modes` the ids of `modes` the way uses, walking left out; `legs[].minutes` and `wait_before` the length of each leg and the wait before it, for the time axis; `legs[].operator`, `line`, `colour` who runs the leg (an id of `operators`), the name on its line badge and the line's colour, for `<way-chain>`; `route` the approximate points of the way for its map on Way detail ([SPEC-09](SPEC-09_times-that-can-be-kept.md)); `fare` the short price of the row; `searched` what the search found inside another service; `road` and `tolls[{road, needs, cost}]` for a way the commuter drives, shown by the price ([SPEC-15](SPEC-15_the-route-stays-with-the-driver.md)); `price` or `back_home` null is unknown. Mock ways from the Verona home to the Milan apartment, one per kind of means between the cities: high-speed trains of two operators, a regional, a coach, a ride shared through BlaBlaCar, a shared e-scooter to a regional and a tram, the car the whole way.
  - `operators` (defined in the foundation): the mark of each operator, read by `<way-chain>`.
  - `modes` (defined here): `[{id, name, note, modes[{id, name, examples}]}]`, the three groups (public transport, cars, bikes and scooters) and every means the search may use, with the services of that kind as examples (BlaBlaCar, Lime, FlixBus); the note of the bikes and scooters says they are for the legs inside a city.
  - `profile` (defined in the foundation): `doors`, the favourite addresses.
  - `places` (defined here): `[[name, city, kind]]`, the real places suggested as the commuter types: streets, stations, bus stations, squares and districts, notable places of Milan, Verona, Brescia and Como, extracted from OpenStreetMap (ODbL) on 2026-11-30, in place of an address service.
- **Simulated events:**
  - None: the ways of the search are read from `ways.search`, whatever places are typed; the search inside another service is the `searched` of the way. A way taken today is said so, and not kept; a way saved opens the set-up, whose answers are not kept: Today and Trips show the mock data.

## When things go wrong

- **No doors set:** the commuter types the two places; no favourites are suggested.
- **No price:** shown as unknown.
- **No way found:** the product says so for that day and time.
- **Car times unavailable:** the car way is shown without time, marked.

## Out of scope

Booking the way as one journey (SPEC-10); timing legs at their real length (SPEC-09). Offering a ride on BlaBlaCar when the commuter drives their own car: for a second release (Marco, 2026-11-29); it did not come out of the research; BlaBlaCar is only one of the means.

## Acceptance criteria

- **Given** a day and a time to arrive by **when** the commuter plans **then** every way door to door is shown side by side with time, price, arrival and who runs each leg, the closest arrival first.
- **Given** a time to leave after **when** the commuter searches **then** only the ways leaving from that time are shown, the earliest first.
- **Given** the wanted train is sold out **when** he plans **then** the way arriving closest to his wanted time comes first.
- **Given** an office day ending at 18:00 **when** the Como commuter compares train and car **then** each shows when he would be home.
- **Given** a way whose price is unknown **when** it is shown **then** the price is marked unknown.
- **Given** the coach turned off **when** the commuter searches **then** the way by bus and coach is not shown.
- **Given** the six ways from Verona to Milan **when** they are shown **then** each is a row on the same time axis, starting at its departure and as long as it takes; the axis is wider than the screen, and scrolling one row sideways scrolls the axis and every other row with it.
- **Given** the search on Today with nothing set up **when** the commuter presses "Search" **then** the ways open on Ways found, not on Ways.
- **Given** the ways found **when** they are shown **then** each is one row: the total time large with the price under it, departure – arrival, the legs as a chain of means icons, operator marks and line badges with the walking minutes, and the way on the shared time axis under the chain.
- **Given** a maximum of 2 changes and arrive by 09:30 **when** the ways are shown **then** the car, high-speed train and underground way comes first, marked "Best for you", with why.
- **Given** the car the whole way arriving in time and shorter than the others **when** the ways are shown **then** it is listed, but another way is "Best for you".
- **Given** the car and the coach left out **when** the commuter searches **then** the ways using them are not shown, and the product says 4 were left out.
- **Given** the means **when** the commuter opens the search **then** only three checkboxes are shown, public transport, cars, bikes and scooters; unticking one leaves out all its means, and its filter button opens a modal where its means are left out one at a time.
- **Given** the e-scooter included **when** the ways are shown **then** it makes only a leg inside the city, never the main leg.
- **Given** ride sharing included **when** the ways are shown **then** the shared-car way says what the search inside BlaBlaCar found and which ride it took.
- **Given** a way found **when** the commuter presses "Save to your trips" **then** the set-up opens at "How often", for that way.

## Open questions

Each question has its own file in [01_Open_Questions/](01_Open_Questions/00_Open_questions_index.md), with its chain to the research.

- **[OQ-19](01_Open_Questions/OQ-19_a-lift-as-a-way.md)** Does a lift from a relative or friend count as one of the ways from door to door? [not traced] Research: supported.
- **[OQ-20](01_Open_Questions/OQ-20_which-car-costs-are-counted.md)** Which costs of the car are counted when it is compared with the train: fuel, tolls, parking? [not traced] Research: partly.
- **[OQ-39](01_Open_Questions/OQ-39_own-or-shared-bike-and-scooter.md)** Does the commuter say, in the set-up or for each trip, whether a bike or a scooter is their own or a shared one, so that a leg by bike is planned with the right vehicle? [not traced] Research: partly.
- **[OQ-38](01_Open_Questions/OQ-38_city-traffic-on-the-legs-in-a-city.md)** How does city traffic count on the legs inside a city: its source, how much slower counts, told before leaving? Partly decided: the options available in the city are shown, as the alternatives elsewhere. [not traced] [technology choice open] Research: partly.

## Connections

- [US-F-04_one-search-one-booking.md](../02_Analysis/03_User_Stories/US-F-04_one-search-one-booking.md): a story this specification serves.
- [US-F-10_car-against-train-office.md](../02_Analysis/03_User_Stories/US-F-10_car-against-train-office.md): a story this specification serves.
- [F-04_one-search-one-booking.md](../02_Analysis/02_Features/F-04_one-search-one-booking.md): the feature behind story F-04.
- [F-10_car-against-train-office.md](../02_Analysis/02_Features/F-10_car-against-train-office.md): the feature behind story F-10.
- [HMW-06_help-verona-milan-commuter-booking.md](../03_Ideation/01_How_Might_We/HMW-06_help-verona-milan-commuter-booking.md): the problem question written from a story it serves.
- [HMW-07_let-verona-milan-commuter-he.md](../03_Ideation/01_How_Might_We/HMW-07_let-verona-milan-commuter-he.md): the problem question written from a story it serves.
- [HMW-13_help-como-commuter-looking-timetables.md](../03_Ideation/01_How_Might_We/HMW-13_help-como-commuter-looking-timetables.md): the problem question written from a story it serves.
- [SPEC-00_overview.md](SPEC-00_overview.md): the overview that lists this specification.
- [SPEC-01_foundation.md](SPEC-01_foundation.md): the foundation it stands on.
- [SPEC-09_times-that-can-be-kept.md](SPEC-09_times-that-can-be-kept.md): provides elements this specification depends on.
- [SPEC-04_todays-trip-at-a-glance.md](SPEC-04_todays-trip-at-a-glance.md): depends on elements this specification provides.
- [SPEC-05_ways-out-when-the-trip-breaks.md](SPEC-05_ways-out-when-the-trip-breaks.md): shares the question of a lift as a way (OQ-19); since 2026-11-21 its ways out are the alternatives of the run on the Run page, not ways from this specification.
- [SPEC-10_tickets-that-work-when-needed.md](SPEC-10_tickets-that-work-when-needed.md): depends on elements this specification provides.
- [SPEC-17_trips.md](SPEC-17_trips.md): depends on elements this specification provides: a way saved joins the trips.
- [OQ-19_a-lift-as-a-way.md](01_Open_Questions/OQ-19_a-lift-as-a-way.md): an open question this specification raises.
- [OQ-20_which-car-costs-are-counted.md](01_Open_Questions/OQ-20_which-car-costs-are-counted.md): an open question this specification raises.
- [OQ-38_city-traffic-on-the-legs-in-a-city.md](01_Open_Questions/OQ-38_city-traffic-on-the-legs-in-a-city.md): an open question this specification raises.
- [OQ-39_own-or-shared-bike-and-scooter.md](01_Open_Questions/OQ-39_own-or-shared-bike-and-scooter.md): an open question this specification raises.

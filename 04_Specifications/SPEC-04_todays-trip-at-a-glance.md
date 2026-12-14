---
source: Claude
date: 2026-12-14 16:30
method: synthesis
status: draft
grade: n/a
confidence: n/a
tags: [design, internal, output, information, tools, usual-trip]
related: [OQ-37_legs-moving-on-without-position.md, SPEC-17_trips.md, US-F-11_usual-trip-glance.md, US-F-24_travel-information-first-hurry.md, F-11_usual-trip-glance.md, F-24_travel-information-first-hurry.md, HMW-14_let-dutch-rail-commuter-way.md, HMW-27_keep-few-seconds-deciding-whether.md, SPEC-00_overview.md, SPEC-01_foundation.md, SPEC-02_real-state-of-the-run.md, SPEC-08_every-way-door-to-door.md, SPEC-05_ways-out-when-the-trip-breaks.md, SPEC-06_those-waiting-are-told.md, SPEC-07_the-connection-ahead.md, SPEC-11_the-fare-that-fits-the-days.md, SPEC-12_compensation-from-the-trip.md, SPEC-13_the-station-ahead.md, SPEC-14_stop-approaching.md, OQ-05_more-than-one-usual-trip.md, OQ-09_first-view-with-no-usual-trip.md, OQ-10_another-run-taken-without-saying.md]
---

# SPEC-04: Today's Trip at a Glance

> **Not in the prototype since 2026-12-14** (Marco: "quel today's trip non esiste più"). Trips, the start page, is the map with the search in every scenario, the next trip planned at the top ([SPEC-01](SPEC-01_foundation.md), Start page); `<today-trip>` is in `05_Prototype/archive/components/`. This specification is kept as written, for the stories it serves.

Use this file as a prompt: it describes one behaviour to build within the architecture of the foundation: a frontend-only prototype made of web components, with all data from mock datasets in `data/`.

## User stories served

One row per story this specification serves, copied as written.

| Story ID or feature | Persona | Story | What this specification covers of it |
| --- | --- | --- | --- |
| [F-11](../02_Analysis/03_User_Stories/US-F-11_usual-trip-glance.md) | a Dutch rail commuter (desk persona) | As a Dutch rail commuter (desk persona), on the way out of the door in the morning, I want the app to open on my usual trip with its state and its platforms, the change included, without searching, so that I know which platform to go to with no extra step. | The view the app opens on; the usual trip is entered in SPEC-01 |
| [F-24](../02_Analysis/03_User_Stories/US-F-24_travel-information-first-hurry.md) | an Italian bus user (desk persona) | As an Italian bus user (desk persona), in a hurry to catch a bus, opening the app at the stop, I want the travel information shown at once, with nothing in front of it, so that a few seconds do not decide whether I catch the bus. | All of it |

**Why these stories belong together:** Both stories ask for the same first view: the information on opening, with no search and nothing in front of it.

## Traceability

| | |
| --- | --- |
| **Features** | [F-11](../02_Analysis/02_Features/F-11_usual-trip-glance.md), [F-24](../02_Analysis/02_Features/F-24_travel-information-first-hurry.md) |
| **Touchpoints** | [TP-012](../02_Analysis/01_Touchpoints/TP-012_deciding-means-before-opening.md), [TP-027](../02_Analysis/01_Touchpoints/TP-027_opening-saved-usual-trip.md), [TP-062](../02_Analysis/01_Touchpoints/TP-062_finding-next-platform-change.md), [TP-055](../02_Analysis/01_Touchpoints/TP-055_checking-app-hurry-being.md) |
| **Problem questions** | [HMW-14](../03_Ideation/01_How_Might_We/HMW-14_let-dutch-rail-commuter-way.md), [HMW-27](../03_Ideation/01_How_Might_We/HMW-27_keep-few-seconds-deciding-whether.md) |
| **Concepts** | [C14-01](../03_Ideation/02_Ideas/C14-01_platform-door.md), [C14-02](../03_Ideation/02_Ideas/C14-02_wrist.md), [C14-03](../03_Ideation/02_Ideas/C14-03_hall-display.md), [C14-04](../03_Ideation/02_Ideas/C14-04_usual-trip-remembered.md), [C14-05](../03_Ideation/02_Ideas/C14-05_only-one-fact.md), [C14-06](../03_Ideation/02_Ideas/C14-06_only-different.md), [C14-07](../03_Ideation/02_Ideas/C14-07_fixed-platform.md), [C14-08](../03_Ideation/02_Ideas/C14-08_readable-station.md), [C14-09](../03_Ideation/02_Ideas/C14-09_greeter-entrance.md), [C14-10](../03_Ideation/02_Ideas/C14-10_commuter-circle.md), [C14-11](../03_Ideation/02_Ideas/C14-11_confirmed-those-there.md), [C14-12](../03_Ideation/02_Ideas/C14-12_final.md), [C27-01](../03_Ideation/02_Ideas/C27-01_nothing-front.md), [C27-02](../03_Ideation/02_Ideas/C27-02_advertising-elsewhere.md), [C27-03](../03_Ideation/02_Ideas/C27-03_paid-ads.md), [C27-04](../03_Ideation/02_Ideas/C27-04_hurry-recognised.md), [C27-05](../03_Ideation/02_Ideas/C27-05_stop-shows.md), [C27-06](../03_Ideation/02_Ideas/C27-06_before-he-opens-anything.md), [C27-07](../03_Ideation/02_Ideas/C27-07_usual-bus-known.md), [C27-08](../03_Ideation/02_Ideas/C27-08_time-reach.md), [C27-09](../03_Ideation/02_Ideas/C27-09_driver-asked-wait.md), [C27-10](../03_Ideation/02_Ideas/C27-10_others-stop.md), [C27-11](../03_Ideation/02_Ideas/C27-11_ads-travel-information.md), [C27-12](../03_Ideation/02_Ideas/C27-12_more-frequent-buses.md) |
| **Families** | [FAM-01](../03_Ideation/02_Ideas/FAM-01_told-where-they.md) Told where they are, [FAM-03](../03_Ideation/02_Ideas/FAM-03_travellers-report.md) Travellers report, [FAM-04](../03_Ideation/02_Ideas/FAM-04_source-made-visible.md) The source made visible, [FAM-08](../03_Ideation/02_Ideas/FAM-08_one-answer-data.md) One answer, not data, [FAM-09](../03_Ideation/02_Ideas/FAM-09_less-way.md) Less in the way, [FAM-11](../03_Ideation/02_Ideas/FAM-11_place-shows.md) The place shows it, [FAM-12](../03_Ideation/02_Ideas/FAM-12_person-spot.md) A person on the spot, [FAM-15](../03_Ideation/02_Ideas/FAM-15_knows-traveller.md) It knows the traveller, [FAM-24](../03_Ideation/02_Ideas/FAM-24_more-different-service.md) More or different service, [FAM-25](../03_Ideation/02_Ideas/FAM-25_rules-rights.md) Rules and rights |
| **Stages covered** | planning, before departure, first mile, transfer |
| **Marks** | FAM-01 3 · 1 · 3; FAM-03 2 · 2 · 3; FAM-04 2 · 1 · 3; FAM-08 3 · 1 · 3; FAM-09 2 · 1 · 3; FAM-11 2 · 1 · 3; FAM-12 2 · 1 · 3; FAM-15 2 · 3 · 2; FAM-24 2 · 1 · 1; FAM-25 2 · 1 · 1 (valuable · feasible · relevant, by family, from [04_Ideas_prioritization.md](../03_Ideation/02_Ideas/04_Ideas_prioritization.md)) |
| **Foundation** | Principle 3; The things it deals with (trip); States (trip) |

Concepts and families are references only: the behaviour below comes from the stories.

## Description

Opens the product on the trip the commuter is about to make today: its run, state, platforms and change, with nothing in front of it. It also holds the trip of the day, which other behaviours follow.

## Operating logic

- **Starts when:** The commuter opens the product.
- **Needs to know:** The usual trip, days of travel and doors (SPEC-01); the real state of its runs (SPEC-02); for a trip that is not the usual one, the way the commuter chose (SPEC-08).
- **Rules:**
  1. On a travel day, open on the next run of the usual trip: its state, its platform, the change and its platform, and the expected arrival.
  2. Mark a platform that differs from the usual one, and a platform that may still change.
  3. Show nothing in front of the trip information: no announcement, offer or request comes before it.
  4. The trip of the day is the trip followed today ([SPEC-17](SPEC-17_trips.md)) with the runs it plans. The commuter chooses the trip beforehand, whether or not they already hold a ticket, and the planned run is taken as the one they take: there is no step to confirm it. When it turns out late or cancelled, it stays the run of the trip until the commuter chooses an alternative ([SPEC-02](SPEC-02_real-state-of-the-run.md)). Decided by Marco on 2026-11-21, in place of confirming or changing the run on Today.
  5. A way chosen in SPEC-08 for today becomes the trip of the day; so does an alternative chosen for a leg in [SPEC-02](SPEC-02_real-state-of-the-run.md), or a way out chosen in [SPEC-05](SPEC-05_ways-out-when-the-trip-breaks.md): its legs replace the planned ones from that leg to the door, and the arrival at the door is the alternative's. Today then says which alternative replaced which run and the new arrival at the door, with a way back to the planned trip (Marco, 2026-11-19).
  6. Show the trip divided into legs, each in a section of its own titled with its number, its stage and its usual means of transport (for example "Leg 1 of 4 · first mile · Car"), with its two ends and, in short, its run and state, or its means and time, and what changes it (SPEC-02). The news that its run is late or cancelled sits on the leg, not above the trip, and leads to the leg on Run with its alternatives ([SPEC-05](SPEC-05_ways-out-when-the-trip-breaks.md)). The name of a leg opens its detail on the Run page ([SPEC-02](SPEC-02_real-state-of-the-run.md)).
  7. Show the state of each leg next to its name: to do, in progress, completed (foundation, States). The leg in progress stands out; a completed leg is quieter and no longer shows what changes it.
  8. Under the trip, list the commuter's other trips ([SPEC-17](SPEC-17_trips.md)).
  9. Move the trip of the day through its states (today, under way, completed) as its runs move.
  10. After the last leg, a box gives the expected arrival at the door. It holds "Share updates" ([SPEC-06](SPEC-06_those-waiting-are-told.md); Marco, 2026-11-22) and, for a trip whose real times are recorded, "How long each leg really takes", which opens Way detail ([SPEC-09](SPEC-09_times-that-can-be-kept.md)).
  11. Draw the legs on a vertical line, one segment per leg in the colour of its line or means, with the stops where the commuter boards, changes or gets off; walking between legs is a dotted line with its minutes (Marco's note on the moodboard image 1Jelbi-Intermodal, 2026-11-23: "la struttura delle LEG che potrebbe stare dentro a Today").
  12. While a leg is under way, a card stays on the lock screen: the means and line of the leg, one leading fact (for example "Get off in 18 stops"), a bar of progress along the leg, the arrival time and the minutes left. Tapping it opens that leg on Run (Marco's note on the moodboard image transit-live-activity, 2026-11-23). How a card stays on the lock screen of a phone is [technology choice open].
- **States:** Trip states of the foundation: planned, today, under way, completed, broken, abandoned.
- **The user receives:** Inside the product, on opening: the trip of the day and its state.
- **Depends on:** Usual trip and its days of travel (a trip saved, [SPEC-01](SPEC-01_foundation.md), Start page); Doors ([SPEC-01](SPEC-01_foundation.md), Account and first opening); Real state of a run ([SPEC-02](SPEC-02_real-state-of-the-run.md)); A way chosen for today ([SPEC-08](SPEC-08_every-way-door-to-door.md))
- **Provides:** Trip of the day, to [SPEC-02](SPEC-02_real-state-of-the-run.md), [SPEC-05](SPEC-05_ways-out-when-the-trip-breaks.md), [SPEC-06](SPEC-06_those-waiting-are-told.md), [SPEC-07](SPEC-07_the-connection-ahead.md), [SPEC-11](SPEC-11_the-fare-that-fits-the-days.md), [SPEC-12](SPEC-12_compensation-from-the-trip.md), [SPEC-13](SPEC-13_the-station-ahead.md), [SPEC-14](SPEC-14_stop-approaching.md)

## Architecture

- **Pages** (from the information architecture of [SPEC-01](SPEC-01_foundation.md)): **Today (start page)** (PG-01): the trip of the day, first.
- **Components:**
  - `<today-trip>`: the trip of the day divided into legs, each a section with its number, stage and means of transport, its run, state and platforms or its time, the change, and the arrival at the door, with nothing in front of it; the name of each leg leads to the Run page on that leg; it is the first content of the start page once the set-up is done; reads `profile.trips` (the trip followed today), `profile.days`, `runs`, `connections`, `clock`, `scenarios`; reacts to the scenario changing and to a leg being opened (leads to SPEC-02 or SPEC-07).
  - `<run-card>`: defined in the foundation ([SPEC-01](SPEC-01_foundation.md), Architecture); reused.
  - `<fact-line>`: defined in the foundation ([SPEC-01](SPEC-01_foundation.md), Architecture); reused.
  - `<first-trip-cta>`: defined in the foundation ([SPEC-01](SPEC-01_foundation.md), Architecture); reused when no trip is saved (`<missing-setup>` removed on 2026-12-14).
  - `<trip-list>`: defined in the foundation ([SPEC-01](SPEC-01_foundation.md), Architecture); reused, for the other trips under the trip of the day, each a `<trip-card>`.
  - `<leg-problem>`: defined in the foundation ([SPEC-01](SPEC-01_foundation.md), Architecture); reused, under a car or walking leg of the trip of the day (traffic, an accident, works), as SPEC-02 rule 16 describes.
  - `<share-updates>`: defined in [SPEC-06](SPEC-06_those-waiting-are-told.md); reused, in the box of the arrival (rule 10).
  - `<home-map>`, `<dest-search>`, `<trip-ends>` and `<way-drawer>`: defined in the foundation ([SPEC-01](SPEC-01_foundation.md), Architecture); the start page when no trip is in progress (Marco, 2026-12-13; until then `<way-search>` and `<first-trip-cta>`).
  - `<lock-trip-card>`: the card of the leg under way on the lock screen (rule 12): means and line, the leading fact, the bar of progress, arrival and minutes left; reads `profile.trips` (the trip followed today), `runs.<id>.stops` and their expected times, `connections` (when the leg leads to the change, the leading fact is the stops left before it, SPEC-07 rule 6), the hour of the scenario and `config.at`; on a leg with no run, "About N min to <end>"; built on 2026-11-30, `clock`; reacts to a tap, which opens the leg on Run.
- **Datasets:**
  - `profile` (defined in the foundation): `trips[{id, name, from, to, monitored, legs[{mode, from, to, run, minutes, stage}]}]` (the trip followed today), `days`, `doors`.
  - `runs` (defined in the foundation): state, expected times and platforms of each run of the trip.
  - `connections` (defined in the foundation): `station`, `by_scenario.<key>.state`, `margin`, `door_arrival`.
  - `clock` (defined in the foundation): `date`, `weekday`.
  - `scenarios` (defined in the foundation): `list.<key>.setup`, `now`, `trip_state`.
  - `config` (defined in the foundation): `scenario`, `at` (where the commuter is), `day` (travel day or not).
  - `leg_events` (defined in the foundation): what changes a car or walking leg of the trip.
- **Simulated events:**
  - The trip changing during the morning: the scenario of the configurator (`on_time`, `late`, `cancelled`); with `none`, no trip is saved and the start page is the search ([SPEC-01](SPEC-01_foundation.md), Start page).
  - The commuter moving along the trip: where the configurator puts them (before the trip, on leg 1 to 4, after the trip) sets the state of each leg and of the trip.
  - A day with no travel: the day of the configurator.
  - The leg under way on the lock screen: the lock screen shows `<lock-trip-card>` for the leg where the configurator puts the commuter.

## When things go wrong

- **No usual trip and no trip chosen:** the product opens on the map around the commuter with From, To and "Search" over it, which opens the ways found ([SPEC-01](SPEC-01_foundation.md), Start page; Marco, 2026-12-13; until then "Plan a trip" and the invitation to set up the first trip).
- **Not a travel day:** the page is called "Next trip" instead of Today, in its title, in the navigation and in the links back to it, and opens on the next travel day's trip with its day, its date and how far it is (tomorrow, in 3 days); its runs show as planned, with no live facts, and every leg is to do.
- **No data about the run:** "no news since <time>", as in SPEC-02.
- **The commuter takes another run without saying so:** the trip of the day stays on the planned run [not traced: whether it may be inferred].

## Out of scope

The detail of the run (SPEC-02); planning other ways (SPEC-08).

## Acceptance criteria

- **Given** a usual trip at 7:42 on travel days **when** the commuter opens the product at 7:20 on a travel day **then** the first view is that run, its state, its platform and the change platform.
- **Given** the platform differs from the usual one **when** the view is shown **then** it is marked as changed.
- **Given** the commuter at Verona Porta Nuova, having driven there **when** they open Today **then** leg 1 is completed, leg 2 (the train) is in progress, legs 3 and 4 are to do.
- **Given** the train arrives at Milano Centrale **when** the commuter's position reaches it **then** leg 2 is completed and leg 3 (the underground) is in progress.
- **Given** the trip Verona to Milan apartment **when** the commuter opens Today **then** four sections follow one another: "Leg 1 of 4 · first mile · Car", "Leg 2 of 4 · main leg · Train", "Leg 3 of 4 · transfer · Underground", "Leg 4 of 4 · last mile · On foot", and the other trips are listed under it.
- **Given** an announcement to make **when** the commuter opens the product **then** it is not shown before the trip information.
- **Given** a trip followed today with the 7:45 **when** the commuter opens the product **then** the 7:45 is the run of the trip, with no step to confirm it, and it stays so when it is late until the commuter chooses an alternative.
- **Given** a Saturday, not a travel day, with travel days Tuesday and Wednesday **when** the commuter opens the product **then** the page is called "Next trip" and shows "Tuesday 24 Nov, in 3 days" and the trip with its planned runs.
- **Given** no usual trip **when** the commuter opens the product **then** it opens on the map with the blue dot of the position in the middle, From and To with "Search" at the top, and the button back to the position at the bottom right.
- **Given** the trip of the day **when** the commuter reaches the end of Today **then** a box after leg 4 gives the expected arrival at the Milan apartment, with "Share updates" and "How long each leg really takes".
- **Given** the FlixBus chosen in place of the cancelled 9707 **when** the commuter lands on Today **then** a line says the FlixBus replaced the 9707, with the new arrival at the door and a way back to the planned trip.
- **Given** the commuter on the train of leg 2 **when** they look at the lock screen **then** a card shows the train, how many stops are left, the progress along the leg and the arrival; tapping it opens leg 2 on Run.

## Open questions

Each question has its own file in [01_Open_Questions/](01_Open_Questions/00_Open_questions_index.md), with its chain to the research.

- **[OQ-05](01_Open_Questions/OQ-05_more-than-one-usual-trip.md)** Does the commuter keep more than one usual trip, for example the morning trip and the evening return, or two trains used most? [not traced] Research: supported.
- **[OQ-09](01_Open_Questions/OQ-09_first-view-with-no-usual-trip.md)** What does the first view show when the commuter opens the product at a stop or station from which no usual trip starts? [not traced] Research: ⚠ not supported.
- **[OQ-10](01_Open_Questions/OQ-10_another-run-taken-without-saying.md)** When the commuter takes another run than the planned one without saying so, may the product infer it and follow that run? [not traced] Research: partly.

## Connections

- [US-F-11_usual-trip-glance.md](../02_Analysis/03_User_Stories/US-F-11_usual-trip-glance.md): a story this specification serves.
- [US-F-24_travel-information-first-hurry.md](../02_Analysis/03_User_Stories/US-F-24_travel-information-first-hurry.md): a story this specification serves.
- [F-11_usual-trip-glance.md](../02_Analysis/02_Features/F-11_usual-trip-glance.md): the feature behind story F-11.
- [F-24_travel-information-first-hurry.md](../02_Analysis/02_Features/F-24_travel-information-first-hurry.md): the feature behind story F-24.
- [HMW-14_let-dutch-rail-commuter-way.md](../03_Ideation/01_How_Might_We/HMW-14_let-dutch-rail-commuter-way.md): the problem question written from a story it serves.
- [HMW-27_keep-few-seconds-deciding-whether.md](../03_Ideation/01_How_Might_We/HMW-27_keep-few-seconds-deciding-whether.md): the problem question written from a story it serves.
- [SPEC-00_overview.md](SPEC-00_overview.md): the overview that lists this specification.
- [SPEC-01_foundation.md](SPEC-01_foundation.md): the foundation it stands on.
- [SPEC-02_real-state-of-the-run.md](SPEC-02_real-state-of-the-run.md): provides elements this specification depends on.
- [SPEC-08_every-way-door-to-door.md](SPEC-08_every-way-door-to-door.md): provides elements this specification depends on.
- [SPEC-05_ways-out-when-the-trip-breaks.md](SPEC-05_ways-out-when-the-trip-breaks.md): depends on elements this specification provides.
- [SPEC-06_those-waiting-are-told.md](SPEC-06_those-waiting-are-told.md): depends on elements this specification provides.
- [SPEC-07_the-connection-ahead.md](SPEC-07_the-connection-ahead.md): depends on elements this specification provides.
- [SPEC-11_the-fare-that-fits-the-days.md](SPEC-11_the-fare-that-fits-the-days.md): depends on elements this specification provides.
- [SPEC-12_compensation-from-the-trip.md](SPEC-12_compensation-from-the-trip.md): depends on elements this specification provides.
- [SPEC-13_the-station-ahead.md](SPEC-13_the-station-ahead.md): depends on elements this specification provides.
- [SPEC-14_stop-approaching.md](SPEC-14_stop-approaching.md): depends on elements this specification provides.
- [OQ-05_more-than-one-usual-trip.md](01_Open_Questions/OQ-05_more-than-one-usual-trip.md): an open question this specification raises.
- [OQ-09_first-view-with-no-usual-trip.md](01_Open_Questions/OQ-09_first-view-with-no-usual-trip.md): an open question this specification raises.
- [OQ-10_another-run-taken-without-saying.md](01_Open_Questions/OQ-10_another-run-taken-without-saying.md): an open question this specification raises.
- [SPEC-17_trips.md](SPEC-17_trips.md): provides the trip followed today, which is the trip of the day.
- [OQ-37_legs-moving-on-without-position.md](01_Open_Questions/OQ-37_legs-moving-on-without-position.md): an open question about the states of the legs.

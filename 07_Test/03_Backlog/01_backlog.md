---
source: Claude
date: 2026-12-14 23:48
method: synthesis
status: draft
grade: n/a
confidence: n/a
tags: [design, interview, plan, planning, disruption, usual-trip]
related: [01_report.md]
---

# Backlog: Session 1

One ticket per finding of [01_report.md](../02_report/01_report.md). The ID carries the number of the finding: BL-02 is finding #2.

**How to read it**
- **Evidence** is copied word for word from the report. "Video m:ss" is the minute of the screen-sharing video. "Log" is the agent log, and a time such as "— 10:43" points to the transcript.
- **Severity** is the report's: BLOCKS, SLOWS or DETAIL.
- **Effort** is the agent's estimate from reading the code named under "Where". It is not evidence. S is one file and a few lines; M is a component or a page with its spec; L is new behaviour or something outside the prototype.
- **Cycle:** NOW means the finding blocks a task and its effort is S or M. Everything else is LATER.
- **Order:** by severity, then by effort. Tickets with the same severity and effort keep the order of the report.

## Tickets

| ID | Title | Evidence | Where | Severity | Effort | Cycle |
| --- | --- | --- | --- | --- | --- | --- |
| BL-02 | The broken car is offered again as its own alternative | Video 11:05 – 11:10: address `today.html?…&exclude=Rv5cyh2&switch=active`; the way shown: "44m 07:20 – 08:04", "Car 44 min", "Best for you", the same as the car just broken | `<way-list>`: `rides()` drops a way that rides the cancelled leg only by its run or its departure time, and a car leg has neither; SPEC-01, Architecture, "The test prototype"; SPEC-05, rule 1 | BLOCKS | S | NOW |
| BL-03 | Changing the time on the alternatives drops the switch, so the loop starts again | Video 11:14 – 11:16: "Leave now" opened, "Set"; 11:20: address `today.html?dest=…&scenario=none`, Back now "Back to search", no longer "Back to trip"; 11:20 – 11:24: Way detail with "Start the trip" and "Save to your trips", no "Switch to this for today"; 11:25 – 11:35: `today.html?live=R2pv5wp&…&from=way`, a new trip; 11:40 – 11:50: `exclude=R2pv5wp&switch=active`, so the car had broken again, and "No way with the means ticked in Options." (11:45); 12:20: `way.html?way=R4upurs`, the car at 08:20; 12:30: started; 12:40: "Car: road closed" again. "Ti prego, Dimmi che arriva stavolta." (Please tell me it arrives this time.) — 10:43; "ma è andato in tilt" (but it crashed) — 12:40 (moderator) | `js/today.js`: on "when-change" the page opens again with `dest` only, without `switch` and `exclude`; `<when-pick>`; SPEC-01, Start page, "When" | BLOCKS | S | NOW |
| BL-01 | Car is the only way when the means ticked leave out the local bus | Video 3:40: Preferences, short distances, "Local bus" not ticked; video 6:10: Profile, "Long legs: High-speed train, Regional train, Car", "Short legs: On foot, Bike, Underground, Car"; video 6:40: from Cornate d'Adda to "MILANO CENTRALE, Milano", one way only, "Car 44 min", "Best for you". "Forse perché l'avevo selezionata" (Maybe because I had selected it) — 15:21; "Cioè car e basta non è non è corretto" (Car only is not correct) — 14:44 (moderator) | `<way-list>`: `fits()` keeps a way only if every means of it is ticked; registration step Preferences; SPEC-01, Start page, "A destination chosen" (the ways "that fit the means ticked") | BLOCKS | M | NOW |
| BL-04 | The broken leg goes unnoticed | Video 10:28: "Car: road closed" in a pill under Back and on the leg card. "Non ho capito cos'è successo, è cambiata tipo la schermata." (I didn't understand what happened, the screen sort of changed.) — 10:30; "Aspetta, c'è scritto car road closed." (Wait, it says car road closed.) — 10:38 (moderator); "c'è scritto in piccolo … se non ci sono le iconcine io non leggo" (it's written small … without the little icons I don't read) — 10:43 | `<trip-live>` (the alert on the leg card), the pill under Back in `js/today.js`; SPEC-01, Architecture, "The test prototype"; `06_Design/Style.md` | BLOCKS | M | NOW |
| BL-08 | A trip saved with no repeat days | Video 6:50: Save to your trips, Repeat menu open, "Does not repeat" ticked; video 7:40: "Next trip · Tue 17 Nov · To MILANO CENTRALE" only. The moderator had said the days were not needed: "se non lo fai in dei giorni precisi. Ovviamente non lo puoi fare" (if you don't make it on set days. Of course you can't do it) — 2:59 | `<trip-save>`, `<repeat-pick>`; SPEC-01, Start page, "Save to your trips" | BLOCKS (the success criterion of Task 1) | M (the cause is not shown, so the estimate is a guess) | NOW |
| BL-06 | The Trips tab does nothing from inside its pages | Log 2.1: "On the trip page, tapped the "Trips" tab at the bottom → nothing happened, still on the same trip. **Problem:** I expected the Trips tab to list my trips." | `<tab-bar>`; SPEC-01, Information architecture, Navigation (Trips is the map) | SLOWS | S | LATER |
| BL-05 | No way to add a trip from the saved trips | Video 6:20: Profile, Saved trips, "No saved trips yet. Search a destination and save a way.", no button. "lo cercavo qua in trip salvati e non mi dava la possibilità di aggiungerlo da qua … Crea un nuovo trip, per esempio." (I looked for it here in saved trips and it didn't let me add it from here … Create a new trip, for example.) — 7:39 | `<saved-trips>` (Profile, `profile.html?show=trips`); SPEC-01, Information architecture (PG-21 Profile) and Start page, "Save to your trips"; SPEC-17 rule 5 ("Add a trip" on PG-16, not in the tester build) | SLOWS | M | LATER |
| BL-09 | Opening the link again means registering from the start | Video 13:20: a tab "Site not found · GitHub Pages", then Log in, "There is no account with this email"; 13:30: Create an account, step 1 again. "No, non funziona, devi registrarti da zero." (No, it doesn't work, you have to register from scratch.) — 13:10 (moderator); "Ho provato ad azzerarlo, non va comunque." (I tried resetting it, it still doesn't work.) — 17:55 | The tester build, `test_prototype/` (Log in has no account; what is kept under `test:`); SPEC-01, Architecture, "The test prototype" | SLOWS | M | LATER |
| BL-10 | "Search for alternatives" is hidden in "More details" and is not read as an action | Video 10:44: "Less details", "Car: road closed", "Search for alternatives"; 10:48: closed; 11:00: opened again; 11:05: the alternatives. "non mi sembrava una CTA, per quello l'ho chiusa due volte, quella del Dammi un'alternativa" (it didn't look like a call to action, that's why I closed it twice, the "give me an alternative" one) — 10:43 | `<trip-live>`, "More details" with the alert and "Search for alternatives"; SPEC-01, Architecture, "The test prototype" | SLOWS | M | LATER |
| BL-11 | The map before searching gives no guidance and no choice of means | "qua lo vedo vuoto e non capisco cosa devo fare, non è guidato" (here I see it empty and don't understand what to do, it's not guided) — 7:39; "mi sarebbe piaciuto avere un selettore … Anche come ci voglio andare" (I'd have liked a selector … also for how I want to get there) — 7:39 | `<home-map>`, `<dest-search>`; SPEC-01, Start page ("Nothing else"; "Options" only in the drawer) | SLOWS | L | LATER |
| BL-13 | The repeat days of a saved trip are not shown | Log 2.6: "**Problem:** neither the list nor the trip says which days it repeats; I can only see the next date." | `<saved-trips>`, `<trip-save>` (a trip saved), `<next-trip>`; SPEC-17 rule 1 (on Trips, PG-16, not in the tester build) | DETAIL (Task 2 passed) | S | LATER |
| BL-14 | After a switch, Back leads to the search, not to the trip | Log 4.6: "the back link at the top now reads "Back to search", not "Back to trip details" as before. **Problem (small):** after the switch I can't get back to my trip's details from here." | `<way-drawer>` ("Switch to this for today"), the Back of the trip under way in `js/today.js`; SPEC-01, Start page, "Start the trip" | DETAIL | S | LATER |
| BL-15 | A new account shows "Recent" places never searched | Video 8:00: the search of a new account, "Recent": "Milano Centrale, Milan", "Via Isarco 35, Verona", "Arena di Verona, Verona", "Brescia, Brescia". Log 1.2: "**Problem:** a brand-new account already shows "Recent" places I never searched." | `<dest-search>`, `data/recents.js`; SPEC-01, Start page, "Search destination" | DETAIL | S | LATER |
| BL-16 | Save a trip proposes a date that is not today | Video 6:50: Date "17/11/2026" (the test was on 14 December 2026). Log, summary: "the Save page proposes the date 2026-11-17 while the device date is 2026-12-14" | `<trip-save>` (the date from the mock clock); SPEC-01, Start page, "Save to your trips" | DETAIL | S | LATER |
| BL-17 | Registration does not say why the home address is needed | "non capisco perché io ti debba dare. L'indirizzo di casa … Se fosse stata un'icona forse l'avrei capito" (I don't understand why I should give you my home address … if it had been an icon I might have understood) — 3:44 | `<door-list>`, registration step Favourite addresses; SPEC-01, Account and first opening, step 7 | DETAIL | S | LATER |
| BL-18 | Cancel sits above Save in the favourite address dialog | Video 4:20: "Add a favourite address", "Cancel" above "Save". "mi dà fastidio che il cancel sia sopra al Save" (it bothers me that cancel is above Save) — 3:44 | `<door-list>` (its dialog), registration step Favourite addresses; SPEC-01, Account and first opening, step 7; `06_Design/Style.md`, "Dialogs" | DETAIL | S | LATER |
| BL-19 | The PIN opens a numeric keypad | "Perché si apre la tastiera in un tastierino numerico? Pin numero hanno anche lettere." (Why does a numeric keypad open? PINs have letters too.) — 3:44 | `<pin-field>`; SPEC-01, Account and first opening, step 11 | DETAIL | S | LATER |
| BL-21 | The legs of the trip under way look scrollable with one leg only | Video 10:20: "Leg 1 of 1", Car. "qua mi aspetto che scorra ma in realtà non scorre" (here I expect it to scroll but it doesn't) — 10:16 | `<trip-live>`; SPEC-01, Start page, "Start the trip" (the legs as cards to swipe) | DETAIL | S | LATER |
| BL-22 | The trip of today loses the name given to it | Log 4.1: "**Problem (small):** the page title reads "To Politecnico di Milano", not the name I gave the trip, "To university", so for a moment I was not sure it was my trip." | `<trip-save>` with the trip under way (`Proto.tripById("active")`); SPEC-01, Architecture, "The test prototype" | DETAIL | S | LATER |
| BL-23 | "Place" in the suggestions reads as part of the name | Log 1.3: "the word "Place" reads like part of the name" | `<dest-search>` (`Proto.lookup`); SPEC-01, Start page, "Search destination" | DETAIL | S | LATER |
| BL-24 | One 404 in the console on the splash | Log, Setup: "Console: one 404 on load." | `splash.html`; no spec section | DETAIL | S | LATER |
| BL-07 | The ways found from Monza to Milan go through Switzerland | Log 1.5: "**Problem:** to go 15 km, the route crosses into Switzerland and back (2h 41m). Every train option in the list does the same." | `Proto.findWays` in `js/common.js` (Transitous), `<way-list>`; SPEC-01, Start page, "The ways found are real" | DETAIL (the agent saved it and went on) | L | LATER |
| BL-12 | The app does not propose the new time when a leg breaks | "Dimmi tu proponimelo tu l'orario … mi aspetto che sia sistema a venirmi incontro" (You tell me, you propose the time … I expect the system to come to meet me) — 10:43 | `<trip-live>` and `<trip-save>` ("Search for alternatives"); SPEC-05, rules 1 and 5 | DETAIL (no effect on the task is shown) | L | LATER |
| BL-20 | The interface is in English | "Poi mi spieghi perché l'hai fatto in inglese?" (Will you explain why you made it in English?) — 3:44 | `data/ui_text.js`; no spec section | DETAIL | L | LATER |

## Spec to update

These are the findings where the report found a spec rule missing or unclear (section 3 of the report). Each line names the spec section and what it does not say.

| Ticket | Spec | Missing or unclear |
| --- | --- | --- |
| BL-01 | SPEC-01, Start page, "A destination chosen" | Whether a way is dropped when one of its legs uses a means not ticked, such as a local bus to the station, and whether the commuter is told that ways were left out |
| BL-02 | SPEC-01, Architecture, "The test prototype"; SPEC-05, rule 1 | The spec says one leg is "cancelled"; the build shows "road closed" for a car leg. No spec says what a problem on a car leg is, or which ways replace it |
| BL-03 | SPEC-01, Start page, "When" | Whether the search of alternatives, with its "Switch to this for today", stays a search of alternatives after the time is changed |
| BL-09 | SPEC-01, Architecture, "The test prototype" | It gives `?reset` and a Log in with no account, but not how the tester gets back to where they were |
| BL-13 | SPEC-17 rule 1; SPEC-01, `<saved-trips>` | The days are shown on Trips (PG-16), which is not in the tester build, and `<saved-trips>` holds "no day". Nothing says where the commuter checks them in the tester build |
| BL-06 | SPEC-01, Information architecture, Navigation | Trips is the map; what the tab does when the commuter is already inside its pages is not said |
| BL-14 | SPEC-01, Start page, "Start the trip" | Only "← Back to trip details" and "← Back to search" are named; Back after a switch is not said |
| BL-22 | SPEC-01, Architecture, "The test prototype" | Whether the trip under way keeps the name given to it |
| BL-16 | SPEC-01, Start page, "Save to your trips" | "The day of the search" and the real date for the timetables; which date is proposed when the mock clock and the real date disagree |
| BL-15 | SPEC-01, Start page, "Search destination" | It lists "the recent destinations", not what a new account shows |
| BL-20 | None | No spec says which language the interface is in |

## Connections

- [01_report.md](../02_report/01_report.md): the report every ticket comes from, with its evidence and the order of the designer's note.

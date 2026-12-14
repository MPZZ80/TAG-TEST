---
source: Claude
date: 2026-12-14 21:18
method: synthesis
status: draft
grade: n/a
confidence: low
tags: [design, interview, output, planning, disruption, usual-trip]
related: [01_session_01_notes.md, 02_session_01_transcript.md, 01_log.md, 01_script.md, 02_script_it.md]
---

# Test Report: Session 1

The user test of [01_script.md](../01_test/01_script.md): one human tester (session 1, run with [02_script_it.md](../01_test/02_script_it.md)) and one agent run as a tester ([02_Agent/01_log.md](../01_test/02_Agent/01_log.md)). The designer's note, [01_session_01_notes.md](../01_test/01_Human/01_session_01_notes.md), sets the order. The evidence comes from the transcript, [02_session_01_transcript.md](../01_test/01_Human/02_session_01_transcript.md), and from the agent log.

**How to read the evidence**
- A time such as "— 10:43" is where the speaker's turn starts in the transcript. A long turn can hold several quotes.
- Quotes are in Italian, with an English translation in brackets.
- "Log 2.1" is step 2.1 of the agent log.

**What weakens the comparison**
- The tester registered herself during Task 1, while the script has the moderator register beforehand. She then forgot the task: "Ricordami cosa dovevo fare che mi sono dimenticata mentre facevo la login" (Remind me what I had to do, I forgot while logging in) — 3:44.
- The agent had seen part of the expected paths before acting. Under Task 3 it read the moderator's note that a cancellation comes after 10 seconds (log, "Deviations").
- The agent ran with a made-up position in Monza. The tester used her own position.

## Findings

| # | What happened | Evidence | Where | Severity | Kind | Source | Designer's note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The ways found for the tester were car only, with no public transport, also as alternatives; the moderator stopped the task to retry it himself. The cause is not shown. | "Cioè car e basta non è non è corretto … Dovrebbe dovuto darti tipo dei treni, degli autobus" (Car only is not correct … it should have given you trains, buses) — 14:44 (moderator); "Forse perché l'avevo selezionata" (Maybe because I had selected it) — 15:21; "No, ma fermati, fermati pure" (No, stop, just stop) — 14:29 (moderator) | `<way-drawer>`, `<way-list>` (the filter by the means ticked), `Proto.findWays` in `js/common.js`; SPEC-01, Start page, "A destination chosen" | BLOCKS | STRUCTURAL: a fault in the search or the filter by the means ticked; the evidence does not say which | HUMAN only | Confirms "dava solo la macchina come alternativa" (Task 1) and "venivano solo alternative via auto" (Task 4) |
| 2 | The tester did not notice that a leg of her trip had broken; the moderator read the alert to her. | "Non ho capito cos'è successo, è cambiata tipo la schermata." (I didn't understand what happened, the screen sort of changed.) — 10:30; "Aspetta, c'è scritto car road closed." (Wait, it says car road closed.) — 10:38 (moderator); "c'è scritto in piccolo … se non ci sono le iconcine io non leggo" (it's written small … without the little icons I don't read) — 10:43 | `<trip-live>` (the alert on the leg card), the pill under Back in `js/today.js`; SPEC-01, Architecture, "The test prototype"; `06_Design/Style.md` | BLOCKS | SURFACE | HUMAN only | Confirms "Il messaggio di cancellazione alert è troppo piccolo" |
| 3 | In the saved trips the tester looked for a way to add a trip and found none. | "lo cercavo qua in trip salvati e non mi dava la possibilità di aggiungerlo da qua … Crea un nuovo trip, per esempio." (I looked for it here in saved trips and it didn't let me add it from here … Create a new trip, for example.) — 7:39 | `<saved-trips>` (Profile, `profile.html?show=trips`); SPEC-01, Information architecture (PG-21 Profile) and Start page, "Save to your trips"; SPEC-17 rule 5 ("Add a trip" on PG-16, not in the tester build) | SLOWS | STRUCTURAL | HUMAN only | Confirms "in Saved trips si aspettava che ci fosse Aggiungi nuovo trip" |
| 4 | Looking for the saved trip, the agent tapped the Trips tab and nothing happened. | Log 2.1: "On the trip page, tapped the "Trips" tab at the bottom → nothing happened, still on the same trip. **Problem:** I expected the Trips tab to list my trips." | `<tab-bar>`; SPEC-01, Information architecture, Navigation (Trips is the map) | SLOWS | STRUCTURAL | AGENT only | Adds to "in Saved trips si aspettava che ci fosse Aggiungi nuovo trip": where the trips are kept |
| 5 | The agent's ways found went from Monza through Switzerland to Milan: 2h 41m for 15 km. | Log 1.5: "**Problem:** to go 15 km, the route crosses into Switzerland and back (2h 41m). Every train option in the list does the same." | `Proto.findWays` in `js/common.js` (Transitous), `<way-list>`; SPEC-01, Start page, "The ways found are real" | DETAIL (the agent saved it and went on) | STRUCTURAL: a fault in the ways found | AGENT only | Adds to "dava solo la macchina come alternativa": the ways found are wrong for the agent too, in another way |
| 6 | The app got stuck during Task 4; the tester had to register again from nothing, and resetting did not help. Not in the designer's note. | "ma è andato in tilt" (but it crashed) — 12:40 (moderator); "No, non funziona, devi registrarti da zero." (No, it doesn't work, you have to register from scratch.) — 13:10 (moderator); "Ho provato ad azzerarlo, non va comunque." (I tried resetting it, it still doesn't work.) — 17:55 | The tester build, `test_prototype/` (`index.html`, what is kept under `test:`); SPEC-01, Architecture, "The test prototype" | BLOCKS | STRUCTURAL: a fault; the cause is not shown | HUMAN only | — |
| 7 | The tester closed the cancellation alert twice: she did not take it for something to tap. Not in the designer's note. | "non mi sembrava una CTA, per quello l'ho chiusa due volte, quella del Dammi un'alternativa" (it didn't look like a call to action, that's why I closed it twice, the "give me an alternative" one) — 10:43 | The alert of the broken leg: the pill under Back in `js/today.js`, the alert on the leg card in `<trip-live>`; SPEC-01, Architecture, "The test prototype" | SLOWS | SURFACE | HUMAN only | — Marco saw it and did not write it down; it is about the same alert as #2 |
| 8 | On the map before searching, the tester did not know what to do and wanted to choose the means first. Not in the designer's note. | "qua lo vedo vuoto e non capisco cosa devo fare, non è guidato" (here I see it empty and don't understand what to do, it's not guided) — 7:39; "mi sarebbe piaciuto avere un selettore … Anche come ci voglio andare" (I'd have liked a selector … also for how I want to get there) — 7:39 | `<home-map>`, `<dest-search>`; SPEC-01, Start page ("Nothing else"; "Options" only in the drawer) | SLOWS | STRUCTURAL | HUMAN only | — |
| 9 | Facing the broken leg, the tester expected the app to propose the new time, not to ask her to act. Not in the designer's note. | "Dimmi tu proponimelo tu l'orario … mi aspetto che sia sistema a venirmi incontro" (You tell me, you propose the time … I expect the system to come to meet me) — 10:43 | `<trip-live>` and `<trip-save>` ("Search for alternatives"); SPEC-05, rules 1 and 5 | DETAIL (no effect on the task is shown) | STRUCTURAL | HUMAN only | — |
| 10 | After saving, neither the saved trips nor the trip itself show the days it repeats, only the next date. Not in the designer's note. | Log 2.6: "**Problem:** neither the list nor the trip says which days it repeats; I can only see the next date." | `<saved-trips>`, `<trip-save>` (a trip saved), `<next-trip>`; SPEC-17 rule 1 (on Trips, PG-16, not in the tester build) | DETAIL (Task 2 passed) | STRUCTURAL | AGENT only | — |
| 11 | After switching to another way, Back leads to the search, not to the trip. | Log 4.6: "the back link at the top now reads "Back to search", not "Back to trip details" as before. **Problem (small):** after the switch I can't get back to my trip's details from here." | `<way-drawer>` ("Switch to this for today"), the Back of the trip under way in `js/today.js`; SPEC-01, Start page, "Start the trip" | DETAIL | STRUCTURAL | AGENT only | — |
| 12 | At registration the tester did not see why she had to give her home address. | "non capisco perché io ti debba dare. L'indirizzo di casa … Se fosse stata un'icona forse l'avrei capito" (I don't understand why I should give you my home address … if it had been an icon I might have understood) — 3:44 | `<door-list>`, registration step Favourite addresses; SPEC-01, Account and first opening, step 7 | DETAIL | SURFACE | HUMAN only | — (it is about entering the address, not "recuperare l'indirizzo salvato") |
| 13 | At registration, Cancel sits above Save, which bothered the tester; the screen is not named. | "mi dà fastidio che il cancel sia sopra al Save" (it bothers me that cancel is above Save) — 3:44 | A dialog or bottom bar of the registration; `06_Design/Style.md`, "Back and the bottom bar" | DETAIL | SURFACE | HUMAN only | — |
| 14 | The PIN opened a numeric keypad, though a PIN may hold letters. | "Perché si apre la tastiera in un tastierino numerico? Pin numero hanno anche lettere." (Why does a numeric keypad open? PINs have letters too.) — 3:44 | `<pin-field>`; SPEC-01, Account and first opening, step 11 | DETAIL | SURFACE | HUMAN only | — |
| 15 | The tester asked why the app is in English. | "Poi mi spieghi perché l'hai fatto in inglese?" (Will you explain why you made it in English?) — 3:44 | `data/ui_text.js`; no spec section | DETAIL | SURFACE | HUMAN only | — |
| 16 | In the trip under way, the tester expected the legs to scroll, and they did not. | "qua mi aspetto che scorra ma in realtà non scorre" (here I expect it to scroll but it doesn't) — 10:16 | `<trip-live>`; SPEC-01, Start page, "Start the trip" (the legs as cards to swipe) | DETAIL | SURFACE | HUMAN only | — |
| 17 | On the trip of today, the name given to the trip is replaced by "To <destination>". | Log 4.1: "**Problem (small):** the page title reads "To Politecnico di Milano", not the name I gave the trip, "To university", so for a moment I was not sure it was my trip." | `<trip-save>` with the trip under way (`Proto.tripById("active")`); SPEC-01, Architecture, "The test prototype" | DETAIL | SURFACE | AGENT only | — |
| 18 | A new account already shows "Recent" places never searched. | Log 1.2: "**Problem:** a brand-new account already shows "Recent" places I never searched." | `<dest-search>`, `data/recents.js`; SPEC-01, Start page, "Search destination" | DETAIL | SURFACE | AGENT only | — |
| 19 | The Save page proposes a date that is not the device's date. | Log, summary: "the Save page proposes the date 2026-11-17 while the device date is 2026-12-14" | `<trip-save>` (the date from the mock clock); SPEC-01, Start page, "Save to your trips" | DETAIL | SURFACE | AGENT only | — |
| 20 | The place suggestions carry the word "Place", read as part of the name. | Log 1.3: "the word "Place" reads like part of the name" | `<dest-search>` (`Proto.lookup`); SPEC-01, Start page, "Search destination" | DETAIL | SURFACE | AGENT only | — |
| 21 | One error 404 in the console on the splash. | Log, Setup: "Console: one 404 on load." | `splash.html`; no spec section | DETAIL | SURFACE | AGENT only | — |

No finding has source BOTH. Every problem was found by only one of the two testers.

## 0. The designer's ideas

| Idea, in the designer's words | Verdict | Findings |
| --- | --- | --- |
| "Cercava qualcosa per recuperare l'indirizzo salvato" | NOT TESTED: no quote in the transcript shows the tester looking for a saved address. #12 is about entering the address at registration, not about finding it again | — |
| "in Saved trips si aspettava che ci fosse Aggiungi nuovo trip per crearne uno nuovo" | CONFIRMED | #3; the agent adds #4 |
| "Il problema è che alla tester dava solo la macchina come alternativa e nessuno tratto di mezzi pubblici" | CONFIRMED for the tester; the cause is not shown | #1; the agent got public transport, but wrong routes (#5) |
| "Task 2 no problem" | CONFIRMED for the tester: "Apro il profilo, guardo i viaggi salvati … lo apro e ho tutti i dettagli" (I open the profile, look at the saved trips … open it and have all the details) — 9:17. The agent did have problems | #4, #10 (agent) |
| "Il messaggio di cancellazione alert è troppo piccolo, dice di essere un utente che non legge e quindi dobbiamo è necessario più evidente" | CONFIRMED for the tester; the agent saw the alert at once (log 3.2) | #2 |
| "a lei venivano solo alternative via auto" | CONFIRMED | #1 |
| "ad ogni swirchsi presentava lo stesso problema in un loop infinito" | NOT TESTED: no quote describes the same problem at each switch. The transcript shows the app stuck (#6) and one hint of repeated tries: "Ti prego, Dimmi che arriva stavolta" (Please tell me it arrives this time) — 10:43 | #6 |
| "Facciamo in modo che non ci siano SOLO alternative via auto, la base dell'app è l'utilizzo dei mezzi pubblic, l'auto è solo un workaround" | NOT TESTED: a decision, which a test does not confirm or contradict. #1 is the situation it answers | #1 |

## 1. Tasks passed and failed

| Task | Human | Agent |
| --- | --- | --- |
| 1 Frequent trip | Not shown in full. A trip was saved, "Ho salvato un trip" (I saved a trip) — 7:13, but the transcript does not say whether its days were set. The way was car only (#1) | PASS: saved with Monday, Wednesday, Thursday (log 1.11 – 1.12) |
| 2 Find the trip | PASS, through Profile — 9:17 | PASS, after a dead end on the Trips tab (#4) |
| 3 Something goes wrong | FAIL: the moderator had to read the alert to her (#2) | PASS: "I saw right away which part will not run" (log, Task 3). It had been told a cancellation would come (log, "Deviations") |
| 4 Another way | FAIL: car-only alternatives (#1), the app stuck (#6); the moderator showed the path on his own phone — 18:03 | PASS: switched to the 08:32 way (log 4.5) |

## 2. Where the human and the agent disagree

- **Ways found:** the tester got the car only (#1). The agent got trains and underground, but through Switzerland (#5).
- **The cancellation:** the tester missed it (#2). The agent saw it at once (log 3.2), but it had read the moderator's note that a cancellation was coming.
- **The alert as something to tap:** the tester closed it twice, not taking it for something to tap (#7). The agent tapped the pill and went on to its trip (log 4.1).
- **Finding the trip:** the tester went straight to Profile (9:17). The agent tried the Trips tab first (#4).
- **Task 4:** the tester could not finish (#6). The agent finished.

## 3. Spec missing or unclear

- **Ways filtered by the means ticked (#1).** SPEC-01, Start page, shows the ways "that fit the means ticked". It does not say what the commuter sees when the means ticked leave only the car, or no public transport.
- **A broken car leg (#1, #2).** SPEC-01, "The test prototype", says one leg is "cancelled". The build showed "road closed" for a car leg (10:38). No spec says what a problem on a car leg is, or what its alternatives are.
- **Recovering a test that gets stuck (#6).** SPEC-01 gives `?reset` and a Log in with no account. Nothing says how a trip under way is found again when the app hangs.
- **Where to check the days a trip repeats (#10).** SPEC-17 rule 1 shows them on Trips (PG-16), which is not in the tester build. In SPEC-01, `<saved-trips>` holds "no day". Nothing says where the commuter checks them in the tester build.
- **The Trips tab on pages other than the map (#4).** SPEC-01, Navigation, makes Trips the map. It does not say what the tab does when the commuter is already inside its pages.
- **Back after a switch (#11).** SPEC-01, Start page, names only "← Back to trip details" and "← Back to search" (from the pill). The case after a switch is not said.
- **The name of the trip of today (#17).** The spec does not say whether the trip under way keeps the name given to it.
- **The date proposed on Save a trip (#19).** SPEC-01 says "the day of the search", and the real date for the timetables. It does not say which date is proposed when the mock clock and the device disagree.
- **Recent destinations on a new account (#18).** SPEC-01 lists "the recent destinations". It does not say what a new account shows.
- **The language of the interface (#15).** No spec says it.

## Connections

- [01_session_01_notes.md](../01_test/01_Human/01_session_01_notes.md): the designer's note that leads this report.
- [02_session_01_transcript.md](../01_test/01_Human/02_session_01_transcript.md): the transcript the human evidence is quoted from.
- [01_log.md](../01_test/02_Agent/01_log.md): the agent log the agent evidence is quoted from.
- [01_script.md](../01_test/01_script.md), [02_script_it.md](../01_test/02_script_it.md): the script both testers followed, in English and in Italian.

---
source: Claude
date: 2026-12-14 21:37
method: synthesis
status: draft
grade: n/a
confidence: low
tags: [design, interview, output, planning, disruption, usual-trip]
related: [01_session_01_notes.md, 02_session_01_transcript.md, 01_log.md, 01_script.md, 02_script_it.md]
---

# Test Report: Session 1

The user test of [01_script.md](../01_test/01_script.md): one human tester (session 1, run with [02_script_it.md](../01_test/02_script_it.md)) and one agent run as a tester ([02_Agent/01_log.md](../01_test/02_Agent/01_log.md)). The designer's note, [01_session_01_notes.md](../01_test/01_Human/01_session_01_notes.md), sets the order. The evidence comes from three sources:
- the transcript, [02_session_01_transcript.md](../01_test/01_Human/02_session_01_transcript.md);
- the video of the screen sharing, `03_session_01_video.mp4` in the same folder, kept on Marco's computer only;
- the agent log.

**How to read the evidence**
- A time such as "— 10:43" is where the speaker's turn starts in the transcript. A long turn can hold several quotes.
- "Video 6:40" is the minute of the video. What it shows is described, and the addresses are read from the browser's address bar. The video and the transcript share the same clock: both start with the call.
- Quotes are in Italian, with an English translation in brackets.
- "Log 2.1" is step 2.1 of the agent log.

**What weakens the comparison**
- The tester registered herself during Task 1, while the script has the moderator register beforehand. She then forgot the task: "Ricordami cosa dovevo fare che mi sono dimenticata mentre facevo la login" (Remind me what I had to do, I forgot while logging in) — 3:44.
- The tester used the browser of a computer, with the phone frame of the prototype, not a phone as the script says (video, from 1:50).
- The agent had seen part of the expected paths before acting. Under Task 3 it read the moderator's note that a cancellation comes after 10 seconds (log, "Deviations").
- The agent ran with a made-up position in Monza. The tester used her own position, in Cornate d'Adda.

## Findings

| # | What happened | Evidence | Where | Severity | Kind | Source | Designer's note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The tester got the car as the only way, because the means she ticked at registration left out the local bus, and every public transport way from her start needed one. | Video 3:40: Preferences, short distances, "Local bus" not ticked; video 6:10: Profile, "Long legs: High-speed train, Regional train, Car", "Short legs: On foot, Bike, Underground, Car"; video 6:40: from Cornate d'Adda to "MILANO CENTRALE, Milano", one way only, "Car 44 min", "Best for you". "Forse perché l'avevo selezionata" (Maybe because I had selected it) — 15:21; "Cioè car e basta non è non è corretto" (Car only is not correct) — 14:44 (moderator) | `<way-list>`: `fits()` keeps a way only if every means of it is ticked; registration step Preferences; SPEC-01, Start page, "A destination chosen" (the ways "that fit the means ticked") | BLOCKS | STRUCTURAL | HUMAN only | Confirms "dava solo la macchina come alternativa e nessuno tratto di mezzi pubblici" (Task 1) and "venivano solo alternative via auto" (Task 4); the cause is the means ticked, not the search |
| 2 | With the car leg broken ("road closed"), the alternatives offered the same car, at the same times. | Video 11:05 – 11:10: address `today.html?…&exclude=Rv5cyh2&switch=active`; the way shown: "44m 07:20 – 08:04", "Car 44 min", "Best for you", the same as the car just broken | `<way-list>`: `rides()` drops a way that rides the cancelled leg only by its run or its departure time, and a car leg has neither; SPEC-01, Architecture, "The test prototype"; SPEC-05, rule 1 | BLOCKS | STRUCTURAL | HUMAN only | Confirms "a lei venivano solo alternative via auto" |
| 3 | On the alternatives, the tester changed the time; the page lost the switch, so the way picked started a new trip instead of switching, and 10 seconds later the car broke again. She went round this loop more than once. | Video 11:14 – 11:16: "Leave now" opened, "Set"; 11:20: address `today.html?dest=…&scenario=none`, Back now "Back to search", no longer "Back to trip"; 11:20 – 11:24: Way detail with "Start the trip" and "Save to your trips", no "Switch to this for today"; 11:25 – 11:35: `today.html?live=R2pv5wp&…&from=way`, a new trip; 11:40 – 11:50: `exclude=R2pv5wp&switch=active`, so the car had broken again, and "No way with the means ticked in Options." (11:45); 12:20: `way.html?way=R4upurs`, the car at 08:20; 12:30: started; 12:40: "Car: road closed" again. "Ti prego, Dimmi che arriva stavolta." (Please tell me it arrives this time.) — 10:43; "ma è andato in tilt" (but it crashed) — 12:40 (moderator) | `js/today.js`: on "when-change" the page opens again with `dest` only, without `switch` and `exclude`; `<when-pick>`; SPEC-01, Start page, "When" | BLOCKS | STRUCTURAL | HUMAN only | Confirms "ad ogni swirchsi presentava lo stesso problema in un loop infinito" |
| 4 | The tester did not notice that a leg of her trip had broken; the moderator read the alert to her. | Video 10:28: "Car: road closed" in a pill under Back and on the leg card. "Non ho capito cos'è successo, è cambiata tipo la schermata." (I didn't understand what happened, the screen sort of changed.) — 10:30; "Aspetta, c'è scritto car road closed." (Wait, it says car road closed.) — 10:38 (moderator); "c'è scritto in piccolo … se non ci sono le iconcine io non leggo" (it's written small … without the little icons I don't read) — 10:43 | `<trip-live>` (the alert on the leg card), the pill under Back in `js/today.js`; SPEC-01, Architecture, "The test prototype"; `06_Design/Style.md` | BLOCKS | SURFACE | HUMAN only | Confirms "Il messaggio di cancellazione alert è troppo piccolo" |
| 5 | In the saved trips the tester looked for a way to add a trip and found none. | Video 6:20: Profile, Saved trips, "No saved trips yet. Search a destination and save a way.", no button. "lo cercavo qua in trip salvati e non mi dava la possibilità di aggiungerlo da qua … Crea un nuovo trip, per esempio." (I looked for it here in saved trips and it didn't let me add it from here … Create a new trip, for example.) — 7:39 | `<saved-trips>` (Profile, `profile.html?show=trips`); SPEC-01, Information architecture (PG-21 Profile) and Start page, "Save to your trips"; SPEC-17 rule 5 ("Add a trip" on PG-16, not in the tester build) | SLOWS | STRUCTURAL | HUMAN only | Confirms "in Saved trips si aspettava che ci fosse Aggiungi nuovo trip" |
| 6 | Looking for the saved trip, the agent tapped the Trips tab and nothing happened. | Log 2.1: "On the trip page, tapped the "Trips" tab at the bottom → nothing happened, still on the same trip. **Problem:** I expected the Trips tab to list my trips." | `<tab-bar>`; SPEC-01, Information architecture, Navigation (Trips is the map) | SLOWS | STRUCTURAL | AGENT only | Adds to "in Saved trips si aspettava che ci fosse Aggiungi nuovo trip": where the trips are kept |
| 7 | The agent's ways found went from Monza through Switzerland to Milan: 2h 41m for 15 km. | Log 1.5: "**Problem:** to go 15 km, the route crosses into Switzerland and back (2h 41m). Every train option in the list does the same." | `Proto.findWays` in `js/common.js` (Transitous), `<way-list>`; SPEC-01, Start page, "The ways found are real" | DETAIL (the agent saved it and went on) | STRUCTURAL | AGENT only | Adds to "dava solo la macchina come alternativa": the ways found are wrong for the agent too, in another way |
| 8 | The tester saved her trip with "Does not repeat": she opened the repeat menu and set no days. Not in the designer's note. | Video 6:50: Save to your trips, Repeat menu open, "Does not repeat" ticked; video 7:40: "Next trip · Tue 17 Nov · To MILANO CENTRALE" only. The moderator had said the days were not needed: "se non lo fai in dei giorni precisi. Ovviamente non lo puoi fare" (if you don't make it on set days. Of course you can't do it) — 2:59 | `<trip-save>`, `<repeat-pick>`; SPEC-01, Start page, "Save to your trips" | BLOCKS (the success criterion of Task 1) | not shown: the video does not show why | HUMAN only | — |
| 9 | Opening the link again, the tester could not log back in and had to register from the start. Not in the designer's note. | Video 13:20: a tab "Site not found · GitHub Pages", then Log in, "There is no account with this email"; 13:30: Create an account, step 1 again. "No, non funziona, devi registrarti da zero." (No, it doesn't work, you have to register from scratch.) — 13:10 (moderator); "Ho provato ad azzerarlo, non va comunque." (I tried resetting it, it still doesn't work.) — 17:55 | The tester build, `test_prototype/` (Log in has no account; what is kept under `test:`); SPEC-01, Architecture, "The test prototype" | SLOWS | STRUCTURAL | HUMAN only | — |
| 10 | The tester opened and closed "More details" of the broken leg, where the alert and "Search for alternatives" are, before going to the alternatives. Not in the designer's note. | Video 10:44: "Less details", "Car: road closed", "Search for alternatives"; 10:48: closed; 11:00: opened again; 11:05: the alternatives. "non mi sembrava una CTA, per quello l'ho chiusa due volte, quella del Dammi un'alternativa" (it didn't look like a call to action, that's why I closed it twice, the "give me an alternative" one) — 10:43 | `<trip-live>`, "More details" with the alert and "Search for alternatives"; SPEC-01, Architecture, "The test prototype" | SLOWS | SURFACE | HUMAN only | — Marco saw it and did not write it down; it is about the same alert as #4 |
| 11 | On the map before searching, the tester did not know what to do and wanted to choose the means first. Not in the designer's note. | "qua lo vedo vuoto e non capisco cosa devo fare, non è guidato" (here I see it empty and don't understand what to do, it's not guided) — 7:39; "mi sarebbe piaciuto avere un selettore … Anche come ci voglio andare" (I'd have liked a selector … also for how I want to get there) — 7:39 | `<home-map>`, `<dest-search>`; SPEC-01, Start page ("Nothing else"; "Options" only in the drawer) | SLOWS | STRUCTURAL | HUMAN only | — |
| 12 | Facing the broken leg, the tester expected the app to propose the new time, not to ask her to act. Not in the designer's note. | "Dimmi tu proponimelo tu l'orario … mi aspetto che sia sistema a venirmi incontro" (You tell me, you propose the time … I expect the system to come to meet me) — 10:43 | `<trip-live>` and `<trip-save>` ("Search for alternatives"); SPEC-05, rules 1 and 5 | DETAIL (no effect on the task is shown) | STRUCTURAL | HUMAN only | — |
| 13 | After saving, neither the saved trips nor the trip itself show the days it repeats, only the next date. Not in the designer's note. | Log 2.6: "**Problem:** neither the list nor the trip says which days it repeats; I can only see the next date." | `<saved-trips>`, `<trip-save>` (a trip saved), `<next-trip>`; SPEC-17 rule 1 (on Trips, PG-16, not in the tester build) | DETAIL (Task 2 passed) | STRUCTURAL | AGENT only | — |
| 14 | After switching to another way, Back leads to the search, not to the trip. | Log 4.6: "the back link at the top now reads "Back to search", not "Back to trip details" as before. **Problem (small):** after the switch I can't get back to my trip's details from here." | `<way-drawer>` ("Switch to this for today"), the Back of the trip under way in `js/today.js`; SPEC-01, Start page, "Start the trip" | DETAIL | STRUCTURAL | AGENT only | — |
| 15 | A new account already shows "Recent" places never searched. | Video 8:00: the search of a new account, "Recent": "Milano Centrale, Milan", "Via Isarco 35, Verona", "Arena di Verona, Verona", "Brescia, Brescia". Log 1.2: "**Problem:** a brand-new account already shows "Recent" places I never searched." | `<dest-search>`, `data/recents.js`; SPEC-01, Start page, "Search destination" | DETAIL | SURFACE | BOTH (the tester did not comment on it) | — |
| 16 | The Save page proposes a date that is not the day of the test. | Video 6:50: Date "17/11/2026" (the test was on 14 December 2026). Log, summary: "the Save page proposes the date 2026-11-17 while the device date is 2026-12-14" | `<trip-save>` (the date from the mock clock); SPEC-01, Start page, "Save to your trips" | DETAIL | SURFACE | BOTH (the tester did not comment on it) | — |
| 17 | At registration the tester did not see why she had to give her home address. | "non capisco perché io ti debba dare. L'indirizzo di casa … Se fosse stata un'icona forse l'avrei capito" (I don't understand why I should give you my home address … if it had been an icon I might have understood) — 3:44 | `<door-list>`, registration step Favourite addresses; SPEC-01, Account and first opening, step 7 | DETAIL | SURFACE | HUMAN only | — (it is about entering the address, not "recuperare l'indirizzo salvato") |
| 18 | In the dialog to add a favourite address, Cancel sits above Save, which bothered the tester. | Video 4:20: "Add a favourite address", "Cancel" above "Save". "mi dà fastidio che il cancel sia sopra al Save" (it bothers me that cancel is above Save) — 3:44 | `<door-list>` (its dialog), registration step Favourite addresses; SPEC-01, Account and first opening, step 7; `06_Design/Style.md`, "Dialogs" | DETAIL | SURFACE | HUMAN only | — |
| 19 | The PIN opened a numeric keypad, though a PIN may hold letters. | "Perché si apre la tastiera in un tastierino numerico? Pin numero hanno anche lettere." (Why does a numeric keypad open? PINs have letters too.) — 3:44 | `<pin-field>`; SPEC-01, Account and first opening, step 11 | DETAIL | SURFACE | HUMAN only | — |
| 20 | The tester asked why the app is in English. | "Poi mi spieghi perché l'hai fatto in inglese?" (Will you explain why you made it in English?) — 3:44 | `data/ui_text.js`; no spec section | DETAIL | SURFACE | HUMAN only | — |
| 21 | In the trip under way, the tester expected the legs to scroll; her trip had one leg only. | Video 10:20: "Leg 1 of 1", Car. "qua mi aspetto che scorra ma in realtà non scorre" (here I expect it to scroll but it doesn't) — 10:16 | `<trip-live>`; SPEC-01, Start page, "Start the trip" (the legs as cards to swipe) | DETAIL | SURFACE | HUMAN only | — |
| 22 | On the trip of today, the name given to the trip is replaced by "To <destination>". | Log 4.1: "**Problem (small):** the page title reads "To Politecnico di Milano", not the name I gave the trip, "To university", so for a moment I was not sure it was my trip." | `<trip-save>` with the trip under way (`Proto.tripById("active")`); SPEC-01, Architecture, "The test prototype" | DETAIL | SURFACE | AGENT only | — |
| 23 | The place suggestions carry the word "Place", read as part of the name. | Log 1.3: "the word "Place" reads like part of the name" | `<dest-search>` (`Proto.lookup`); SPEC-01, Start page, "Search destination" | DETAIL | SURFACE | AGENT only | — |
| 24 | One error 404 in the console on the splash. | Log, Setup: "Console: one 404 on load." | `splash.html`; no spec section | DETAIL | SURFACE | AGENT only | — |

## 0. The designer's ideas

| Idea, in the designer's words | Verdict | Findings |
| --- | --- | --- |
| "Cercava qualcosa per recuperare l'indirizzo salvato" | NOT TESTED: no quote in the transcript and no moment in the video show the tester looking for a saved address. #17 is about entering the address at registration | — |
| "in Saved trips si aspettava che ci fosse Aggiungi nuovo trip per crearne uno nuovo" | CONFIRMED | #5; the agent adds #6 |
| "Il problema è che alla tester dava solo la macchina come alternativa e nessuno tratto di mezzi pubblici" | CONFIRMED. The video shows the cause: the means ticked at registration left out the local bus, and the filter dropped every public transport way. It was not a fault of the search | #1; the agent got public transport, but wrong routes (#7) |
| "Task 2 no problem" | CONFIRMED for the tester: "Apro il profilo, guardo i viaggi salvati … lo apro e ho tutti i dettagli" (I open the profile, look at the saved trips … open it and have all the details) — 9:17. The agent did have problems | #6, #13 (agent) |
| "Il messaggio di cancellazione alert è troppo piccolo, dice di essere un utente che non legge e quindi dobbiamo è necessario più evidente" | CONFIRMED for the tester; the agent saw the alert at once (log 3.2) | #4; #10 is about the same alert |
| "a lei venivano solo alternative via auto" | CONFIRMED | #1, #2 |
| "ad ogni swirchsi presentava lo stesso problema in un loop infinito" | CONFIRMED by the video. The loop has two causes: the broken car is offered again as its own alternative (#2), and changing the time drops the switch, so the way picked starts a new trip that breaks again (#3) | #2, #3 |
| "Facciamo in modo che non ci siano SOLO alternative via auto, la base dell'app è l'utilizzo dei mezzi pubblic, l'auto è solo un workaround" | NOT TESTED: a decision, which a test does not confirm or contradict. #1 shows where the car-only ways came from: the means the tester ticked | #1, #2 |

## 1. Tasks passed and failed

| Task | Human | Agent |
| --- | --- | --- |
| 1 Frequent trip | FAIL on the success criterion: a trip was saved, "Ho salvato un trip" (I saved a trip) — 7:13, but with "Does not repeat" (#8), and the way was car only (#1) | PASS: saved with Monday, Wednesday, Thursday (log 1.11 – 1.12) |
| 2 Find the trip | PASS, through Profile — 9:17 | PASS, after a dead end on the Trips tab (#6) |
| 3 Something goes wrong | FAIL: the moderator had to read the alert to her (#4) | PASS: "I saw right away which part will not run" (log, Task 3). It had been told a cancellation would come (log, "Deviations") |
| 4 Another way | FAIL: the loop of car-only alternatives (#2, #3); then the registration again (#9); the moderator showed the path on his own computer — video 16:30 – 18:50 | PASS: switched to the 08:32 way (log 4.5) |

## 2. Where the human and the agent disagree

- **Ways found:** the tester got the car only, because of the means she ticked (#1). The agent, with every means ticked, got trains and underground, but through Switzerland (#7).
- **The cancellation:** the tester missed it (#4). The agent saw it at once (log 3.2), but it had read the moderator's note that a cancellation was coming.
- **The alternatives:** the tester was offered the same broken car (#2), then lost the switch by changing the time (#3). The agent did not change the time and switched at the first try (log 4.3 – 4.5).
- **The days of the trip:** the tester set none (#8). The agent set three (log 1.10).
- **Finding the trip:** the tester went straight to Profile (9:17). The agent tried the Trips tab first (#6).
- **Shared:** both saw "Recent" places on a new account (#15) and a date that was not the day of the test (#16); only the agent remarked on them.

## 3. Spec missing or unclear

- **Ways filtered by the means ticked (#1).** SPEC-01, Start page, shows the ways "that fit the means ticked". It does not say whether a way is dropped when one of its legs uses a means not ticked, such as a local bus to the station. Nor does it say whether the commuter is told that ways were left out, when some are still shown.
- **The alternatives to a broken car leg (#2).** SPEC-01, "The test prototype", says one leg is "cancelled"; the build shows "road closed" for a car leg. No spec says what a problem on a car leg is, or which ways replace it.
- **Changing the time on the search of alternatives (#3).** SPEC-01, Start page, "When", says the ways found follow the time chosen. It does not say whether the search of alternatives stays a search of alternatives, with its "Switch to this for today", after the time is changed.
- **Recovering a test that goes wrong (#9).** SPEC-01 gives `?reset` and a Log in with no account. Nothing says how the tester gets back to where they were.
- **Where to check the days a trip repeats (#13).** SPEC-17 rule 1 shows them on Trips (PG-16), which is not in the tester build. In SPEC-01, `<saved-trips>` holds "no day". Nothing says where the commuter checks them in the tester build.
- **The Trips tab on pages other than the map (#6).** SPEC-01, Navigation, makes Trips the map. It does not say what the tab does when the commuter is already inside its pages.
- **Back after a switch (#14).** SPEC-01, Start page, names only "← Back to trip details" and "← Back to search" (from the pill). The case after a switch is not said.
- **The name of the trip of today (#22).** The spec does not say whether the trip under way keeps the name given to it.
- **The date proposed on Save a trip (#16).** SPEC-01 says "the day of the search", and the real date for the timetables. It does not say which date is proposed when the mock clock and the real date disagree.
- **Recent destinations on a new account (#15).** SPEC-01 lists "the recent destinations". It does not say what a new account shows.
- **The language of the interface (#20).** No spec says it.

## Connections

- [01_session_01_notes.md](../01_test/01_Human/01_session_01_notes.md): the designer's note that leads this report.
- [02_session_01_transcript.md](../01_test/01_Human/02_session_01_transcript.md): the transcript the human evidence is quoted from.
- `03_session_01_video.mp4`, in the same folder as the transcript, on Marco's computer only: the video the moments marked "Video" come from.
- [01_log.md](../01_test/02_Agent/01_log.md): the agent log the agent evidence is quoted from.
- [01_script.md](../01_test/01_script.md), [02_script_it.md](../01_test/02_script_it.md): the script both testers followed, in English and in Italian.

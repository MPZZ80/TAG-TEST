# Test Log: Agent as Tester

- **Date:** 2026-12-14 20:28
- **Link:** <https://mpzz80.github.io/TAG-TEST/05_Prototype/archive/test_prototype/splash.html?scenario=registration>
- **Script:** `07_Test/test/script.md`, metadata date 2026-12-14 19:20 (commit `7f7092ec`). App version shown in Profile: 20261214191244.
- **Device:** headless Chrome, mobile view 390 × 844, touch on, made-up position set in Monza (IT), position allowed.
- **Data entered:** made up (Test User, test@example.com, PIN abc123). No real personal data.
- **Deviations:** I read the screen as text and screenshots and tapped by label, not with real fingers. While reading the Task 1 scenario I also saw the first line of its expected path ("Search destination"). Under the Task 3 scenario, I saw the moderator note that a cancellation comes after 10 seconds. I did not open any other part of the expected paths before finishing a task.

## Setup (moderator part, before Task 1)

- 0 · Opened the link → splash "Commute" with "Create an account" / "Log in", and a dialog "Install the app". Console: one 404 on load.
- 0 · Tapped "Continue in the browser" → dialog closed.
- 0 · Tapped "Create an account" → Step 1/8 Your details; "Proceed" off.
- 0 · Filled first name, last name, email, ticked Terms → Proceed → Step 2/8 Position.
- 0 · Tapped "Allow" → Step 3/8 Preferences.
- 0 · Ticked Regional train, On foot, Underground → Proceed → Step 4/8 Getting around.
- 0 · Proceed with nothing ticked → Step 5/8 Favourite addresses.
- 0 · Tapped "Skip" → Step 6/8 Notifications.
- 0 · Ticked Notification → Proceed → Step 7/8 Recap with my name and email.
- 0 · Proceed → Step 8/8 Choose a PIN → typed 6 characters → Proceed → Confirm your PIN → typed again → Proceed.
- 0 · Landed on "Today", the map with my position, "Search destination", tabs Trips / Notifications.

## Task 1: Tell the app about a frequent trip

My trip: from home in Monza to the university (Politecnico di Milano), Monday, Wednesday and Thursday.

- 1.1 · Tapped "Search destination" → a sheet "Where are you going?" with a text field.
- 1.2 · Saw a list "Recent": Milano Centrale, Via Isarco 35 Verona, Arena di Verona, Brescia. **Problem:** a brand-new account already shows "Recent" places I never searched.

  ![1-03-recent-list-on-new-account](screenshots/1-03-recent-list-on-new-account.png)

- 1.3 · Typed "Politecnico di Milano" → 10 suggestions, some odd ("Politecnico di Milano, Piacenza Place · Piacenza"; the word "Place" reads like part of the name).
- 1.4 · Tapped "Politecnico di Milano, Polo di Milano, Milan" → From "Your position", To the Politecnico, a list "Ways found", the first "2h 41m, 07:32 – 10:13, Best for you". The car is 20 min.
- 1.5 · Tapped the first way → its legs: walk 22 min to Monza, Regional **Monza → Chiasso**, wait 31 min, Intercity **Chiasso → Milano Centrale**, M2, Tram 19. **Problem:** to go 15 km, the route crosses into Switzerland and back (2h 41m). Every train option in the list does the same. A real commuter would not trust it.

  ![1-05-route-via-chiasso](screenshots/1-05-route-via-chiasso.png)

- 1.6 · Kept it anyway (the task is to save a trip) → tapped "Save to your trips" → page "Save to your trips": From Piazza Giosuè Carducci 6 Monza, To the Politecnico, Name (optional), Date 2026-11-17, Repeat "Does not repeat", Save.
- 1.7 · Typed the name "To university".
- 1.8 · Tapped "Repeat" → menu: Does not repeat, Every day, Every week, Every month, Every year, Custom…
- 1.9 · Tapped "Custom…" → dialog "Repeat": Weekly, every 1 week, day buttons M T W T F S S with Tuesday already on, End Never.
- 1.10 · Turned on Monday, Wednesday, Thursday and turned off Tuesday → the sentence reads "Occurs every Monday, Wednesday, Thursday from Tuesday, 17 November 2026."
- 1.11 · Tapped "Save" in the dialog → the Repeat button now reads "Every Monday, Wednesday, Thursday".
- 1.12 · Tapped "Save" → back on the way, a message "Trip saved", and the button now reads "Delete from saved trips".

**Result Task 1: PASS.** The trip is saved with the repeat I named (Mon, Wed, Thu), without help.

## Task 2: Find the trip again

- 2.1 · On the trip page, tapped the "Trips" tab at the bottom → nothing happened, still on the same trip. **Problem:** I expected the Trips tab to list my trips.

  ![2-01-trips-tab-does-nothing](screenshots/2-01-trips-tab-does-nothing.png)

- 2.2 · Tapped "Trips" again → still nothing.
- 2.3 · Tapped "Back to results" → the list of ways again; no sign of my saved trip.
- 2.4 · Tapped "Back to search" → the map, now with a pill "Next trip · Wed 18 Nov · To university" and "On time".
- 2.5 · Tapped the pill → page "To university": the legs, "The trip will start automatically on Wed 18 Nov", "Start the trip", "Delete this trip". The repeat days are not shown.
- 2.6 · Tapped the profile icon → Profile: "Saved trips · 1 trip saved · Manage" → tapped Manage → "Saved trips": "To university, From Piazza Giosuè Carducci 6 to Politecnico di Milano, See more". **Problem:** neither the list nor the trip says which days it repeats; I can only see the next date.

  ![2-06-saved-trips-no-repeat-days](screenshots/2-06-saved-trips-no-repeat-days.png)


**Result Task 2: PASS.** I opened the saved trip, and the next one is Wednesday 18 November. My first look (the Trips tab) was a dead end.

## Task 3: Something goes wrong

- 3.1 · From Saved trips, tapped "See more" → the trip → tapped "Start the trip" → live view "Your trip to Politecnico di Milano…, leg by leg", "On time", the legs as cards, Leg 1 of 9 Walk "In progress".
- 3.2 · Waited, watching the screen → after about 10 seconds a pill with a yellow triangle at the top: "Regional 25508 cancelled"; the "On time" went away; a red dot on Notifications; on the Leg 2 card, "Regional 25508 cancelled".
- 3.3 · What I would say aloud: "My train from Monza, the Regional 25508, is cancelled."

**Result Task 3: PASS.** I saw right away which part will not run (leg 2, the Regional 25508 Monza → Chiasso).

## Task 4: Choose another way

- 4.1 · Tapped the pill "Regional 25508 cancelled" → today's trip with the alert, and under leg 2 "Regional 25508 cancelled" and a link "Search for alternatives". **Problem (small):** the page title reads "To Politecnico di Milano", not the name I gave the trip, "To university", so for a moment I was not sure it was my trip.

  ![4-01-trip-name-replaced](screenshots/4-01-trip-name-replaced.png)

- 4.2 · Tapped "Search for alternatives" → the ways found again, without my cancelled one: first "08:32 – 11:13, Best for you" (also via Chiasso), others at 09:32, the car at 07:20.
- 4.3 · Tapped the 08:32 way → its legs and a button "Switch to this for today".
- 4.4 · Tapped "Switch to this for today" → dialog "Switch to this way for today? Your trip goes on by this way from now." with Cancel and Switch.
- 4.5 · Tapped "Switch" → live view of the new way: "On time", Leg 1 of 9 Walk 08:32 – 08:54 "In progress", Leg 2 Regional 25510.
- 4.6 · Noticed that the back link at the top now reads "Back to search", not "Back to trip details" as before. **Problem (small):** after the switch I can't get back to my trip's details from here.

  ![4-06-back-to-search-after-switch](screenshots/4-06-back-to-search-after-switch.png)


**Result Task 4: PASS.** I confirmed another way, and the live view follows the new way. I did not wait for "You have arrived".

## Summary

| Task | Result | Main problem |
| --- | --- | --- |
| 1 Frequent trip | PASS | The route found goes Monza → Chiasso (Switzerland) → Milan, 2h 41m for 15 km |
| 2 Find the trip | PASS | The Trips tab does nothing on a trip page; the saved trips are in Profile; the repeat days are shown nowhere |
| 3 Something goes wrong | PASS | — |
| 4 Another way | PASS | Trip name replaced by "To <destination>"; "Back to search" after the switch |

Other small things: "Recent" places on a new account; the suggestions say "Place"; the Save page proposes the date 2026-11-17 while the device date is 2026-12-14 (perhaps the app's mock clock); one 404 in the console on the splash page.

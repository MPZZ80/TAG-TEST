---
source: Claude
date: 2026-12-14 21:18
method: generated
status: draft
grade: n/a
confidence: n/a
tags: [design, internal, script, disruption, usual-trip]
related: [02_script_it.md, 01_session_01_notes.md, SPEC-01_foundation.md, SPEC-05_ways-out-when-the-trip-breaks.md, SPEC-17_trips.md]
---

# User Test Script: Frequent Trip and Alternative

**Goal of the test:** Can a commuter configure his frequent trip[s] and select an alternative when a problem comes up?

**Length:** 12 minutes, with the tester thinking aloud. Intro 1 min · Task 1 3½ min · Task 2 1½ min · Task 3 2 min · Task 4 2½ min · Follow-up 1½ min.

**Link for the tester:** <https://mpzz80.github.io/TAG-TEST/05_Prototype/archive/test_prototype/index.html>. To start from nothing, add `?reset`: <https://mpzz80.github.io/TAG-TEST/05_Prototype/archive/test_prototype/index.html?reset>

**Build tested:** the tester build, `05_Prototype/archive/test_prototype/index.html` (SPEC-01, Architecture, "The test prototype"), on a phone, online. It finds real routes for any place (Transitous, OSRM), so the tester can use a real trip of their own. It has no fares, and it cancels one leg 10 seconds after a trip is started.

**Before the session (moderator, not timed):** open the `?reset` link above on the tester's phone, complete the registration and allow the position, so that the tester starts on the map. Ask the tester to think of a trip they make often that takes at least one bus, tram, underground or train. A trip made only on foot or by car gets no cancelled leg in Task 3.

## 1. Intro

Read aloud:

> Thank you for helping us today. We are testing the app, not you, so there are no wrong answers, and if something is hard to do, that is the app's fault. As you go, please think aloud: tell me what you are looking at, what you expect to happen and what surprises you. I will read you four short situations, and I may not answer questions during a task, because I want to see how the app works without me.

## 2. Tasks

### Task 1: Tell the app about a frequent trip (3½ min)

**Scenario (read aloud):**

> Think of the trip you make most often, for example to work or to study. Set up the app so that it knows this trip and the days you make it.

**Expected path:**

1. Trips tab, the map (`today.html`, `<home-map>`) → "Search destination" (`<dest-search>`) → the destination typed and picked from the suggestions.
2. From and To at the top (`<trip-ends>`) and the ways found in the drawer (`<way-drawer>`, `<way-list>`) → one way tapped.
3. Way detail (`way.html?way=&dest=`, `<way-drawer>` with `<way-legs>`) → "Save to your trips".
4. Save a trip (`save.html?way=&dest=`, `<trip-save>`): an optional name, the date, then "Repeat" (`<repeat-pick>`): "Every week", or "Custom…" for several weekdays → "Save".
5. Back on Way detail with the banner "Trip saved"; the button now reads "Delete from saved trips".

**Success criterion:** the trip is saved with a repeat that matches the days the tester named, without help. Saved with "Does not repeat" counts as a partial success: note it.

**Watch for:** whether the tester looks for the days before or after picking a way; whether they find "Custom…" for more than one weekday; the empty state "Where do you start from?" if the position is not known.

### Task 2: Find the trip again (1½ min)

**Scenario (read aloud):**

> A few days later, you want to check the trips you have told the app about and when the next one is.

**Expected path (either):**

- From the map: the pill "Next trip · <day> · <name>" (`<next-trip>`) → the saved trip (`save.html?trip=&from=map`, `<trip-save>`).
- From the profile icon at the top right → Profile (`profile.html`, `<saved-trips>`: "1 trip saved", "Manage") → the list (`profile.html?show=trips`) → "See more" → the saved trip (`save.html?trip=`).

On the saved trip: its legs (`<way-legs>`), "The trip will start automatically on <day>", "Start the trip", "Delete this trip".

**Success criterion:** the tester opens the saved trip and says on which day it is next made.

**Watch for:** where the tester looks first. The saved trips live in Profile, not under the Trips tab.

### Task 3: Something goes wrong (2 min)

**Scenario (read aloud):**

> It is the day of that trip and you are about to leave. Use the app to follow the trip as you travel, and tell me if anything changes.

After the tester starts the trip, the moderator stays silent. The cancellation arrives 10 seconds after the start.

**Expected path:**

1. The saved trip (`save.html?trip=`) → "Start the trip" → the live view (`today.html?live=`, `<home-map>`, `<trip-live>`: the legs as cards to swipe above the tab bar, "On time" under "← Back to trip details").
2. After 10 seconds, one leg is cancelled (non-happy state: **cancelled**). The tester sees any of these:
   - the pill with a yellow triangle under Back, "<leg> cancelled" (it replaces "On time");
   - the triangle and "<leg> cancelled" on that leg's card in `<trip-live>`, and in its "More details";
   - the red dot on the Notifications tab → Notifications (`alerts.html`, `<trip-notices>`): "On your trip to <destination>", the time, "<leg> cancelled".

**Success criterion:** within about a minute of the cancellation, the tester says aloud which part of the trip will not run.

**If they miss it:** after 1 minute, say "Something has changed on your trip" and note it as a failure.

### Task 4: Choose another way (2½ min)

**Scenario (read aloud):**

> That part of your journey will not run today, but you still need to get there. Use the app to continue your trip another way.

**Expected path (any of them):**

1. The pill under Back → the trip of today (`save.html?trip=active&on=`, `<trip-save>` with the alert and `<way-legs>`) → "Search for alternatives" by the cancelled leg. Or: "More details" on the leg's card (`<trip-live>`) → "Search for alternatives". Or: the notification in `<trip-notices>` → the same trip of today, scrolled to the leg.
2. The ways found again without the cancelled way (`today.html?dest=&exclude=&switch=active`, `<way-drawer>`, `<way-list>`) → one way tapped.
3. Way detail (`way.html?…&switch=active`) → "Switch to this for today" → the dialog (`<confirm-choice>`) "Switch to this way for today?" → "Switch".
4. The live view on the new way (`today.html?live=`): the dot moves along it by itself, then "You have arrived" and "End trip".

For a cancelled **bus** only, a shorter path: "More details" → "Take the next <bus>" → the dialog "Take the next <bus>?" → "Take it".

**Success criterion:** the tester confirms another way (or the next bus) and the live view shows the trip going on by it. Reaching "You have arrived" is not needed.

**Watch for:** whether the tester trusts that the new way replaces the old one for today only; whether the confirmation dialog is read or tapped through.

## 3. Follow-up

1. When the trip broke, how sure were you that the app had understood what was happening? What made you sure or unsure?
2. How does setting up the days of your trip compare with how you keep track of your usual trips today?
3. Is there anything you expected the app to do for you that it did not?

## Not testable yet

The specifications promise these, but the tester build cannot show them. No task covers them.

**Not built at all:**

- **The app opening on the usual trip** (SPEC-01 Start page, "Once a trip is saved"; SPEC-04): the page of the trip of today was removed from the prototype on 2026-12-14. Today the start page is the map with the "Next trip" pill.
- **A late run in the tester build:** the test only simulates a cancellation. "Late" exists only in the mock scenarios of the main prototype.
- **A message outside the app when the trip breaks** (SPEC-05, "The user receives"): there is no push or email. There is only the red dot on Notifications (and the fake lock screen of the main prototype).

**Built in the main prototype only (`05_Prototype/archive/nycta_prototype/`, mock data), not in the tester build:**

- **The list of trips with "Follow today", and Edit trip** (SPEC-17, PG-16 and PG-22, `trips.html`, `trip.html`): not among the tester build's pages, and no link to them from its navigation.
- **Cost, ticket validity and how full each way is expected to be** (SPEC-05 rules 2 and 7, alternatives on Run, `run.html`): the real ways of the tester build have no price, no ticket and no fullness.
- **The time after which no way reaches the door** (SPEC-05 rule 3): mock data on Run only.
- **Settings for alerts on the usual trip** (SPEC-03, `alerts.html` in the main prototype): in the tester build that page is Notifications only.

## Connections

- [02_script_it.md](02_script_it.md): the Italian version of this script, for Italian testers.
- [01_session_01_notes.md](01_Human/01_session_01_notes.md): Marco's notes from session 1, run with this script.
- [SPEC-01_foundation.md](../../04_Specifications/SPEC-01_foundation.md): the start page, Save a trip, the trip started, and the test prototype that this script runs on.
- [SPEC-05_ways-out-when-the-trip-breaks.md](../../04_Specifications/SPEC-05_ways-out-when-the-trip-breaks.md): the ways out when a leg breaks, tested in Tasks 3 and 4.
- [SPEC-17_trips.md](../../04_Specifications/SPEC-17_trips.md): keeping more than one trip and how often each is made, partly tested in Tasks 1 and 2.

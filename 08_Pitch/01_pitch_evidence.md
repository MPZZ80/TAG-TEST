---
source: Claude
date: 2026-12-19 10:03
method: synthesis
status: draft
grade: C
confidence: low
tags: [design, desk, synthesis, disruption, information, mode-choice, late-info, no-alternative, tight-connection, usual-trip]
related: [00_Features_index.md, F-01_real-state-vehicle-source.md, F-02_ways-still-open-trip.md, F-03_early-warning-usual-trip.md, F-04_one-search-one-booking.md, F-06_whether-connection-still-holds.md, F-10_car-against-train-office.md, F-11_usual-trip-glance.md, 07_survey_results.md, SPEC-00_overview.md]
---

# Pitch: Features and the Evidence Behind Them

The features Marco chose for the pitch to the course jury (2026-12-18), each traced back to the research: feature → touchpoints → notes → quote. The deck is [index.html](index.html). Every quote below was checked against its note on 2026-12-18 (all 28 found); translations are those of the notes. Interviewees are named by their trip, not by name.

The grade of a quote is the grade of its note in [Index.md](../Index.md); interview and survey notes have no grade yet (`n/a`). The file's grade is the most common among the graded notes quoted, counted once per note: A 4, B 4, C 9, so C. Confidence per finding under section 12 of the desk research instructions: medium for F-01, F-06 and F-04 + F-10 (one grade A note each), low for F-02, F-11 and F-03; the tie is written `low`.

## The deck and what backs each slide

Revised the same day on Marco's request: six slides, the pain points without naming the research, and one slide per solution with a loop recorded from the prototype (`media/`). The sections below the table keep the full chain for each feature.

| Slide | What it shows | Backed by |
| --- | --- | --- |
| 1 Cover | Name, payoff, author | — |
| 2 Context | The usual trip of the prototype's persona as a chain: car, wait, high-speed train, underground, walk | [00_Intro/Brief/brief.md](../00_Intro/Brief/brief.md); the mock way W1 of the prototype |
| 3 The research | 132 published sources, 3 interviews, 18 survey answers, 109 moments of the commute, 26 features | [Doc_Notes/README.md](../01_Research/03_Desk_Research/Doc_Notes/README.md) (132 sources, seven languages); [04_Interviews/README.md](../01_Research/04_Interviews/README.md); [07_survey_results.md](../01_Research/05_Survey/07_survey_results.md) (18 kept, 17 from Belgium); [00_Touchpoints_index.md](../02_Analysis/01_Touchpoints/00_Touchpoints_index.md) (109); [00_Features_index.md](../02_Analysis/02_Features/00_Features_index.md) (26) |
| 4 What we found | Six pain points, no sources named on the slide | "The problem, in numbers" and sections 1–6 below: too late (F-01, F-03, survey Q18), alone when it breaks (F-02, survey Q19–Q20), the change (F-06, survey Q10), one app per means (F-04 + F-10, GR-006), not at a glance (F-11), own rules (interview, Como–Lugano commuter: the 12-minute threshold; pain-point tag `workarounds`) |
| 5 How it works | Two sources: the official notices first (delays, cancellations, works) and, where there are none, the delay worked out from the positions that commuters share on board, compared with where the train should be; the alert to the others; nobody has to report anything, but anyone can ("Report a problem" on a leg of the trip under way, `<leg-report>`, SPEC-01) | Asked by Marco on 2026-12-18 as the base of the features. In the product: the Position step of the registration, "Shared anonymously, it also tells other travellers how late a bus or train really is when the operator gives no live data" ([SPEC-01](../04_Specifications/SPEC-01_foundation.md), Account and first opening). A way of working, not a research finding; simulated in the prototype, whose delays come from mock data |
| 6 Solution 1: set up your trip | Loop: Search destination → a way → Save to your trips, with a name → Repeat, the days → Trip saved | Asked by Marco on 2026-12-19. Section 5 (F-11): saved trips are what regular travellers of OR-008 use most; SPEC-01 (Save to your trips), SPEC-17 |
| 7 Solution 2: your trip at a glance | Loop: Today → Next trip → the whole trip → Start → the legs as cards | Section 5 (F-11); SPEC-04, SPEC-17 |
| 8 Solution 3: when the trip breaks | Loop: a locked phone, the notification of the delay, the alert card → Search for alternatives → a way → Switch | Sections 1, 2, 3 (F-01, F-06, F-02); SPEC-02, SPEC-05, SPEC-07 |
| 9 Solution 4: book it all at once (still under evaluation) | Loop: Way detail → Book → Confirm and pay → Tickets, scrolled | Section 4 (F-04; F-08 for the tickets); SPEC-10 |
| 10 Thank you | Marco's name, the course, the links to the prototype (with its QR code) and to the project book | No evidence: closing slide |

The alerts before leaving (F-03, section 6) are no longer a slide of their own; their evidence stays below because it backs "You find out too late".

### The quotes on the solution slides

Chosen again on 2026-12-18, so that each fits what its loop shows.

| Slide | Quote | Source |
| --- | --- | --- |
| 6 Solution 1: set up your trip | 'The only good thing about the NS app is that you can save trips and get updates to plan your day' (shortened on the slide) | [OR-008](../01_Research/03_Desk_Research/Doc_Notes/Online_Reviews/OR-008_apple-app-store_2026_ns-app-nl.md) (C), in English in the original |
| 7 Solution 2: at a glance | 'Als ik na een uur de app weer open om te zien welke overstap ik moest hebben, dan ... moet ik alles opnieuw invoeren' (EN: when I open the app again after an hour to see which change I had, I have to enter everything again) | [OR-008](../01_Research/03_Desk_Research/Doc_Notes/Online_Reviews/OR-008_apple-app-store_2026_ns-app-nl.md) (C) |
| 8 Solution 3 | "Non capisco perché un'app non ufficiale te lo possa dire prima, e tu no" (EN: I do not understand why an unofficial app can tell me earlier and you cannot) | Interview, Como–Lugano commuter ([notes](../01_Research/04_Interviews/Matteo_Rizzetto_notes.md), n/a) |
| 9 Solution 4 | 'I find it rather complicated navigating multiple websites for each type of transport to find my journey': about finding the trip, not about paying for it | [AP-015](../01_Research/03_Desk_Research/Doc_Notes/Academic_Papers/AP-015_mcilroy_2023_this-where-public-transport.md) (A) |

## The features first chosen

| # | Feature | Touchpoints | Evidence | Prototype screen | Spec |
| --- | --- | --- | --- | --- | --- |
| 1 | [F-01](../02_Analysis/02_Features/F-01_real-state-vehicle-source.md) The real state of the run, with its source and its reason | 13 | strong | `run.html?scenario=late` | SPEC-02 |
| 2 | [F-06](../02_Analysis/02_Features/F-06_whether-connection-still-holds.md) Whether the connection still holds | 6 | strong | `connection.html?scenario=late` | SPEC-07 |
| 3 | [F-02](../02_Analysis/02_Features/F-02_ways-still-open-trip.md) The ways still open when the trip breaks | 12 | strong | `run.html?scenario=cancelled` | SPEC-05 |
| 4 | [F-04](../02_Analysis/02_Features/F-04_one-search-one-booking.md) + [F-10](../02_Analysis/02_Features/F-10_car-against-train-office.md) Every way door to door, car included, booked as one | 8 + 4 | strong | `results.html` | SPEC-08, SPEC-10 |
| 5 | [F-11](../02_Analysis/02_Features/F-11_usual-trip-glance.md) The usual trip at a glance | 3 | strong | `today.html` | SPEC-04, SPEC-17 |
| 6 | [F-03](../02_Analysis/02_Features/F-03_early-warning-usual-trip.md) Early warning on the usual trip | 10 | weak | `alerts.html` | SPEC-03 |

## The problem, in numbers

From the survey ([07_survey_results.md](../01_Research/05_Survey/07_survey_results.md); 17 Belgian answers, one country, rail users over-represented):

- 16 of 17 had at least one trip not as planned in the last month; 6 about once a week (Q16).
- 15 of 17 name a delay as what went wrong last time (Q17).
- 11 of 17 found out at the stop or station, or were never told; 1 before leaving home (Q18).
- 8 of 17 have no backup plan (Q20); 13 of 17 simply waited (Q19).
- 6 of 17 say the change is the part that costs most effort or worry, the largest group (Q10).

From the desk research: only 26% of rail passengers buy after comparing options and prices; 12% avoid buying separate tickets for fear of being stranded at a missed connection ([GR-006](../01_Research/03_Desk_Research/Doc_Notes/Global_Reports/GR-006_european-commission_2026_swd-300-impact-assessment.md), grade A).

## 1. F-01: The real state of the run

- [OR-006](../01_Research/03_Desk_Research/Doc_Notes/Online_Reviews/OR-006_apple-app-store_2026_flixbus-it.md) (C): 'dall'app risultava in orario durante le 3 ore di ritardo' (EN: in the app it was shown on time for the 3 hours).
- [OR-014](../01_Research/03_Desk_Research/Doc_Notes/Online_Reviews/OR-014_apple-app-store_2026_sbb-mobile-ch.md) (C): 'Bei meiner Pendelverbindung, die betroffen ist, heisst es alles gruen - fuer morgen' (EN: for my commute connection, which is affected, it says all green, for tomorrow).
- [AP-004](../01_Research/03_Desk_Research/Doc_Notes/Academic_Papers/AP-004_alyavina_2020_mobility-as-service-sustainable.md) (A): 'no one quite knows what's gone wrong and why. And then you almost end up making that decision yourself'.
- [AP-021](../01_Research/03_Desk_Research/Doc_Notes/Academic_Papers/AP-021_jimenez_2018_user-perception-transfers-multimodal.md) (B): 'When you know the waiting time for the next train or bus, waiting becomes more enjoyable and relaxing'.
- [OF-002](../01_Research/03_Desk_Research/Doc_Notes/Online_Forums/OF-002_eisenbahnforum_2016_eisenbahnforum-reiseerlebnisse-bahn.md) (C): 'Sagen Sie doch gleich, dass nichts mehr kommt. Dann wissen wir wenigstens Bescheid' (EN: tell us straight that nothing else is coming; then at least we know).
- Interview, Como–Lugano commuter ([notes](../01_Research/04_Interviews/Matteo_Rizzetto_notes.md), n/a): a third-party app's times are "più veritieri rispetto a quelli di Trenitalia, e rispetto a quelli dei tabelloni" (EN: more truthful than the operator's and than the station boards).

## 2. F-06: Whether the connection still holds

- Interview, Como–Lugano commuter (n/a): over 12 minutes late before Lugano, "io il treno l'ho già perso" (EN: I have already missed the train).
- [OR-014](../01_Research/03_Desk_Research/Doc_Notes/Online_Reviews/OR-014_apple-app-store_2026_sbb-mobile-ch.md) (C): 'vedo il bus letteralmente un minuto dopo passarmi davanti ... io dopo rischio sempre di perdere il treno' (EN: the bus passes in front of me one minute later ... then I always risk missing the train).
- [GR-046](../01_Research/03_Desk_Research/Doc_Notes/Global_Reports/GR-046_digital-agency-japan_2025_idou-juyou-no-haaku-saishu-houkokusho.md) (B): 'the connection between public transport services is not smooth, so I use the car'.
- [AP-015](../01_Research/03_Desk_Research/Doc_Notes/Academic_Papers/AP-015_mcilroy_2023_this-where-public-transport.md) (A): 'the risk that one trip is delayed and then you miss the next part of your journey'.
- Survey Q10: the change is the hardest part for 6 of 17.

## 3. F-02: The ways still open when the trip breaks

- [OR-007](../01_Research/03_Desk_Research/Doc_Notes/Online_Reviews/OR-007_apple-app-store_2026_db-navigator-de.md) (C): 'Alternative connections suggested by the app are often not feasible'.
- [OR-005](../01_Research/03_Desk_Research/Doc_Notes/Online_Reviews/OR-005_apple-app-store_2026_trainline-gb.md) (C): 'no suggestion by the app for alternatives'.
- [OF-002](../01_Research/03_Desk_Research/Doc_Notes/Online_Forums/OF-002_eisenbahnforum_2016_eisenbahnforum-reiseerlebnisse-bahn.md) (C): 'Anscheinend weiß niemand so genau, welcher Bus nun wann wohin fährt' (EN: apparently nobody knows which bus goes where and when); teenagers ask 'ab wann macht es Sinn, sich abholen zu lassen?' (EN: from what point does it make sense to be fetched?).
- [GR-040](../01_Research/03_Desk_Research/Doc_Notes/Global_Reports/GR-040_trb_2003_tcrp-92-traveler-information.md) (C): 'should I continue to wait, switch to a different mode, or give up altogether?'
- [OR-011](../01_Research/03_Desk_Research/Doc_Notes/Online_Reviews/OR-011_apple-app-store_2026_kakao-t-kr.md) (C): 'I was going to be late so I got off the subway and called a taxi, and I was later than the subway'.
- Survey Q19–Q20: 13 of 17 waited; 8 of 17 have no backup plan.

## 4. F-04 + F-10: Every way door to door, booked as one

- [AP-015](../01_Research/03_Desk_Research/Doc_Notes/Academic_Papers/AP-015_mcilroy_2023_this-where-public-transport.md) (A): 'I find it rather complicated navigating multiple websites for each type of transport to find my journey'.
- [GR-049](../01_Research/03_Desk_Research/Doc_Notes/Global_Reports/GR-049_molit-korea_2023_k-maas-pilot-announcement.md) (B): 'check the means of transport and the best route on the smartphone and then book and pay for each means in its own app'.
- [GR-006](../01_Research/03_Desk_Research/Doc_Notes/Global_Reports/GR-006_european-commission_2026_swd-300-impact-assessment.md) (A): only 26% buy after comparing options and prices; 12% avoid separate tickets for fear of being stranded.
- [GR-037](../01_Research/03_Desk_Research/Doc_Notes/Global_Reports/GR-037_imove-australia_2021_sydney-maas-trial-final-report.md) (B): 'One person discovered a bus route to work they did not know existed'; public transport considered only if it takes less than double the driving time.
- [AP-016](../01_Research/03_Desk_Research/Doc_Notes/Academic_Papers/AP-016_mcilroy_2024_reservation-i-have-that.md) (A): 'I add up all the costs usually (tickets + car park) vs taking my car'.
- Interview, Verona–Milan commuter ([notes](../01_Research/04_Interviews/Marco_Palermo_notes.md), n/a): an app "che magari mi fa vedere tutto quanto, tutte le opzioni possibili" (EN: which shows me everything, all the possible options).
- Interview, Como–Lugano commuter (n/a): "By train he would be home at about 19:30 with everything still to do."

## 5. F-11: The usual trip at a glance

- [GR-037](../01_Research/03_Desk_Research/Doc_Notes/Global_Reports/GR-037_imove-australia_2021_sydney-maas-trial-final-report.md) (B): 'Participants overwhelmingly already decide their mode of transport before using a journey planner to check the schedule'.
- [OR-008](../01_Research/03_Desk_Research/Doc_Notes/Online_Reviews/OR-008_apple-app-store_2026_ns-app-nl.md) (C): 'Als ik in de ochtend vertrek, wil ik snel kunnen zien welk perron ik moet zijn' (EN: when I leave in the morning I want to see quickly which platform I need).
- [OR-014](../01_Research/03_Desk_Research/Doc_Notes/Online_Reviews/OR-014_apple-app-store_2026_sbb-mobile-ch.md) (C): 'Wenn ich am Bahnhof umsteige, moechte ich auf einen Blick sehen, wann ich auf welchem Gleis sein muss' (EN: when I change at a station I want to see at a glance when I must be on which platform).

## 6. F-03: Early warning on the usual trip (weak, and contradicted)

- [OR-005](../01_Research/03_Desk_Research/Doc_Notes/Online_Reviews/OR-005_apple-app-store_2026_trainline-gb.md) (C): 'I still cannot set a simple notification on 2 trains I use the most to tell me if they are late or cancelled every day'.
- [OR-009](../01_Research/03_Desk_Research/Doc_Notes/Online_Reviews/OR-009_apple-app-store_2026_trenitalia-app-it.md) (C): notifications set for the usual train 'non arrivano' (EN: do not arrive); and 'Ogni mattina mi arrivano 8/10 notifiche identiche sui lavori notturni ... ho dovuto disattivarle' (EN: every morning 8 to 10 identical notifications about night works ... I had to turn them off).
- Interview, Como–Lugano commuter (n/a): "ti avvisano davvero all'ultimo per i treni cancellati" (EN: they really warn you at the last moment about cancelled trains).
- Survey Q18: 1 of 17 found out before leaving home.
- **Against:** survey Q14: 8 of 17 do not want automatic alerts, 5 did not know they were possible, 2 would like them. This is why the feature is shown as "only when something changes, only on travel days", the answer to the OR-009 complaint.

## Limits

- The features' evidence marks come from [00_Features_index.md](../02_Analysis/02_Features/00_Features_index.md): strong means at least one grade A note or two grade B notes behind a touchpoint.
- Most quotes are grade C (app reviews, forums): many voices, low weight each. The grade A sources (AP-004, AP-015, AP-016, GR-006) carry the claims about planning and connections.
- The survey is 17 answers from one country; the interviews are three. Neither is graded.
- F-03 is shown as a hypothesis to test, not a finding.

## Connections

- [00_Features_index.md](../02_Analysis/02_Features/00_Features_index.md): the list the features were chosen from.
- [F-01_real-state-vehicle-source.md](../02_Analysis/02_Features/F-01_real-state-vehicle-source.md), [F-02_ways-still-open-trip.md](../02_Analysis/02_Features/F-02_ways-still-open-trip.md), [F-03_early-warning-usual-trip.md](../02_Analysis/02_Features/F-03_early-warning-usual-trip.md), [F-04_one-search-one-booking.md](../02_Analysis/02_Features/F-04_one-search-one-booking.md), [F-06_whether-connection-still-holds.md](../02_Analysis/02_Features/F-06_whether-connection-still-holds.md), [F-10_car-against-train-office.md](../02_Analysis/02_Features/F-10_car-against-train-office.md), [F-11_usual-trip-glance.md](../02_Analysis/02_Features/F-11_usual-trip-glance.md): the features shown, with the quotes copied here.
- [07_survey_results.md](../01_Research/05_Survey/07_survey_results.md): the numbers of the problem slide and the counter-evidence on alerts.
- [SPEC-00_overview.md](../04_Specifications/SPEC-00_overview.md): the specifications that turned the features into the prototype screens shown in the deck.

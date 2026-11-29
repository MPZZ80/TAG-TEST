---
source: Claude
date: 2026-11-29 23:33
method: synthesis
status: draft
grade: n/a
confidence: n/a
tags: [design, internal, output, information, first-last-mile]
related: [US-F-23_stop-approaching.md, F-23_stop-approaching.md, HMW-26_let-young-commuter-madrid-bus.md, SPEC-00_overview.md, SPEC-01_foundation.md, SPEC-04_todays-trip-at-a-glance.md, SPEC-02_real-state-of-the-run.md, OQ-03_reaching-the-commuter-without-looking.md, OQ-29_how-far-before-the-stop.md, OQ-30_reaching-a-commuter-who-is-asleep.md]
---

# SPEC-14: The Stop Approaching

Use this file as a prompt: it describes one behaviour to build within the architecture of the foundation: a frontend-only prototype made of web components, with all data from mock datasets in `data/`.

## User stories served

One row per story this specification serves, copied as written.

| Story ID or feature | Persona | Story | What this specification covers of it |
| --- | --- | --- | --- |
| [F-23](../02_Analysis/03_User_Stories/US-F-23_stop-approaching.md) | a young commuter in Madrid (desk persona) | As a young commuter in Madrid (desk persona), on a bus, two stops before her own, I want to be told when my stop is approaching, so that she can sit without thinking about the stop and not miss it if she falls asleep. | All of it |

**Why these stories belong together:** One story.

## Traceability

| | |
| --- | --- |
| **Features** | [F-23](../02_Analysis/02_Features/F-23_stop-approaching.md) |
| **Touchpoints** | [TP-074](../02_Analysis/01_Touchpoints/TP-074_staying-alert-so-miss.md) |
| **Problem questions** | [HMW-26](../03_Ideation/01_How_Might_We/HMW-26_let-young-commuter-madrid-bus.md) |
| **Concepts** | [C26-01](../03_Ideation/02_Ideas/C26-01_nudge-near-stop.md), [C26-02](../03_Ideation/02_Ideas/C26-02_something-she-wears.md), [C26-03](../03_Ideation/02_Ideas/C26-03_driver-s-call.md), [C26-04](../03_Ideation/02_Ideas/C26-04_stops-announced-every-bus.md), [C26-05](../03_Ideation/02_Ideas/C26-05_light-before-stop.md), [C26-06](../03_Ideation/02_Ideas/C26-06_neighbour-wakes.md), [C26-07](../03_Ideation/02_Ideas/C26-07_stop-set-boarding.md), [C26-08](../03_Ideation/02_Ideas/C26-08_alarm-time.md), [C26-09](../03_Ideation/02_Ideas/C26-09_stop-terminus.md), [C26-10](../03_Ideation/02_Ideas/C26-10_get-off-now.md), [C26-11](../03_Ideation/02_Ideas/C26-11_stops-left.md), [C26-12](../03_Ideation/02_Ideas/C26-12_free-ride-back.md) |
| **Families** | [FAM-01](../03_Ideation/02_Ideas/FAM-01_told-where-they.md) Told where they are, [FAM-08](../03_Ideation/02_Ideas/FAM-08_one-answer-data.md) One answer, not data, [FAM-10](../03_Ideation/02_Ideas/FAM-10_lies-ahead-known-beforehand.md) What lies ahead, known beforehand, [FAM-11](../03_Ideation/02_Ideas/FAM-11_place-shows.md) The place shows it, [FAM-12](../03_Ideation/02_Ideas/FAM-12_person-spot.md) A person on the spot, [FAM-15](../03_Ideation/02_Ideas/FAM-15_knows-traveller.md) It knows the traveller, [FAM-16](../03_Ideation/02_Ideas/FAM-16_settled-beforehand.md) Settled beforehand, [FAM-22](../03_Ideation/02_Ideas/FAM-22_money-covers-failure.md) Money covers the failure, [FAM-26](../03_Ideation/02_Ideas/FAM-26_travellers-carry-together.md) Travellers carry it together, [FAM-27](../03_Ideation/02_Ideas/FAM-27_change-trip-habit.md) Change the trip or the habit |
| **Stages covered** | main leg |
| **Marks** | FAM-01 3 · 1 · 3; FAM-08 3 · 1 · 3; FAM-10 3 · 1 · 3; FAM-11 2 · 1 · 3; FAM-12 2 · 1 · 3; FAM-15 2 · 3 · 2; FAM-16 2 · 3 · 2; FAM-22 1 · 1 · 1; FAM-26 1 · 2 · 3; FAM-27 1 · 1 · 0 (valuable · feasible · relevant, by family, from [04_Ideas_prioritization.md](../03_Ideation/02_Ideas/04_Ideas_prioritization.md)) |
| **Foundation** | Principle 3; Channels |

Concepts and families are references only: the behaviour below comes from the stories.

## Description

Tells the commuter when their stop is approaching, so they can travel without watching for it.

## Operating logic

- **Starts when:** The commuter is on a run whose stop to get off is known: the leg in progress of the trip of the day, or, before it, the next leg with a run.
- **Needs to know:** The stop to get off: from the trip of the day (SPEC-04) or set by the commuter on boarding (here); where the vehicle is (SPEC-02) or the commuter's position if allowed (SPEC-01); the channels (SPEC-01).
- **Rules:**
  1. Let the commuter set the stop to get off when boarding, if the trip of the day does not give it.
  2. Tell the commuter, in a way that reaches them without looking, when the stop is approaching [not traced: how far before].
  3. Repeat if the commuter does not respond, until the stop [not traced: how often].
- **States:** `watching` → `told` → `arrived`.
- **The user receives:** A message on the chosen channel, in a form that reaches them without looking [technology choice open].
- **Depends on:** Trip of the day ([SPEC-04](SPEC-04_todays-trip-at-a-glance.md)); Real state of a run ([SPEC-02](SPEC-02_real-state-of-the-run.md)); Consent to use position ([SPEC-01](SPEC-01_foundation.md), Initial set-up); Channels ([SPEC-01](SPEC-01_foundation.md), Initial set-up)
- **Provides:** none

## Architecture

- **Pages** (from the information architecture of [SPEC-01](SPEC-01_foundation.md)): **Stop** (PG-10): the whole page, for the leg in progress (or the next leg with a run), reached also from the stop message; **Today (start page)** (PG-01): on the leg in progress when it has a run, the line "You get off at <stop>: told 5 minutes before", leading to the stop page.
- **Components:**
  - `<stop-watch>`: the run the commuter is on, the state of the watch (watching, told, arrived), the stop to get off from the trip with a choice of the run's stops to change it when boarding, when they will be told (minutes before the expected arrival, repeats), the stops still to come with their expected times, the commuter's own marked, and the channels it reaches them on (those set up, with vibration and sound, which need no looking); a "Simulate" box: "The train approaches the stop" (told, the warning shown), "No response" (repeated, up to the maximum), "Arrive" (arrived); reads the leg, `runs`, `stop`, `profile.channels`.
  - `<stop-line>`: on Today, the line on the leg in progress, leading to the stop page; reads the leg and `stop`.
  - `<message-preview>`: defined in the foundation ([SPEC-01](SPEC-01_foundation.md), Architecture); reused, for the warning on the lock screen.
- **Datasets:**
  - `stop` (defined here): `warn_before` (minutes, provisional 5, OQ-29), `repeat_every` (minutes, provisional 2), `repeat_max` (provisional 3), `channels_without_looking[]` (provisional: vibration and sound, OQ-03). The run and the stop are not stored here: they come from the trip of the day (`profile.trips`) and its runs.
  - `runs` (defined in the foundation): the run the commuter is on, its stops and expected times.
  - `notifications` (defined in the foundation): `stop.any[]`.
- **Simulated events:**
  - The stop approaching: the buttons of the "Simulate" box show the warning and its repeats on the page, up to `repeat_max`; the lock screen shows the warning of `notifications.stop` (Milano Centrale, the stop of the leg in progress). How it reaches a commuter who is asleep is [technology choice open].
  - Where the commuter is: the configurator; with the commuter on leg 2, Today shows the line on the train leg.

## When things go wrong

- **Neither the vehicle's position nor the commuter's is known:** the product says it cannot warn on this run.
- **No stop set:** nothing is watched; the commuter is asked to set it.
- **Nothing set up:** the stop page shows the invitation to set up the first trip.
- **Not yet on the run:** the stop page shows the next run of the trip, and says so.

## Out of scope

Anything after getting off (SPEC-13).

## Acceptance criteria

- **Given** a stop set on boarding **when** the bus is two stops before it **then** the commuter is told.
- **Given** no position available **when** the commuter sets a stop **then** they are told the product cannot warn on this run.
- **Given** the commuter on the high-speed train of today's trip **when** they open Today **then** the train leg says they get off at Milano Centrale and will be told 5 minutes before, and leads to the stop page.
- **Given** the warning sent **when** the commuter does not respond **then** it is repeated every 2 minutes, at most 3 times.

## Open questions

Each question has its own file in [01_Open_Questions/](01_Open_Questions/00_Open_questions_index.md), with its chain to the research.

- **[OQ-03](01_Open_Questions/OQ-03_reaching-the-commuter-without-looking.md)** How does a message reach a commuter who cannot look at a screen, for example while driving to the station or on a rerouted drive? [technology choice open] Research: ⚠ not supported.
- **[OQ-29](01_Open_Questions/OQ-29_how-far-before-the-stop.md)** How far before the stop is the commuter told, and how often is it repeated if they do not respond? [not traced] Research: ⚠ not supported.
- **[OQ-30](01_Open_Questions/OQ-30_reaching-a-commuter-who-is-asleep.md)** What reaches a commuter who has fallen asleep before their stop? [technology choice open] Research: ⚠ not supported.

## Connections

- [US-F-23_stop-approaching.md](../02_Analysis/03_User_Stories/US-F-23_stop-approaching.md): a story this specification serves.
- [F-23_stop-approaching.md](../02_Analysis/02_Features/F-23_stop-approaching.md): the feature behind story F-23.
- [HMW-26_let-young-commuter-madrid-bus.md](../03_Ideation/01_How_Might_We/HMW-26_let-young-commuter-madrid-bus.md): the problem question written from a story it serves.
- [SPEC-00_overview.md](SPEC-00_overview.md): the overview that lists this specification.
- [SPEC-01_foundation.md](SPEC-01_foundation.md): the foundation it stands on.
- [SPEC-04_todays-trip-at-a-glance.md](SPEC-04_todays-trip-at-a-glance.md): provides elements this specification depends on.
- [SPEC-02_real-state-of-the-run.md](SPEC-02_real-state-of-the-run.md): provides elements this specification depends on.
- [OQ-03_reaching-the-commuter-without-looking.md](01_Open_Questions/OQ-03_reaching-the-commuter-without-looking.md): an open question this specification raises.
- [OQ-29_how-far-before-the-stop.md](01_Open_Questions/OQ-29_how-far-before-the-stop.md): an open question this specification raises.
- [OQ-30_reaching-a-commuter-who-is-asleep.md](01_Open_Questions/OQ-30_reaching-a-commuter-who-is-asleep.md): an open question this specification raises.

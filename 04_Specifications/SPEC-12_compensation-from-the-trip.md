---
source: Claude
date: 2026-12-14 00:56
method: synthesis
status: draft
grade: n/a
confidence: n/a
tags: [design, internal, output, disruption, tools, refunds]
related: [US-F-16_compensation-claim-started-delayed.md, F-16_compensation-claim-started-delayed.md, HMW-19_help-british-traveller-after-delay.md, SPEC-00_overview.md, SPEC-01_foundation.md, SPEC-04_todays-trip-at-a-glance.md, SPEC-02_real-state-of-the-run.md, SPEC-10_tickets-that-work-when-needed.md, OQ-27_claims-on-tickets-from-a-seller.md]
---

# SPEC-12: Compensation From the Trip

Use this file as a prompt: it describes one behaviour to build within the architecture of the foundation: a frontend-only prototype made of web components, with all data from mock datasets in `data/`.

## User stories served

One row per story this specification serves, copied as written.

| Story ID or feature | Persona | Story | What this specification covers of it |
| --- | --- | --- | --- |
| [F-16](../02_Analysis/03_User_Stories/US-F-16_compensation-claim-started-delayed.md) | a British traveller (desk persona) | As a British traveller (desk persona), after a delay on a ticket bought through a ticket seller, I want to start the compensation claim from the delayed trip itself, wherever the ticket was bought, so that the compensation does not depend on going to the train company. | Part of it: whether the delay gives a right, the conditions, and the way to the operator's website, whoever sold the ticket; the claim itself is made on that website, so it still goes through the train company (Marco, 2026-11-29) |

**Why these stories belong together:** One story.

## Traceability

| | |
| --- | --- |
| **Features** | [F-16](../02_Analysis/02_Features/F-16_compensation-claim-started-delayed.md) |
| **Touchpoints** | [TP-104](../02_Analysis/01_Touchpoints/TP-104_claiming-compensation-after-delay.md), [TP-105](../02_Analysis/01_Touchpoints/TP-105_complaining-after-poor-experience.md) |
| **Problem questions** | [HMW-19](../03_Ideation/01_How_Might_We/HMW-19_help-british-traveller-after-delay.md) |
| **Concepts** | [C19-01](../03_Ideation/02_Ideas/C19-01_seller-claims.md), [C19-02](../03_Ideation/02_Ideas/C19-02_paid-claim.md), [C19-03](../03_Ideation/02_Ideas/C19-03_claim-agent.md), [C19-04](../03_Ideation/02_Ideas/C19-04_proof-ready.md), [C19-05](../03_Ideation/02_Ideas/C19-05_owed.md), [C19-06](../03_Ideation/02_Ideas/C19-06_seller-s-duty.md), [C19-07](../03_Ideation/02_Ideas/C19-07_one-claim-point.md), [C19-08](../03_Ideation/02_Ideas/C19-08_credit-once.md), [C19-09](../03_Ideation/02_Ideas/C19-09_cover-bought-ticket.md), [C19-10](../03_Ideation/02_Ideas/C19-10_logged-board.md), [C19-11](../03_Ideation/02_Ideas/C19-11_claim-path-known-purchase.md), [C19-12](../03_Ideation/02_Ideas/C19-12_claim-together.md) |
| **Families** | [FAM-07](../03_Ideation/02_Ideas/FAM-07_told-sooner.md) Told sooner, [FAM-08](../03_Ideation/02_Ideas/FAM-08_one-answer-data.md) One answer, not data, [FAM-14](../03_Ideation/02_Ideas/FAM-14_step-done-them.md) The step done for them, [FAM-22](../03_Ideation/02_Ideas/FAM-22_money-covers-failure.md) Money covers the failure, [FAM-25](../03_Ideation/02_Ideas/FAM-25_rules-rights.md) Rules and rights, [FAM-26](../03_Ideation/02_Ideas/FAM-26_travellers-carry-together.md) Travellers carry it together |
| **Stages covered** | disruption |
| **Marks** | FAM-07 2 · 1 · 2; FAM-08 3 · 1 · 3; FAM-14 3 · 1 · 3; FAM-22 1 · 1 · 1; FAM-25 2 · 1 · 1; FAM-26 1 · 2 · 3 (valuable · feasible · relevant, by family, from [04_Ideas_prioritization.md](../03_Ideation/02_Ideas/04_Ideas_prioritization.md)) |
| **Foundation** | Sources of information; The things it deals with (trip, ticket) |

Concepts and families are references only: the behaviour below comes from the stories.

## Description

Shows the commuter's past trips with a delay and, only where the delay meets the conditions of the trip's operator, lets them ask for compensation: the conditions are explained, and the request is made on the operator's own website (Marco, 2026-11-29).

## Operating logic

- **Starts when:** The commuter opens the claims from Tickets, or a message after a delayed trip whose delay meets the operator's conditions.
- **Needs to know:** The trip and its real delay, with its source (SPEC-04, SPEC-02); the ticket used and its seller (SPEC-10); the compensation conditions of each operator, which the product is taken to have (Marco, 2026-11-29).
- **Rules:**
  1. For each past trip with a delay, say whether the delay may give compensation under its operator's conditions, and how much of the price.
  2. Show "Ask for compensation" only on a trip whose delay meets its operator's conditions; on the others, say from how many minutes that operator pays.
  3. "Ask for compensation" opens a modal with the operator's conditions for that trip (the shares by minutes late and the other conditions: time to ask, ticket code, and so on), the ticket, a message that the commuter will be taken to the operator's website to file the claim, and "File claim".
  4. "File claim" takes the commuter to the operator's own website, where the claim is filed; the product does not fill, send or follow the claim (Marco, 2026-11-29). In the prototype "File claim" does nothing. A ticket bought from a seller is claimed from the operator too.
- **States:** A past trip: compensation possible, or not, under its operator's conditions. No state of a claim: the claim is made outside the product.
- **The user receives:** Inside the product: whether compensation is possible, the conditions, and the way to the operator's website. Outside the product: a message after a delayed trip that meets the conditions.
- **Depends on:** Trip of the day ([SPEC-04](SPEC-04_todays-trip-at-a-glance.md)); Real state of a run ([SPEC-02](SPEC-02_real-state-of-the-run.md)); Tickets held ([SPEC-10](SPEC-10_tickets-that-work-when-needed.md))
- **Provides:** none

## Architecture

- **Pages** (from the information architecture of [SPEC-01](SPEC-01_foundation.md)): **Claims** (PG-08): the whole page; **Tickets** (PG-07): a link to the claims of past trips, under the tickets, until 2026-12-14, when it went with the list of tickets held (Marco removed moving and entering tickets); Claims and its components were moved to `05_Prototype/archive/` on 2026-12-14 (Marco), for later.
- **Components:**
  - `<claim-list>`: the past trips with a delay, each with its run, date, minutes late and their source, operator and seller, and whether it may give compensation and how much; "Ask for compensation" only where the conditions are met; reads `claims.trips[]`, `claims.operators[]`; reacts to "Ask for compensation", which opens `<claim-conditions>`.
  - `<claim-conditions>`: the modal: the operator's conditions for the trip, the ticket, the message that the commuter will be taken to the operator's website to file the claim, "File claim" (which does nothing in the prototype) and "Close"; reads the trip and its operator.
- **Datasets:**
  - `claims` (defined here): `operators[{id, name, rules[{from_minutes, share}], conditions[], site}]`, `trips[{id, date, run, operator, delay, delay_source, ticket, seller, price}]`. Mock: four past trips of the Verona–Milan commuter, two that meet the conditions (34 and 65 minutes with the national operator) and two that do not (12 minutes; 42 minutes with an operator that pays from 60).
  - `notifications` (defined in the foundation): a `claims` entry, the message after a delayed trip that meets the conditions.
- **Simulated events:**
  - The message after a delayed trip: the lock screen shows the `claims` entry of `notifications`, which opens Claims.
  - "File claim" does nothing: the operator's website is not opened.

## When things go wrong

- **No ticket entered for the trip:** the conditions are shown, and the commuter is told to have the ticket at hand; it can be entered in Tickets (SPEC-10).
- **The real delay is unknown:** no compensation is said possible; the operator's conditions still say from how many minutes it pays.
- **The conditions of an operator are unknown:** the trip says so, with no button.

## Out of scope

Refunds for tickets not used (SPEC-10). Filling, sending and following the claim inside the product: it is made on the operator's website (Marco, 2026-11-29).

## Acceptance criteria

- **Given** a trip 34 minutes late with an operator that pays from 30 minutes **when** the commuter opens Claims **then** the trip shows that it may give 25% of the price back, and "Ask for compensation".
- **Given** a trip 42 minutes late with an operator that pays from 60 minutes **when** the commuter opens Claims **then** there is no button, and the trip says from how many minutes that operator pays.
- **Given** "Ask for compensation" **when** the commuter taps it **then** a modal shows the operator's conditions, the ticket, a message that they will be taken to the operator's website to file the claim, and "File claim".
- **Given** "File claim" in the prototype **when** the commuter taps it **then** nothing happens.

## Open questions

Each question has its own file in [01_Open_Questions/](01_Open_Questions/00_Open_questions_index.md), with its chain to the research.

- **[OQ-27](01_Open_Questions/OQ-27_claims-on-tickets-from-a-seller.md)** How does a compensation claim reach the operator when the ticket was bought from a ticket seller? [technology choice open] Research: ⚠ not supported. Decided on 2026-11-29: the request is made on the operator's website, whoever sold the ticket.

## Connections

- [US-F-16_compensation-claim-started-delayed.md](../02_Analysis/03_User_Stories/US-F-16_compensation-claim-started-delayed.md): a story this specification serves.
- [F-16_compensation-claim-started-delayed.md](../02_Analysis/02_Features/F-16_compensation-claim-started-delayed.md): the feature behind story F-16.
- [HMW-19_help-british-traveller-after-delay.md](../03_Ideation/01_How_Might_We/HMW-19_help-british-traveller-after-delay.md): the problem question written from a story it serves.
- [SPEC-00_overview.md](SPEC-00_overview.md): the overview that lists this specification.
- [SPEC-01_foundation.md](SPEC-01_foundation.md): the foundation it stands on.
- [SPEC-04_todays-trip-at-a-glance.md](SPEC-04_todays-trip-at-a-glance.md): provides elements this specification depends on.
- [SPEC-02_real-state-of-the-run.md](SPEC-02_real-state-of-the-run.md): provides elements this specification depends on.
- [SPEC-10_tickets-that-work-when-needed.md](SPEC-10_tickets-that-work-when-needed.md): provides elements this specification depends on.
- [OQ-27_claims-on-tickets-from-a-seller.md](01_Open_Questions/OQ-27_claims-on-tickets-from-a-seller.md): an open question this specification raises.

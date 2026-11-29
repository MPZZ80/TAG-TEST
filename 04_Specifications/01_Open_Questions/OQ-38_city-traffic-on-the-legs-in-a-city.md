---
source: Claude
date: 2026-11-29 21:36
method: synthesis
status: draft
grade: n/a
confidence: n/a
tags: [design, desk, questions, disruption, mode-choice, first-last-mile]
related: [00_Open_questions_index.md, SPEC-02_real-state-of-the-run.md, SPEC-08_every-way-door-to-door.md, OQ-35_problems-on-car-and-walking-legs.md, TP-079_sitting-traffic-nothing-else.md]
---

# OQ-38: City traffic on the legs in a city

One open question of the specifications, listed in [00_Open_questions_index.md](00_Open_questions_index.md).

| | |
| --- | --- |
| **Question** | How does city traffic count on the legs made inside a city (to the station, from the station to the door): where does the product learn it, how much slower must a leg be before it counts, and is the commuter told before leaving? |
| **Raised in** | [SPEC-08](../SPEC-08_every-way-door-to-door.md) (rule 9: bikes and e-scooters for the legs inside a city, where city traffic counts) and [SPEC-02](../SPEC-02_real-state-of-the-run.md) (rule 20: the alternatives that fit the kind of leg) |
| **Marker** | [not traced] [technology choice open] |
| **Research support** | Partly: traffic jams on the way to work are in the research, and depend on the city where the work is; no note says what the commuter would do on a city leg slowed by traffic |
| **State** | partly decided |
| **Decision** | 2026-11-29 (Marco): a city leg slowed by traffic gets the options available in the city, shown as the alternatives are shown elsewhere ([SPEC-02](../SPEC-02_real-state-of-the-run.md) rule 20): underground, tram, bus, bike, e-scooter, taxi, car sharing, on foot. Still open: the source of the traffic, how much slower counts, and whether the commuter is told before leaving |
| **Decided on** | 2026-11-29, in part |

## Why it is open

Marco raised city traffic on 2026-11-29, while grouping the means of transport: bikes and e-scooters make sense on the legs inside a city because of its traffic, and no specification had spoken of it. The ways and the alternatives already follow the kind of leg; what is missing is when traffic makes a city leg late, and from what data.

## Chain to the research

| Step | Item | What it says |
| --- | --- | --- |
| Specification | [SPEC-08](../SPEC-08_every-way-door-to-door.md) | Rule 9: bikes and e-scooters for the legs inside a city, never the main leg |
| Specification | [SPEC-02](../SPEC-02_real-state-of-the-run.md) | Rule 20: the alternatives that fit the kind of leg; in a city, car, bicycle, bus, tram, underground, a shared vehicle, on foot |
| Touchpoint | [TP-079](../../02_Analysis/01_Touchpoints/TP-079_sitting-traffic-nothing-else.md) | Sitting in traffic, with nothing else to do; answered by no feature |
| Interview | [Matteo_Rizzetto_notes](../../01_Research/04_Interviews/Matteo_Rizzetto_notes.md), quoted in TP-079 | "è proprio una tortura per me stare fermo in macchina" (it is real torture for me to sit still in the car) |
| Source | [GR-035](../../01_Research/03_Desk_Research/Doc_Notes/Global_Reports/GR-035_bfs-are_2023_mikrozensus-mobilitaet-verkehr-2021.md) | 21% of drivers are in a jam on the way to work at least once a week, 6% every day, depending on whether the workplace is in a city; smoother traffic in cities is the first measure asked for |
| Source | [AP-027](../../01_Research/03_Desk_Research/Doc_Notes/Academic_Papers/AP-027_keyes_2018_changing-influences-commuting-mode.md) | Urban congestion is not captured by that survey, by the authors' own account |

## What the research says

Jams on the way to work are common and tied to the city where the work is (GR-035), and sitting in them is felt as a torture (TP-079). No note says whether the commuter wants another means for the city leg when traffic is heavy, nor which source the product would read: TP-079 was answered by no feature for that reason. See also [OQ-35](OQ-35_problems-on-car-and-walking-legs.md) on being told of traffic on the car legs.

## Connections

- [SPEC-08_every-way-door-to-door.md](../SPEC-08_every-way-door-to-door.md), [SPEC-02_real-state-of-the-run.md](../SPEC-02_real-state-of-the-run.md): the specifications that raise this question.
- [OQ-35_problems-on-car-and-walking-legs.md](OQ-35_problems-on-car-and-walking-legs.md): the same traffic, seen as news on a car leg rather than as a reason to change means in a city.
- [TP-079_sitting-traffic-nothing-else.md](../../02_Analysis/01_Touchpoints/TP-079_sitting-traffic-nothing-else.md): the touchpoint of the commuter stuck in traffic.
- [GR-035_bfs-are_2023_mikrozensus-mobilitaet-verkehr-2021.md](../../01_Research/03_Desk_Research/Doc_Notes/Global_Reports/GR-035_bfs-are_2023_mikrozensus-mobilitaet-verkehr-2021.md): how often drivers are in a jam on the way to work.
- [AP-027_keyes_2018_changing-influences-commuting-mode.md](../../01_Research/03_Desk_Research/Doc_Notes/Academic_Papers/AP-027_keyes_2018_changing-influences-commuting-mode.md): urban congestion left out of its survey.

---
source: external
date: 2026-12-01 00:10
method: comparison
status: draft
grade: unknown
confidence: low
tags: [design, desk, output]
related: [Style.md]
---

# Header colours of official city mobility apps

A check of the header and brand colours of the main official mobility apps, set against the NYCTA colours of the comparison in [header-colours-today.png](header-colours-today.png) and [header-colours-trips.png](header-colours-trips.png), to choose the colour of the band and title sign (Marco, 2026-11-30: the black is too gloomy).

| City | Official app | Brand colour | In the app (App Store screenshots) | Closest NYCTA colour | Brand colour checked |
| --- | --- | --- | --- | --- | --- |
| London | TfL Go | Beck Blue `#0019A8`, also TfL's colour for "good service" and for interface elements; yellow `#FFE500` marks disruption | White header, blue accents; store frames in green, yellow, blue | PMS 300 blue | Yes: TfL digital colour standard |
| Paris | Bonjour RATP | Blue and pastel pink (redesign by Sid Lee, 2021) | White header, navy accents; store frames navy and pink | PMS 300 blue | Yes, colours described, no hex code |
| New York | MTA app | MTA blue `#0039A6` | White, map first, blue tab selected; store frames black with the route colours in bands | PMS 300 blue | No, from memory |
| Berlin | BVG Fahrinfo | Yellow ("good. And yellow", BVG); BVG admitted the old yellow had too little contrast | **Yellow header**, dark text | PMS 130 yellow | Yes |
| Netherlands | NS | Yellow `#FFC917` with dark blue `#003082` | **Yellow header**, blue buttons; a dark mode too | PMS 130 yellow, blue | No, from memory |
| Vienna | WienMobil | Wiener Linien red | White header, red accents; store frames with red labels | PMS 185 red | No, from memory |
| Switzerland | SBB Mobile | Red `#EB0000` | **Red header**, white text | PMS 185 red | No, from memory |
| Germany | DB Navigator | Red `#EC0016` | **Dark header and pages** (near-black), red accents | PMS Black | No, from memory |
| Milan | ATM | Red-orange | White header, red-orange accents; store frames dark navy | PMS 185 red / 165 orange | No, uncertain |

The "In the app" column is read by eye from three App Store screenshots per app, downloaded on 2026-12-01, and compared side by side with the prototype in `header-colours-competitors.html` (screenshots in `competitors/`, kept locally, not in Git). Brand colours marked "No" were not confirmed by the searches.

## What it shows

- **Most apps keep the header white** and put the brand colour in accents, buttons and the selected tab (TfL, RATP, MTA, WienMobil, ATM). Only three fill the header with colour: BVG and NS in yellow, SBB in red. DB is dark.
- **Blue** is the most common brand colour of an official transit app (London, Paris, New York), but none of them paints the header blue. In the prototype blue is also the colour of coach and bus legs, and TfL uses it for "good service".
- **Red and yellow** headers exist (SBB, BVG, NS), but in the prototype they mean cancelled and late: a header in them would compete with the states the app has to signal.
- **Dark** is not unique: DB Navigator is near-black, and the MTA's store images are black with the route colours, the closest of all to the NYCTA manual.
- Agent's suggestion, revised after the screenshots: the warm black (PMS Black `#2d2926`) keeps the NYCTA character and is in good company (DB, MTA); a white header with a black title sign would follow the majority. PMS 300 blue would be the only blue header among them. Marco decides.

## Sources

- [TfL, Digital colour standard](https://blog.tfl.gov.uk/2022/12/22/digital-colour-standard/)
- [TfL, Design language basics for displays](https://blog.tfl.gov.uk/2024/08/01/design-language-basics-for-displays)
- [Design Week, Paris's new travel app "Bonjour"](https://www.designweek.co.uk/issues/11-17-october-2021/paris-bonjour-app/)
- [BVG, New Fahrinfo app beta test](https://bvg.de/en/subscriptions-and-tickets/all-apps/fahrinfo-app/new-fahrinfo-app-beta-test)
- [BVG, Accessibility disclaimer of the Fahrinfo app](https://www.bvg.de/en/tickets-tariffs/all-apps/fahrinfo-app/accessibility-disclaimer0)
- [MTA, Apps](https://www.mta.info/apps)
- [WienMobil, App Store](https://apps.apple.com/at/app/wienmobil/id1107918142?l=en)
- [ATM Milano, App Store](https://apps.apple.com/it/app/atm-milano-official-app/id415637297)

## Connections

- [Style.md](../Style.md): the colour tokens of the band (`--colour-brand`) and the NYCTA route colours this check is compared with.

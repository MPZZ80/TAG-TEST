---
source: external
date: 2026-11-30 23:50
method: comparison
status: draft
grade: unknown
confidence: low
tags: [design, desk, output]
related: [Style.md]
---

# Header colours of official city mobility apps

A check of the header and brand colours of the main official mobility apps, set against the NYCTA colours of the comparison in [header-colours-today.png](header-colours-today.png) and [header-colours-trips.png](header-colours-trips.png), to choose the colour of the band and title sign (Marco, 2026-11-30: the black is too gloomy).

| City | Official app | Header / brand colour | Closest NYCTA colour | Checked |
| --- | --- | --- | --- | --- |
| London | TfL Go | Beck Blue `#0019A8`, also TfL's colour for "good service" and for interface elements; yellow `#FFE500` marks disruption | PMS 300 blue | Yes: TfL digital colour standard |
| Paris | Bonjour RATP | Blue and pastel pink (redesign by Sid Lee, 2021) | PMS 300 blue | Yes, colours described, no hex code |
| Berlin | BVG Fahrinfo | Yellow ("good. And yellow", BVG); BVG admitted the old yellow had too little contrast | PMS 130 yellow | Yes; not checked whether the redesigned app keeps it |
| New York | MTA app | MTA blue `#0039A6` | PMS 300 blue | No, from memory |
| Vienna | WienMobil | Wiener Linien red | PMS 185 red | No, from memory |
| Switzerland | SBB Mobile | Red `#EB0000` | PMS 185 red | No, from memory |
| Germany | DB Navigator | White header, red `#EC0016` accents | PMS 185 red | No, from memory |
| Netherlands | NS | Yellow `#FFC917` with dark blue `#003082` | PMS 130 yellow, blue | No, from memory |
| Milan | ATM | Red-orange | PMS 185 red / 165 orange | No, uncertain |

Values marked "No" were not confirmed by the searches; check them on the App Store screenshots before relying on them.

## What it shows

- **Blue** is the most common colour of an official transit app (London, Paris, New York). In the prototype it is also the colour of coach and bus legs, and TfL uses it for "good service".
- **Red and yellow** are frequent too (Vienna, Switzerland, DB, Berlin, Netherlands), but in the prototype they mean cancelled and late: a header in them would compete with the states the app has to signal.
- **Black** is not the header of any app checked: a warm black (PMS Black `#2d2926`) would set the product apart.
- Agent's suggestion: PMS 300 blue, best as the "blue band, black sign" variant so that the blue does not take the whole head; or the warm black. Marco decides.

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

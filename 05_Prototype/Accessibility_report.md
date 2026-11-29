---
source: Claude
date: 2026-11-29 23:43
method: review
status: draft
grade: n/a
confidence: n/a
tags: [development, internal, output]
related: [Prototype_Instructions.md, Style.md]
---

# Accessibility report

A WCAG 2.2 level AA pass on the prototype in `05_Prototype/`, run on 2026-11-29 after Marco said that in the mobile view the elements look too small for the size of the phone. Fixes were made in `css/style.css` only, through its tokens and shared rules. Where a fix would change the look of `06_Design/Style.md` beyond making things larger, it was left open and listed under "Doubts for Marco".

## Scope

- **Standard:** WCAG 2.2 level AA, with the targets of the accessibility agent (`.claude/agents/accessibility.md`): body text at least 17px, secondary text at least 14px, nothing below 12px, touch targets at least 44 × 44px for every primary control (24 × 24px is the AA floor), contrast 4.5:1 for text and 3:1 for large text and non-text, reflow at 320px, a visible focus ring.
- **Reference screen:** the mobile view (`?view=mobile`), a phone frame of 390 × 844 CSS px. Also checked at a 320px wide screen in the mobile and desktop views, and in the desktop view at 1280px.
- **Screens (all 15 in `data/screens.js`):** index, lockscreen, today, run, connection, ways, results, setup, way, tickets, claims, station, alternative, trips, alerts.
- **Scenarios:** `scenario=on_time`, `late`, `cancelled`, `none`; `day=off`; `signal=off`; `scenario=late&at=leg-2`. Every scenario at 390px; `on_time` and `late` at 320px and in the desktop view.
- **How it was measured:** headless Chrome through the DevTools protocol, with a script run inside each page that lists the computed font size and contrast of every visible text and the box of every link, button, field and summary; keyboard focus by pressing Tab through Today, Set-up, Ways and Run; text zoom at 200% on Today, Ways found, Set-up, Tickets and Run. Contrast uses the WCAG formula. The maps (SVG) and the configurator are left out of the automatic count and were checked by eye.

## Irregularities

Severity: **high** blocks or seriously hinders use; **medium** fails AA; **low** fails only the project target, or passes AA by an exception.

| ID | Screen / component | Element | Criterion | Measured | Required | Severity | Action | State |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A11Y-01 | Every screen | Body text (`--size-text`) | 1.4.4, project target | 16px | 17px | low | `--size-text` 1rem → 1.0625rem | fixed |
| A11Y-02 | Every screen | Meta, subtitles (`--size-small`) | 1.4.4, project target | 14px | 14px minimum, larger to keep the step from body | low | `--size-small` 0.875rem → 0.9375rem (15px) | fixed |
| A11Y-03 | Index, Today, Run, Results, Tickets, Ways | Section labels (`h2`), badges, table heads, segment labels of a way (`.key` in a row), chip notes (`--size-caption`) | Project target | 13px | 14px | medium | `--size-caption` 0.8125rem → 0.875rem | fixed |
| A11Y-04 | Every screen | Page title, card title, display | 1.3.1, project target | 22px, 20px, 28px | title ≥ 22px and clearly above the 17px body | low | `--size-title` 1.375rem → 1.5rem; card titles from a new token `--size-card-title` 1.3125rem (was 1.25rem written in the rule); `--size-display` 1.75rem → 1.875rem | fixed |
| A11Y-05 | Every screen, `<app-bar>` | Navigation pills | 2.5.8, project target | 38px high | 44px | low | `display: inline-flex; min-height: var(--target)` | fixed |
| A11Y-06 | Today, Ways, Set-up, Tickets | Text, date and time fields, selects | 2.5.8, project target | 37–40px high | 44px | low | `min-height: var(--target)` on `select` and `input` | fixed |
| A11Y-07 | Today, Ways | Chips of the means of transport and weekdays | 2.5.8, project target | 28px high | 44px | medium | `.chip`: `min-height: var(--target); justify-content: center` | fixed |
| A11Y-08 | Set-up | Step buttons (`.steps button`) | 2.5.8, project target | 36px high | 44px | low | `min-height` 2.25rem → `var(--target)` | fixed |
| A11Y-09 | Alerts, Trips | Rows with a checkbox or radio | 2.5.8 | 22–24px high | 44px | medium | `label:has(> input[type=checkbox], > input[type=radio])` gets `min-height: var(--target)`; boxes 1.1rem → 1.25rem | fixed |
| A11Y-10 | Today, Ways, Run | "Details" disclosures (`summary`) | 2.5.8 | 20–22px high | 44px | medium | `summary`: `min-height: var(--target); padding: 0.625rem 0` | fixed |
| A11Y-11 | Run, Connection, Results, Way, Claims, Station | "← Back" links (`.back`) | 2.5.8, project target | 22px high | 44px | medium | `.back`: `display: inline-flex; min-height: var(--target)` | fixed |
| A11Y-12 | Run | Round "i" button (`.info`) | 2.5.8, project target | 28 × 28px | 44 × 44px | low | The circle stays 28px; an invisible `::after` makes the touch area 44px | fixed |
| A11Y-13 | Lock screen | "Open the app" | 2.5.8 | 95 × 19px | 44px | medium | `.phone-open a`: `inline-flex; min-height: var(--target)` | fixed |
| A11Y-14 | Today (a leg done) | Text of a completed leg (`.leg-done`, opacity 0.55) | 1.4.3 | 3.8:1 text, 2.2:1 meta and badge | 4.5:1 | medium | The leg is greyed by its text colour (`--colour-muted`) and by fading only its line and ring; no opacity on the text | fixed (see Doubt 5) |
| A11Y-15 | Ways | Note under a chip turned on (`.chip-note`, opacity 0.8, white on green) | 1.4.3 | 3.85:1 | 4.5:1 | medium | Opacity removed: 5.1:1 | fixed (see Doubt 6) |
| A11Y-16 | Tickets, every screen in the mobile view at 320px | Page wider than the screen: the phone frame (414px) and a select with long options | 1.4.10 | 13–24px of horizontal scroll | none | high | Under 440px the frame goes and the page takes the screen; `select`, `input` and `label` get `max-width: 100%` | fixed |
| A11Y-17 | Every screen | Focus ring | 2.4.7, 1.4.11 | The browser default only; none on the time field | Visible, 3:1 | medium | One ring for every control: `outline: 3px solid var(--colour-text); outline-offset: 2px`, white on the band and on the lock screen. The time field is not verifiable in headless Chrome, which does not give the page focus | fixed (see Doubt 7) |
| A11Y-18 | Every screen except Today, `<app-bar>` | White text on the green band (product, date) and on its pills | 1.4.3 | 2.4:1 band, 2.9:1 pills | 4.5:1 | high | Dark text on the band: `--colour-brand-text` `#ffffff` → `#1c1c1e` (7.2:1 band, 5.8:1 pills); focus ring on the band follows it, the lock screen keeps a white ring | fixed (Marco chose 1b) |
| A11Y-19 | Ways found (Results), Way strip | White text on the tram and scooter segments (`.key-tram`, `.key-scooter`) | 1.4.3 | 3.3:1 | 4.5:1 | medium | Darkened: `--colour-tram` `#d9730d` → `#b35f0b`, `--colour-scooter` `#2a9d8f` → `#238277` (4.6:1) | fixed (Marco chose 2a) |
| A11Y-20 | Run, Station, Way detail, Alternative (maps) | Station and town labels in the SVG maps (`.stop-label` 9, `.bm-label` 9, `.you-label` 8, `.bm-street-label` 7 user units) | Project target (nothing below 12px) | about 10–11px on screen at 390px, less at 320px | 12px | medium | `.stop-label` 9 → 13 units (≈ 13–16px on screen at 390px) with a white halo; `<leg-map>` and `<route-map>` estimate the label width for the new size, keep every label inside the map, keep the stops, events, vehicle and commuter free of labels, and try above, below, then beside each point. `.bm-label`, `.you-label` and `.bm-street-label` unchanged (background names and the one-letter marker) | fixed for station labels (Marco, 2026-11-29); background labels open |
| A11Y-21 | Today, Tickets, Trips, Connection | Text links on a line of their own ("How long each leg really takes", "Add a trip", "Compensation for late trips", trip names) | 2.5.8 | about 20px high | 24px, or spacing | low | Pass AA by the spacing exception (nothing else within 24px); below the 44px project target | left as they are (Marco, 2026-11-29) |
| A11Y-22 | Run, at 200% text zoom | Table of the stops (`.stops`) | 1.4.4, 1.4.10 | 109px wider than the frame | no loss of content | low | A data table may scroll sideways (1.4.10 exception); nothing is cut. No change | open |
| A11Y-23 | Tickets | "Move" button while unavailable | 1.4.3 | 3.3:1 | exempt | — | A disabled control is exempt from 1.4.3. No change | — |

Passed without changes: line height of body text 1.4 (1.4.12); state colours always carry a word (1.4.1); `width=device-width, initial-scale=1` on every page, zoom never blocked (1.3.4); muted, accent, warn, bad and line colours on white and on the field colour (4.6–17:1); white on train, coach, underground and car segments (5.1–11.3:1); the hidden gear of the desktop view appears on focus (2.4.11); the other screens at 200% text zoom.

## Changes made

All in `05_Prototype/css/style.css`.

| Token or rule | Old | New |
| --- | --- | --- |
| `--size-display` | 1.75rem | 1.875rem |
| `--size-title` | 1.375rem | 1.5rem |
| `--size-card-title` (new) | 1.25rem, written in the `.card h2` rule | 1.3125rem |
| `--size-text` | 1rem | 1.0625rem |
| `--size-small` | 0.875rem | 0.9375rem |
| `--size-caption` | 0.8125rem | 0.875rem |
| `--target` (new) | — | 2.75rem, used by every `min-height` below |
| `.app-bar nav a, .app-bar .not-built` | `inline-block` | `inline-flex; align-items: center; min-height: var(--target)` |
| `button`, `.button` | `min-height: 2.75rem` | `min-height: var(--target)` |
| `select, input` (not checkbox or radio) | no min-height | `min-height: var(--target); max-width: 100%` |
| `label` | — | `max-width: 100%` |
| `label:has(> checkbox or radio)` (new) | — | `min-height: var(--target)` |
| checkbox, radio | 1.1rem | 1.25rem |
| `:focus-visible`, `input[type=time]:focus` (new) | browser default | `outline: 3px solid var(--colour-text); outline-offset: 2px`; `app-bar` and `.phone`: white |
| `summary` | no size | `min-height: var(--target); padding: 0.625rem 0` |
| `.info` | 1.75rem circle | the same circle, `position: relative`, with an `::after` touch area of `var(--target)` |
| `.back` | `inline-block` | `inline-flex; align-items: center; min-height: var(--target)` |
| `.leg-done` | `opacity: 0.55` | text in `--colour-muted`; `opacity: 0.55` on its `::before` and `::after` only |
| `.chip` | no min-height | `justify-content: center; min-height: var(--target)` |
| `.chip-note` | `opacity: 0.8` | no opacity |
| `.steps button` | `min-height: 2.25rem` | `min-height: var(--target)` |
| `@media (max-width: 440px) .device` (new) | — | no frame: `width: auto; height: auto; margin: 0; border: 0; border-radius: 0; overflow: visible` |
| `.phone-open a` | inline | `inline-flex; align-items: center; min-height: var(--target)` |

The tokens of `06_Design/Style.md` ("Typography" table, "Tokens for the prototype") still show the old sizes and need the same update when Marco accepts them.

## Doubts for Marco

1. **White on the green band (A11Y-18), closed.** White text on `--colour-brand` `#84b817` is 2.4:1 and on `--colour-brand-field` `#77a514` 2.9:1, below 4.5:1, on every screen but Today. Options: (a) darken the band to `#5c8010` and its pills to `#4f6e0d` (white 4.6:1 and 5.9:1; an olive green instead of the lime of Transit); (b) keep the green and make the text on the band dark, `--colour-brand-text` `#ffffff` → `#1c1c1e` (7.2:1 on the band, 5.8:1 on the pills); (c) keep it as it is and accept the failure. Recommendation: (b), one token, and the lime green of the reference stays. **Decided: (b), applied (Marco, 2026-11-29).**
2. **Tram and scooter segments (A11Y-19), closed.** White on `--colour-tram` `#d9730d` and `--colour-scooter` `#2a9d8f` is 3.3:1. Options: (a) darken them the least needed, to `#b35f0b` and `#238277` (4.6:1); (b) dark text on them (5.2:1 and 5.1:1). Both colours are already proposals in Style.md. Recommendation: (a), since every other ride segment has white text. **Decided: (a), applied (Marco, 2026-11-29).**
3. **Larger type, applied.** Body 16 → 17px, meta 14 → 15px, labels and badges 13 → 14px, page title 22 → 24px, card title 20 → 21px, display 28 → 30px. It is the same style, larger; Style.md's typography table needs the new values if you accept them. Option: keep `--size-small` at 14px if the meta looks too close to the body.
4. **Taller controls, applied.** Navigation pills, fields, selects, chips, set-up steps, back links, disclosures and checkbox rows are now at least 44px high; the band is a little taller and the chips rounder. The configurator's selects (a testing tool, outside the product) grew too. Options: keep; or exempt the configurator. Recommendation: keep.
5. **A completed leg, applied.** It was faded with opacity 0.55, which made its text fail contrast. Now its text is grey (`--colour-muted`) and only its line and ring are faded; it looks close to before, but the title is grey, not faded black. Option: revert and accept the failure.
6. **The note under a chip that is on, applied.** Its 0.8 opacity is removed: it is now as white as the chip's name, set apart only by its smaller size. Option: revert and accept 3.85:1.
7. **The focus ring, applied.** A new visible element: a 3px dark ring 2px outside every control reached by keyboard, white on the band and on the lock screen. Options: keep; or a green ring in `--colour-accent` (5.1:1 on white, but too weak on the green band). Recommendation: keep.
8. **The phone frame on a narrow screen, applied.** Below 440px wide the frame is dropped and the page fills the screen, since a phone already is the frame. Option: keep the frame and scale it down. Recommendation: keep as done.
9. **Map labels (A11Y-20), closed.** The labels in the map drawings render at about 10–11px. Enlarging them in the stylesheet clips "Verona Porta Nuova" at the right edge of the map, so the fix belongs to the map components (room or placement of the labels), which this pass did not touch. Recommendation: move or shorten the labels in the map drawing, then raise `.stop-label` to 11 units. **Decided: fix the labels (Marco, 2026-11-29); applied at 13 units with placement in the components, see A11Y-20.**
10. **Text links on a line of their own (A11Y-21), closed.** They are about 20px high: they pass AA by spacing, not the 44px target of the project. Making them 44px rows would spread the cards and lists out. Recommendation: leave them, as links in text. **Decided: left (Marco, 2026-11-29).**

## Connections

- [Prototype_Instructions.md](instructions/Prototype_Instructions.md): sections 3 and 4, the rules this pass follows: every page made of web components, every colour, font, size and spacing a custom property in `:root` of `style.css`, changes made to values and shared rules, not markup.
- [Style.md](../06_Design/Style.md): the look kept by this pass; its "Typography" table and "Tokens for the prototype" carry the sizes enlarged here, and its contrast figures and open question 1 (white on the green band) are the same issue as A11Y-18.

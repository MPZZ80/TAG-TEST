---
source: Claude
date: 2026-11-30 23:09
method: review
status: draft
grade: n/a
confidence: n/a
tags: [development, internal, output]
related: [Prototype_Instructions.md, Style.md]
---

# Accessibility report

A WCAG 2.2 level AA pass on the prototype in `05_Prototype/`, run on 2026-11-29 after Marco said that in the mobile view the elements look too small for the size of the phone. Fixes were made in `css/style.css` only, through its tokens and shared rules. Where a fix would change the look of `06_Design/Style.md` beyond making things larger, it was left open and listed under "Doubts for Marco".

A second pass ran on 2026-11-30 on what was added or changed after the first (commits `72f58eb` to `8437281`) and on the pages named for it: Set-up, Ways found, Ways, Claims (with its modal), Tickets (fare advice), Trips (follow, rename, delete), Today (the stops of the leg in progress) and Way detail (way facts, way actions, tolls). Its findings are A11Y-24 to A11Y-35. This time a few components were changed as well as the stylesheet, where their own markup caused the problem (names of controls, dialogs, focus).

A third pass ran on 2026-11-30 evening on the new chain of legs (`<way-chain>`: means icons, operator marks from `data/operators.js`, line badges in the line's colour, minutes as `<sub>`), the restyled rows of `<way-results>` (Ways found, and the set-up trip step with radios), `<way-summary>` on Way detail and the CSS block "The ways found, one row each". Pages: `results.html` (`scenario=on_time`, `none`, `when=arrive_by&time=08:30`), `setup.html?step=trip` (`scenario=none`, `on_time`), `way.html?way=W1`, `W5`, `W6`, at 390px and 320px, at 320px with 200% text, and in the desktop view at 1280px. Its findings are A11Y-36 to A11Y-38. It was rerun the same evening on the long time axis that Marco asked for (`.way-axis`, a focusable region that scrolls sideways at 0.3125rem a minute, every row's `.way-lane` scrolled with it, the notes in `.way-note`): `results.html` (`scenario=on_time`, `when=arrive_by&time=08:30`) and `setup.html?step=trip` (`scenario=none`, which shows no ways before the search, and `scenario=on_time`), at 390px, 320px, 320px with 200% text and 1280px, with keyboard checks: Tab order, arrow keys on the axis, the focus ring. Finding A11Y-39.

A fourth pass ran on 2026-11-30 on what was added after it (commits `159cdd9` to `8ba1ce9`): the place field with its suggestions (`<place-field>`) on `ways.html` and `setup.html?step=doors` and `step=trip`; the drawn phone keyboard (`<phone-keyboard>`); the band with the logo placeholder, the name, the day and the profile icon (`<app-bar>`) on every page; `profile.html` (`<profile-summary>`, `scenario=on_time` and `none`); the tabs of `<way-results>` on `results.html` and in the set-up trip step after "Find the ways". Each page at 390px, 320px, 320px with 200% text and 1280px, with `today.html` and `ways.html` checked for the band. Keyboard: Tab order, the arrow keys, Enter and Escape in the place field, and the arrow keys on the tabs. Findings A11Y-40 to A11Y-46.

A fifth pass ran on 2026-11-30 on the NYCTA restyle (commit `256083d`): the Schibsted Grotesk typeface, the NYCTA route colours with their `--colour-on-<means>` text colours, the line badges as discs, and the two looks layered on `style.css` (`?theme=accents`, `css/nycta-accents.css`, the default; `?theme=nycta`, `css/nycta.css`), compared with `?theme=transit`. Pages: `today.html`, `results.html`, `way.html?way=W1`, `profile.html`, `setup.html?step=trip` (after "Find the ways") and `trips.html`, all with `scenario=on_time`, in the three looks, at 390px, 320px, 320px with 200% text and 1280px. Focus checked by pressing Tab on Today, Trips and Profile in each look. Finding A11Y-47.

A sixth pass ran on 2026-11-30 on the icons only (commit `262cae6`): every icon now a filled Pictogrammers Material Design Icon drawn by `Proto.icon(name)` in `js/common.js`, in `<app-bar>` (status bar, profile), `<tab-bar>`, `<way-chain>`, `<way-strip>` (the wait clock), `<share-updates>`, `<mode-picker>` (the filter button) and the back arrow of `<page-head>` (a CSS mask). Checked: non-text contrast of each icon on what is behind it, the size of the control around it, `aria-hidden` on the icon, the accessible name of icon-only controls, focus. Pages: `today.html` (`scenario=on_time`, `late`), `run.html`, `results.html`, `ways.html`, `way.html`, `profile.html` at 390px; `run.html` and `ways.html` also at 320px and in the desktop view at 1280px. Finding A11Y-48.

## Scope

- **Standard:** WCAG 2.2 level AA, with the targets of the accessibility agent (`.claude/agents/accessibility.md`): body text at least 17px, secondary text at least 14px, nothing below 12px, touch targets at least 44 × 44px for every primary control (24 × 24px is the AA floor), contrast 4.5:1 for text and 3:1 for large text and non-text, reflow at 320px, a visible focus ring.
- **Reference screen:** the mobile view (`?view=mobile`), a phone frame of 390 × 844 CSS px. Also checked at a 320px wide screen in the mobile and desktop views, and in the desktop view at 1280px.
- **Screens (all 15 in `data/screens.js`):** index, lockscreen, today, run, connection, ways, results, setup, way, tickets, claims, station, alternative, trips, alerts.
- **Scenarios:** `scenario=on_time`, `late`, `cancelled`, `none`; `day=off`; `signal=off`; `scenario=late&at=leg-2`. Every scenario at 390px; `on_time` and `late` at 320px and in the desktop view.
- **Second pass (2026-11-30):** `setup.html` (steps doors, trip, repeat, rules, done), `results.html` (also `when=arrive_by`), `ways.html`, `claims.html`, `tickets.html`, `trips.html` (also `scenario=none`), `today.html?scenario=late&at=leg-2` and `on_time&at=leg-2`, `way.html?way=W6` and `W5`, at 390px and 320px, in the desktop view at 1280px, and at 200% text; the other screens and scenarios rerun at 390px and 320px for regressions (none found). The means picker (`<mode-picker>`) was being redesigned by Marco during this pass and is left out: it needs its own check after the redesign. `station.html` is no longer built (SPEC-13 paused).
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
| A11Y-24 | Set-up, trip step (`<way-results choose>`) | Compact rows with a radio | 1.4.10 | 11px of horizontal scroll at 390px, 81px at 320px (the grid column grew to the width of the strip) | none | high | `label.way-row`: `grid-template-columns: auto 1fr` → `auto minmax(0, 1fr)` | fixed |
| A11Y-25 | Way detail (`<way-actions>`) | "Save to your trips", a link beside the "Take it today" button | 2.5.8, project target | 129 × 24px | 44px | low | New shared rule `.actions > a { display: inline-flex; align-items: center; min-height: var(--target); }` | fixed |
| A11Y-26 | Ways (`<way-search>`) | Time field next to "Leave after / Arrive by" | 4.1.2 | no accessible name (the label around both names only the select) | a name | medium | `aria-label` "Time" (the existing text `ways.time`) on the time field | fixed |
| A11Y-27 | Set-up (`<setup-flow>`) | Next, Back, Skip and the step buttons | 2.4.3 | focus lost to the page after each press (the buttons are drawn again) | focus kept in place | medium | The heading of the new step gets `tabindex=-1` and the focus after a press | fixed |
| A11Y-28 | Trips (`<trip-list>`) | "Delete", then "Yes" | 2.4.3 | focus lost to the page (the card and its button are removed) | focus kept in place | medium | The message (`role=status`) gets `tabindex=-1` and the focus after a delete | fixed |
| A11Y-29 | Trips (`<trip-list>`) | "Follow today" radios, "Rename", "Delete" | 2.4.6, 1.3.1 | the same name on every card | tells which trip | low | Each control is described by its trip's title (`aria-describedby`) | fixed |
| A11Y-30 | Claims (`<claim-conditions>`), Trips and Way detail (`<confirm-choice>`), Run (`<sources-dialog>`), Tickets (`<ticket-show>`) | Modal dialogs | 4.1.2 | no accessible name | the title of the dialog | low | `aria-label` set to the dialog's own title. Escape and the first focus are the browser's (`showModal`), checked. The share sheet of `<share-updates>` has no title and stays without a name | fixed; share sheet open |
| A11Y-31 | Tickets (`<fare-advice>`) | The count of days between − and + | 4.1.3 | not announced after a press (only the saving is) | announced | low | `aria-live="polite"` on the count. The buttons are 58 × 44px, named "One day less" and "One day more" | fixed |
| A11Y-32 | Today (`<stop-track>`) at 200% text | "· in 34 mins" after the time of a stop | 1.4.4, 1.4.10 | 14px of horizontal scroll | none | medium | `.stop-time { white-space: nowrap }` → `.stop-time > :not(.stop-countdown) { white-space: nowrap }`: each time stays whole, the countdown wraps | fixed |
| A11Y-33 | Chips (weekdays and others) | Focus ring | 2.4.7 | 2px, the rest of the page 3px | one ring | low | `.chip:has(input:focus-visible)` outline 2px → 3px | fixed |
| A11Y-34 | Today (`<stop-track>`) | The cursor that moves along the stops, and the countdowns | 2.2.2 (level A) | starts on its own and moves for more than 5 seconds (one simulated minute every 0.6 s); with reduced motion it still jumps 5 minutes every 2 s, without the slide | a way to pause, or exempt as real-time information | medium | With reduced motion asked, the cursor and the countdowns stay still at the hour of the scenario (`stop-track.js`) | fixed, Marco's choice (b), 2026-11-30 |
| A11Y-35 | Ways found, Set-up trip step | Names in the segments of a compact row ("high-speed 970…", "…scooter 3") | 1.4.10 | cut at 320px, a little at 390px | the content still available | low | None: the full legs are in the row's name for screen readers and on Way detail | accepted, Marco's choice (a), 2026-11-30; icons or short names when icons for the means exist |
| A11Y-36 | Ways found, Set-up trip step (`<way-results>`) | The rows at 200% text: the left column of time and price (4.75rem) leaves the chain and the axis no room | 1.4.4, 1.4.10 | 84px of horizontal scroll on Ways found, 164px on the set-up trip step, at 320px | none | medium | `way-results { container-type: inline-size }` and `@container (max-width: 15rem)`: time and price go on one line above the rest, the axis starts at the left. In rem, so at 100% text no width from 320px is affected (checked: 390px and 320px unchanged) | fixed |
| A11Y-37 | Ways found, Set-up trip step (`<way-results>`) | The row's name (`aria-label` on the link, on the radio) replaces its content | 1.3.1, 4.1.2 | "Best for you", "Arrives after …", "Sold out", the operators and lines of the chain, the road and tolls, "Searched in …" not read | the same information as on screen | medium | The column of the row (`.way-main`) gets an id and the link or radio `aria-describedby` to it: read after the name. The time strip stays hidden | fixed |
| A11Y-38 | `<way-chain>` | The minutes of a leg with no line ("15" by the car, "5" by the walk) | 1.3.1 | shown with no unit; the car's minutes are not in the chain's name ("Car 6 km") | understandable | low | None: the name says the leg, and the length is in the row's name and on Way detail. See Doubt 13 | needs Marco's decision |
| A11Y-39 | Ways found, Set-up trip step (`<way-results>`) | The strip of each row (`.way-lane`), a sideways scroller inside `aria-hidden` | 2.4.3, 4.1.2 | Chrome makes every scroller a tab stop: 7 extra tab stops with no name and nothing to read, one per row | none | medium | `lane.tabIndex = -1` in `way-results.js`: the strips leave the tab order and still scroll by touch, and with the axis | fixed |
| A11Y-40 | Ways, Set-up (`<place-field>` with `<phone-keyboard>`), mobile view | The focused place field | 2.4.11 | brought to the top with `scrollIntoView` so that the keys do not cover the suggestions, and so hidden entirely under the sticky band (field 40–84px, band 40–143px at 390px; 0–44px under 0–56px at 320px) | not hidden | high | `.place-input { scroll-margin-top: 7rem }`: the field now stops under the band (152–196px at 390px, 112–156px at 320px), and the suggestions stay above the keys | fixed |
| A11Y-41 | `<place-field>` | Enter on a suggestion | 2.4.3 | the field is blurred, so the focus falls to the page | the focus stays in place | medium | `pick(i, key)`: chosen with Enter, the field keeps the focus and only the drawn keyboard goes down; chosen with a tap, unchanged (the field lets go) | fixed |
| A11Y-42 | `<place-field>` | The suggestion reached with the arrow keys (`aria-activedescendant`) | 2.4.7, 1.4.11 | marked only by `--colour-field` `#f4f4f6` on white, 1.1:1 | a visible indicator, 3:1 | medium | `.place-option[aria-selected="true"]` gets the focus ring of the page inside it (3px `--colour-text`, offset −3px); hover keeps the grey | fixed |
| A11Y-43 | Every page (`<app-bar>`), Ways found (tabs), Profile | The band, the three tabs and the profile cards at 320px with 200% text | 1.4.4, 1.4.10 | band 110px wider than the screen, the profile icon squeezed to 24 × 88px and pushed off it; the tabs 76px wider; on Profile the "Change" links and the e-mail address 145px wider | none | medium | `.app-bar` `flex-wrap: wrap`, `.app-profile` `flex: none` (stays 44px, then 88px at 200%); `.way-tabs` `flex-wrap: wrap`; `.profile-head` `flex-wrap: wrap`; `.profile-card` `overflow-wrap: anywhere`. At 100% text nothing changes at 390px or 320px | fixed |
| A11Y-44 | Profile (`<app-bar>`) | The profile icon on its own page: the mark of the current page (`outline: 2px`) also overrode the focus ring | 2.4.7 | focusing it changed nothing | a visible change on focus | medium | `.app-profile:focus-visible { outline: 3px solid var(--colour-brand-text); outline-offset: 5px }` after the mark of the current page | fixed (see Doubt 18) |
| A11Y-45 | Every page (`<app-bar>`) | The text "Logo" of the logo placeholder (`.app-logo`, 0.5625rem) | Project target (nothing below 12px) | 9px, opacity 0.8 | 12px, or exempt as a logotype | low | None: a placeholder for the logo, named by `role=img` and `aria-label`; a logotype is exempt from contrast. See Doubt 17 | needs Marco's decision |
| A11Y-46 | Every page (`<app-bar>`), at 320px with 200% text | The sticky band | 2.4.11, 1.4.10 | 230px high on a 700px screen: a third of the screen always covered while scrolling; the place field (scroll margin 224px) stops 6px under it | the content not obscured | low | None yet. See Doubt 19 | needs Marco's decision |
| A11Y-47 | Today (a leg's title), every page (`<tab-bar>`), Set-up trip step (`<way-chain>`), in all three looks | Long words at 320px with 200% text, wider in Schibsted Grotesk than in the rounded face before | 1.4.4, 1.4.10 | the page 18–23px wider on Today ("Underground" in "Leg 3 of 4 · transfer · Underground"), 3px on every page from the tab bar ("Tickets", "Alerts"), 3px on the set-up trip step (a leg "italo AV" of the chain) | none | medium | `main, .tab-bar { overflow-wrap: break-word }`, `.tab-bar li { min-width: 0 }` and `.chain-leg { flex-wrap: wrap }`: a word longer than its line breaks, and the line badge goes under the operator's mark. Nothing changes at 100% text | fixed |
| A11Y-48 | Run, Today (`<share-updates>`) | The share icon in the "Share updates" button | Style.md (icons at text size), 1.4.10 | the SVG had no size rule after the change and grew to 51 × 51px, the button 171 × 71px | an icon at text size, about 20px | low | `.share svg { flex: none; width: 1.25rem; height: 1.25rem; fill: currentColor }`: now 20 × 20px, the button 191 × 44px, the icon in the text colour 17:1 | fixed |

Passed without changes: line height of body text 1.4 (1.4.12); state colours always carry a word (1.4.1); `width=device-width, initial-scale=1` on every page, zoom never blocked (1.3.4); muted, accent, warn, bad and line colours on white and on the field colour (4.6–17:1); white on train, coach, underground and car segments (5.1–11.3:1); the hidden gear of the desktop view appears on focus (2.4.11); the other screens at 200% text zoom.

Passed in the second pass without changes: the delay on a stop's name in red, `--colour-bad` on white 4.8:1, and always as text ("+18 min"); the muted countdowns 5.2:1; the later time in `--colour-warn` 5.4:1; chips on (white on green) 5.1:1, off 15.5:1; badges 4.6–5.1:1; the dots of the stops on the line of the leg (train red on white 7.1:1); the chevron summary of the stops 44px high, the cursor hidden from screen readers; the radios of the compact rows named "Choose: <way>", sold-out ways disabled; the steps of the set-up mark the current one with `aria-current="step"`; status messages with `role=status` on Trips, Way detail, Tickets and the set-up trip step; transitions off under `prefers-reduced-motion`; "File claim" still does nothing, as Marco asked.

Passed in the third pass without changes: white on the line badges 4.6–8.1:1 (`#c8102e` 5.9, `#1a6e3a` 6.3, `#9b1b30` 8.1, `#1a7f3c` 5.1, `#295f84` 6.9, `#b35f0b` 4.6); the means icons in `--colour-text` 17:1; the "›" between legs in `--colour-muted` 5.2:1; the operator marks are logotypes (exempt from 1.4.3); badges 15px, marks and minutes 14px, nothing below 14px; the rows are 187–254px high links or labels, the whole row is the target; focus ring on the row link and on the radio; `<way-chain>` `role=img` with the legs and operators as its name; the handle of `<way-summary>` 44px high with `aria-expanded`; no horizontal scroll at 390px, 320px or 1280px. The stops table of Way detail scrolls at 200% text (A11Y-22, unchanged).

Passed in the rerun on the long axis: the axis is one tab stop, named "Time axis: scroll sideways …" (`role=region`), with the 3px focus ring visible; the arrow keys scroll it about 20px a press, and every strip follows; the ticks in `--colour-muted` 5.2:1, 14px; the road and "Searched in" notes are still read after the row's name; the page does not scroll sideways at 390px, 320px, 320px with 200% text or 1280px. Only the axis and the strips scroll sideways, which is allowed for two-dimensional content (1.4.10). End and Home do not move the axis (Chrome uses them for vertical scrolling), so it is arrow keys only.

Passed in the fourth pass without changes: the place field is a `combobox` with `aria-expanded`, `aria-controls` and `aria-activedescendant`; ArrowDown opens it and moves through the suggestions, ArrowUp back, Escape closes the list; the options are 44px high or more; the source line of OpenStreetMap 14px, muted 5.2:1. The drawn keyboard is `aria-hidden` and made of plain spans: nothing in it takes the focus, so it traps nothing; the computer's keyboard keeps working, and the keys stay under the suggestions at 390px (keys from 636px, list to 509px). At 320px the last 16px of the list can go under the keys; the list scrolls, which is allowed (only partly covered). The band: the profile icon is 44 × 44px with the name "Profile" and `aria-current=page` on its page, the day 15px 7.2:1 on the green; Profile: each "Change" link 59 × 44px, named "Change: <section>" (the visible word first, 2.5.3); the tabs: `role=tablist`, `tab`, `tabpanel` with `aria-controls` and `aria-labelledby`, one tab stop (roving `tabindex`), the left and right arrows move and select, round at the ends, Tab goes on to the axis; each tab 75px high, 93px wide at 320px, unselected text `--colour-muted` 5.2:1, selected `--colour-accent` 5.1:1 with a 3px line under it. The link of a leg on Today scrolls 7px at 200% text: it is outside this pass (A11Y-21).

Passed in the fifth pass without changes, in all three looks: no text below 14px except the logo placeholder (A11Y-45); no text contrast failure (the audit's 1:1 on the back arrow is its transparent "←", left for reading without CSS: the arrow itself is a mask in `--colour-text`, 19 × 19px, 17:1 on white, and the link is named "← Change the search"); Schibsted Grotesk has an x-height of 0.527 em, against 0.513 for the system face and 0.523 for Helvetica, so the same sizes read at least as large; the discs 32 × 32px, 14px, white on the line colours of the data 4.6–8.1:1 (not interactive, so no target size applies; the row around them is the target); the route colours of the manual on segments with their `--colour-on-` text 4.9–14.4:1, as the tokens state; in the NYCTA look, white on the black band and on the station-sign title 21:1, the profile icon's focus ring white 3px, 5px out over the black band, the black buttons with the dark ring 2px outside them over white, the links black and underlined in `main` (1.4.1); in the default look the back link is in the text colour with no underline, a link on a line of its own with its arrow, not a link inside text, so 1.4.1 does not apply. The stops table of Way detail still scrolls at 200% text (A11Y-22).


Passed in the sixth pass without changes: every icon of `Proto.icon` carries `aria-hidden="true"` and `focusable="false"`, and the back arrow's span is `aria-hidden`; the icon-only controls have a name: the profile link "Profile" (`aria-label`), each filter button "Choose the means of <group>" (`aria-label` and `title`); the tab-bar links and the share button are named by their visible text; `<way-chain>` is `role=img` with the legs as its name, so its hidden means icons lose nothing. Contrast: the status-bar icons white on black 21:1 (decorative, not controls); the profile icon `--colour-text` on its white disc 17:1, the disc white on the black band 21:1; tab icons `--colour-muted` 5.2:1 and the open section black 21:1, told apart also by the label's weight and `aria-current`; means icons and filter icons 17:1 on white; the wait clock 13.1:1 on `--colour-wait`; the back arrow 17:1. Targets: profile 44 × 44px, filter buttons 44 × 44px, tab links 98 × 56px (160 × 56px on desktop), back links 44px high, share button 44px high, at 390px, 320px and 1280px. Focus: the shared 3px ring on the filter, share and back controls, the white ring 5px out on the profile icon over the black band (A11Y-44), unchanged by the new icons.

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

Second pass (2026-11-30):

| File | Rule or markup | Old | New |
| --- | --- | --- | --- |
| `css/style.css` | `label.way-row` | `grid-template-columns: auto 1fr` | `auto minmax(0, 1fr)` |
| `css/style.css` | `.actions > a` (new) | — | `display: inline-flex; align-items: center; min-height: var(--target)` |
| `css/style.css` | `.chip:has(input:focus-visible)` | `outline: 2px` | `outline: 3px` |
| `css/style.css` | `.stop-time` | `white-space: nowrap` on the whole | `nowrap` on each time, not on the countdown |
| `components/way-search.js` | time field | no name | `aria-label` from `ways.time` |
| `components/setup-flow.js` | `go()` | — | the step heading takes the focus after a press |
| `components/trip-list.js` | controls of a card, message | — | `aria-describedby` to the trip title; the message takes the focus after a delete |
| `components/confirm-choice.js`, `claim-conditions.js`, `sources-dialog.js`, `ticket-show.js` | `<dialog>` | no name | `aria-label` from the dialog's title |
| `components/fare-advice.js` | count of days | — | `aria-live="polite"` |

Third pass (2026-11-30):

| File | Rule or markup | Old | New |
| --- | --- | --- | --- |
| `css/style.css` | `way-results` | — | `container-type: inline-size` |
| `css/style.css` | `@container (max-width: 15rem)` (new), after `way-results[choose] .way-axis` | — | one column: `.way-time` in a row, `.way-fare` no top margin, `.way-axis` no left margin; with a radio, the radio spans two rows |
| `components/way-results.js` | `.way-main` of each row | — | `id` `way-row-<id>` or `way-choose-<id>`; `aria-describedby` on the link or the radio |
| `components/way-results.js` | `.way-lane` of each row | a tab stop (Chrome) | `tabIndex = -1` |

Fourth pass (2026-11-30):

| File | Rule or markup | Old | New |
| --- | --- | --- | --- |
| `css/style.css` | `.place-input` | — | `scroll-margin-top: 7rem` |
| `css/style.css` | `.place-option[aria-selected="true"]` (new rule) | grey background only | plus `outline: 3px solid var(--colour-text); outline-offset: -3px` |
| `css/style.css` | `.app-bar` | no wrap | `flex-wrap: wrap` |
| `css/style.css` | `.app-profile` | shrinks | `flex: none` |
| `css/style.css` | `.app-profile:focus-visible` (new) | — | `outline: 3px solid var(--colour-brand-text); outline-offset: 5px` |
| `css/style.css` | `.way-tabs`, `.profile-head` | no wrap | `flex-wrap: wrap` |
| `css/style.css` | `.profile-card` | — | `overflow-wrap: anywhere` |
| `components/place-field.js` | `pick()` and Enter | always `input.blur()` | with Enter the focus stays, the drawn keyboard goes down |

Fifth pass (2026-11-30):

| File | Rule or markup | Old | New |
| --- | --- | --- | --- |
| `css/style.css` | `main, .tab-bar` (new rule) | — | `overflow-wrap: break-word` |
| `css/style.css` | `.tab-bar li` | `flex: 1` | `flex: 1; min-width: 0` |
| `css/style.css` | `.chain-leg` | no wrap | `flex-wrap: wrap` |

No text, flow or visible behaviour changed, so no specification needed an update (AGENTS rule 53).

Sixth pass (2026-11-30):

| File | Rule or markup | Old | New |
| --- | --- | --- | --- |
| `css/style.css` | `.share svg` (new rule) | — (the SVG took its default size, 51px in the button) | `flex: none; width: 1.25rem; height: 1.25rem; fill: currentColor` |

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

11. **The moving cursor of the stops (A11Y-34), decided on 2026-11-30: (b).** It starts by itself and keeps moving while the page is open. In the product it would follow the real vehicle, which counts as real-time information and is exempt from 2.2.2; in the prototype it is sped up, so it moves visibly for up to a minute. Options: (a) keep it, as a simulation of real time; (b) under `prefers-reduced-motion` keep the cursor still at the hour of the scenario, so nothing moves on its own; (c) add a pause control. Recommendation: (b), a few lines in `<stop-track>`, nothing changes for the others.
12. **Cut names in the compact rows (A11Y-35), decided on 2026-11-30: (a).** On a narrow phone the segment names are cut with an ellipsis, as the compact rows were asked to stay on one strip. Options: (a) leave them, since the full legs are in the row's name and on Way detail; (b) show only the means icon or a short name in a segment when it does not fit; (c) let the strip wrap onto two lines. Recommendation: (a) for now; (b) when icons for the means exist.
13. **Minutes with no unit in the chain (A11Y-38), open.** By a leg with no line the chain shows its minutes as a small number ("15" by the car, "5" by the walk), as in Google Maps; the chain's spoken name reads the leg's text ("Car 6 km"), which for the car leaves out its 15 minutes. Options: (a) leave it, as the reference does; (b) add the minutes to the chain's name ("Car 6 km, 15 min"); (c) also show "min" by the number. Recommendation: (b), a few characters in `<way-chain>`, nothing changes on screen. Not applied: it changes what is read.
14. **What a row reads (A11Y-37), applied.** The row keeps its short name and now reads its column as a description after it, so the times are said twice ("07:20 → 09:23 …" in the name, "07:20 – 09:23" in the description). Options: keep; or drop the `aria-label` so that the row reads only what is on screen. Recommendation: keep, the name stays short for a quick scan.
15. **The "›" at the end of a line, cosmetic.** When the chain wraps, a "›" can be left at the end of a line. Not a failure; can be left.
16. **The hidden scrollbars of the time axis, open.** The axis and the strips have no scrollbar, as in Transit. On a phone they scroll with a swipe, and by keyboard with the arrow keys on the axis. With a mouse that has no sideways wheel, only Shift with the wheel scrolls them, and nothing shows that more times lie to the right except a tick cut at the edge. Options: (a) leave it, since the mobile view is the target; (b) show a thin scrollbar under the axis only, in the desktop view; (c) add small ‹ › buttons beside the axis. Recommendation: (b), a few lines of CSS. Also: the dotted lead-in before a strip is in `--colour-line` (1.2:1 on white). It is decoration, since the departure time is written in the row, so it was left.
17. **The text of the logo placeholder (A11Y-45), open.** "Logo" is drawn at 9px, faded to 0.8, in a dashed 32px square. It stands for a logo still to be designed, which as a logotype is exempt from contrast, and it has a spoken name. Options: (a) leave it until the logo exists; (b) raise it to 0.75rem (12px), which no longer fits the square in one line; (c) drop the word and keep the dashed square. Recommendation: (a), or (c) if the word bothers you.
18. **The profile icon on its own page (A11Y-44), applied.** It keeps its 2px ring as the mark of the current page; focused, the ring is now 3px and further out (5px). The difference is visible but small. Option: mark the current page in another way (for example a green fill of the icon) and let the focus ring be the only ring. Recommendation: keep, unless the two rings look alike to you.
19. **The sticky band with large text (A11Y-46), open.** At 200% text on a 320px phone the band wraps onto three lines, 230px high, and stays at the top while scrolling: a third of the screen. Options: (a) leave it; (b) let the band scroll away when the text is large (`position: static` in a container query in rem, like A11Y-36); (c) hide the day in the band with large text. Recommendation: (b), a few lines of CSS.
20. **Small points of the place field and the tabs, can be left.** The star before a favourite is read as "black star" by some screen readers; a tab with no way shows "—" as its time, read as "dash"; the tabs do not answer Home and End (optional in the ARIA pattern). Recommendation: leave them for now.
21. **The tabs in the NYCTA look, closed (2026-11-30).** Fixed: `.way-tab { border: 0; border-bottom: 3px solid transparent }` in `nycta.css`, since the box was a side effect of the button rule, not a choice. What was found: The general rule of that look (`button { border: 2px solid #000 }`) gives each tab of Ways found a black box, so the three tabs look like three buttons; the open one is told by its black text and the black line under it, the others by grey text. It passes (a word and a line, not colour alone), but the open tab is less evident than in the other looks. Option: in `nycta.css`, `.way-tab { border: 0; border-bottom: 3px solid transparent }` to keep the tab look. Recommendation: that one line, if you choose the NYCTA look.

22. **The icons of the sixth pass, nothing to decide.** No doubt was raised: the share icon only returns to text size (it was 18px before the change, now 20px).

## Connections

- [Prototype_Instructions.md](instructions/Prototype_Instructions.md): sections 3 and 4, the rules this pass follows: every page made of web components, every colour, font, size and spacing a custom property in `:root` of `style.css`, changes made to values and shared rules, not markup.
- [Style.md](../06_Design/Style.md): the look kept by this pass; its "Typography" table and "Tokens for the prototype" carry the sizes enlarged here, and its contrast figures and open question 1 (white on the green band) are the same issue as A11Y-18.

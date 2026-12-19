# Change Log

History of the changes made to the files of this project and why they were requested. Newest first.

This file only tracks file history. It is not a source for the project's analysis or content.

## 2026-12-19 10:03

- **Files:** `08_Pitch/index.html`, `08_Pitch/01_pitch_evidence.md`
- **Change:** On the slide "How it works", "Nobody has to report anything." becomes "Nobody has to report anything, but anyone can."
- **Why:** "sì, cambia la seconda frase della slide "How it works"", on the agent's proposal: the prototype has "Report a problem" since 2026-12-19.

## 2026-12-19 10:01

- **Files:** `09_Project_Book/index.html`, `09_Project_Book/README.md`, `08_Pitch/README.md`, `05_Prototype/components/README.md`
- **Change:** Coherence check of prototype, pitch and project book. In the book: 18 screens (the entry page only redirects) and 74 components; the prototype opened from there starts from the registration and breaks a leg after five seconds, in place of the scenario switch, which is not published; the ten seconds are told as those of the test session. The README of the pitch dates its loops 2026-12-19; the README of the components has the missing row of `<leg-problem>`.
- **Why:** "fai un utimo check di coerenza tra prototipo, pitch e project book".

## 2026-12-19 09:58

- **Files:** `05_Prototype/js/trips.js`, `05_Prototype/hairline_prototype/trips.html`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-17_trips.md`
- **Change:** While a trip is under way, Trips shows it first: "Trip in progress · <destination>", with "On time" or its problem under it, as on the map of Plan; it goes back into the trip. With no trip saved it takes the place of "No trip saved yet".
- **Why:** "sì, metti il viaggio in corso anche nella lista Trips", in answer to the agent's question: from the list there was no way back into the trip under way.

## 2026-12-19 05:50

- **Files:** `05_Prototype/components/tab-bar.js`, `05_Prototype/components/README.md`, `05_Prototype/js/common.js`, `05_Prototype/js/today.js`, `04_Specifications/SPEC-01_foundation.md`, `08_Pitch/index.html`, `08_Pitch/media/loop-setup.mp4`, `08_Pitch/media/loop-glance.mp4`, `08_Pitch/media/loop-disruption.mp4`, `08_Pitch/media/loop-book.mp4`
- **Change:** The tab Plan is marked while planning (search, results, way, save, book); Trips from "Start the trip" to the arrival and on every trip saved. From another section Plan goes back to the results or the way seen last, as after "See your tickets"; with a trip under way it opens the empty map with "Trip in progress". From a trip, the tab Trips opens the list of the trips. The four loops of the pitch recorded again.
- **Why:** "finché sono a pianificare qualcosa va bene plan, poi [...] da start a trip in poi, oppure in cui vado a vedermi le mie trip, è trips"; "se ripremo plan [...] devo ritornare alla pagina che ho premuto prima di premere book"; "durante una trip io premo su plan, arrivo a una pagina vuota dove c'è tipo in alto la tua trip è in corso".
- **Do not:** mark Plan on a trip under way.

## 2026-12-19 00:20

- **Files:** `08_Pitch/index.html`, `08_Pitch/README.md`, `08_Pitch/01_pitch_evidence.md`, `08_Pitch/media/loop-setup.mp4` (created), `08_Pitch/recorder/loops.json`, `08_Pitch/recorder/record-loops.mjs`
- **Change:** The pitch has 10 slides: a new Solution 1, "Set up your trip, once", with its loop (a destination searched, a way saved with a name and its days); the others become Solutions 2 to 4. The quote about saving trips moves to it; "Your trip, at a glance" takes another from the same reviews. The recorder can type in a field.
- **Why:** "aggiungi una slide alle solutions. Prima di tutte quante magari facciamo la configurazione della trip, quindi the user ha la possibilità di impostare [...] la sua trip frequente, e poi la storia va avanti [...] set up your trip".

## 2026-12-19 00:16

- **Files:** `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "Report a problem" stays in sight at the bottom of the card of a leg while its details scroll above it; on a long leg it was below the visible part of the card.
- **Why:** "Non vedo queste modifiche nel prototipo".

## 2026-12-19 00:11

- **Files:** `08_Pitch/index.html`, `08_Pitch/README.md`, `09_Project_Book/index.html`
- **Change:** The payoff on the cover of the pitch and at the top of the project book is the one of the splash: "Your trips door to door, the real state of every run." In the controls of the pitch, double arrows to the first and to the last page.
- **Why:** "aggiorna la frase anche nella copertina del pitch e nel project book [...] nella paginazione del pitch [...] aggiungi anche le doppie freccette all'inizio e doppie freccette alla fine per tornare all'inizio o per andare alla fine".

## 2026-12-19 00:11

- **Files:** `05_Prototype/components/leg-report.js` (created), `05_Prototype/components/trip-live.js`, `05_Prototype/components/README.md`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/hairline_prototype/today.html`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-00_overview.md`, `08_Pitch/index.html`, `08_Pitch/media/loop-glance.mp4`, `08_Pitch/media/loop-disruption.mp4`
- **Change:** On a trip under way, "Report a problem" last in More details of every leg but those on foot: late (with hours and minutes), cancelled, or waiting and it has not come; then the thanks, with "Search for alternatives" and, unless cancelled, "I'll wait". Legs by car have More details too. The two loops that show the cards of the legs recorded again.
- **Why:** "quando una trip è attiva [...] per ogni leg, quando clicco more details in fondo [...] dammi la possibilità di fare una segnalazione [...] la modalina si trasforma in grazie della segnalazione e search for alternatives [...] oppure aspetto".

## 2026-12-19 00:05

- **Files:** `05_Prototype/components/booked-tickets.js`, `05_Prototype/components/README.md`, `05_Prototype/js/tickets.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/README.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-10_tickets-that-work-when-needed.md`, `08_Pitch/index.html`, `08_Pitch/media/loop-book.mp4`
- **Change:** Tickets: no "Your trips" under the title, only the cards of the trips, also when there is one; starting from the registration there is no mock ticket (Milan, Venice), and with no ticket a card says "No tickets yet", with "Plan a trip" to Plan. "Back to your trips" is "Back to Tickets". The alert of the trip under way stays all red. The booking loop of the pitch recorded again.
- **Why:** "mettiamo tickets e poi solo le card delle trips. [...] siccome all'inizio non deve averne nessuna [...] inseriamo anche l'empty state [...] plan a trip, clicco su plan a trip e vado dentro plan [...] vedo to Milan, to Venice, queste qua non ci devono essere"; on the alert, "teniamo questo qua tutto rosso".

## 2026-12-18 23:58

- **Files:** `08_Pitch/index.html`, `08_Pitch/01_pitch_evidence.md`, `08_Pitch/README.md`
- **Change:** Slide 5, How it works: the shared position is used where the operator gives no notice; the official notices (delays, cancellations, works) come first. New title and closing line. The quotes of the three solution slides replaced with ones that fit what the loops show, with their sources in the evidence file. Specifications and prototype unchanged: they already say it this way.
- **Why:** "se non ci sono comunicazioni dal fornitore del servizio [...] si usa la posizione [...] così abbiamo sia delle notifiche ufficiali con lavori eccetera, ma anche quelle di ritardi calcolati sull'app"; "siccome non c'è nell'app una roba del genere, scegli un verbatim da una intervista [...] se non ci sono dei verbatim appropriati non metterli".
- **Do not:** bring back the quote about the platform: the app does not show it at a glance.

## 2026-12-18 23:54

- **Files:** `06_Design/02_Style_Comparison/hairline.css`, `06_Design/02_Style_Comparison/fields-alert-2026-12-18.html`, `06_Design/02_Style_Comparison/accessibility-2026-12-18.html`, `06_Design/02_Style_Comparison/README.md`, `06_Design/Style.md`, `05_Prototype/css/style.css`, `05_Prototype/js/today.js`, `05_Prototype/Accessibility_report.md`, `04_Specifications/SPEC-01_foundation.md`, `08_Pitch/index.html`, `08_Pitch/README.md`, `08_Pitch/media/loop-disruption.mp4`, `08_Pitch/media/loop-book.mp4`
- **Change:** Every field has the strong inner shadow (B of the comparison page); the alert of a trip under way is all red with white text. The two loops that show them recorded again.
- **Why:** "come ombretta scelgo la B, dai, quella strong [...] Ha un effetto più carino"; "per quanto riguarda il banner, no, dai, facciamo il 5".
- **Do not:** bring back the white alert with the red edge.

## 2026-12-18 23:48

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/js/today.js`, `05_Prototype/components/trip-save.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/components/README.md`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/map_style.js`, `05_Prototype/data/README.md`, `04_Specifications/SPEC-01_foundation.md`, `06_Design/Style.md`, `08_Pitch/index.html`, `08_Pitch/media/loop-glance.mp4`, `08_Pitch/media/loop-disruption.mp4`, `08_Pitch/media/loop-book.mp4`
- **Change:** The same trip (same start, destination and legs) is not saved twice; other legs with the same name become "… alternative 1", then 2. The disruption comes 5 seconds after the start, not 10. An X closes the alert of the trip under way; the problem stays on its leg. On the map the water and the green are a little more saturated. Loops of the pitch recorded again.
- **Why:** "Ho aggiunto 2 trip uguali [...] non rendiamolo possibile [...] Facciamo alternative 1"; "la disruption del viaggio facciamo dopo 5 secondi, così almeno uno si rende conto"; "mettiamogli una X per chiuderlo, perché è proprio in mezzo alle pagine"; "i corsi d'acqua e le zone verdi, prati, parchi [...] leggermente più saturi".

## 2026-12-18 23:46

- **Files:** `05_Prototype/css/style.css`, `06_Design/02_Style_Comparison/hairline.css`, `05_Prototype/js/common.js`, `05_Prototype/js/today.js`, `05_Prototype/components/account-entry.js`, `05_Prototype/components/booked-tickets.js`, `05_Prototype/components/dest-search.js`, `05_Prototype/components/profile-summary.js`, `05_Prototype/components/README.md`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/recents.js`, `05_Prototype/data/README.md`, `05_Prototype/hairline_prototype/profile.html`, `05_Prototype/Accessibility_report.md`, `06_Design/02_Style_Comparison/fields-alert-2026-12-18.html` (created), `06_Design/02_Style_Comparison/accessibility-2026-12-18.html`, `06_Design/02_Style_Comparison/README.md`, `06_Design/Style.md`, `04_Specifications/SPEC-01_foundation.md`, `08_Pitch/index.html`, `08_Pitch/README.md`, `08_Pitch/01_pitch_evidence.md`, `08_Pitch/media/loop-glance.mp4`, `08_Pitch/media/loop-disruption.mp4`, `08_Pitch/media/loop-book.mp4`
- **Change:** The alert of a trip under way is a white card with a red edge, as wide and round as the cards of the legs, with their type size and small buttons; the dot of a leg in line with "Leg n of N"; the accessibility fixes A11Y-88 to A11Y-95 applied; a comparison page with two stronger inner shadows for every field, not applied; smaller icons in the tab bar, labels on one line; map and tab bar laid out so that they always touch; "Reset prototype" at the bottom of Profile and a line about it under "Navigate the prototype" in the pitch; no recent searches the first time, then those of the visit. Loops of the pitch recorded again.
- **Why:** "il banner giallo è troppo grosso [...] largo come la card della leg"; "facciamolo bianco con un bordo rosso"; "il pallino che c'è nella card non è esattamente allineato"; "fai un po' più scura l'ombretta interna [...] Fammi una prova prima sullo style comparison"; "fai un attimino più piccole le icone della bottom bar in modo che tickets non vada a capo"; "tra la mappa e la bottom bar c'è una fascia vuota"; "in fondo una CTA per fare reset prototype"; "la prima volta ci sono delle ricerche recenti che nessuno ha fatto, quindi non mettere ricerche recenti".
- **Do not:** bring back the yellow alert or the dark edge of the fields; show mock recent searches to a tester.

## 2026-12-18 23:25

- **Files:** `08_Pitch/index.html`, `08_Pitch/README.md`, `08_Pitch/01_pitch_evidence.md`, `08_Pitch/media/loop-disruption.mp4`, `08_Pitch/media/loop-book.mp4`, `08_Pitch/recorder/lock.html` (created), `08_Pitch/recorder/loops.json`, `08_Pitch/recorder/record-loops.mjs`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `06_Design/02_Style_Comparison/hairline.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Splash: "Commute" in Semibold, the payoff on two lines, "Your trips door to door, / the real state of every run." Pitch, now 9 slides: new slide 5, How it works, the delay worked out from the positions shared by the people on board; the disruption loop starts from a generic lock screen with a notification of Commute; the booking loop scrolls through the tickets; on the closing slide the two links, both white, in a box of their own, and the title on one line. Recorder: a port as third argument, to record loops side by side, and a 15-second limit on a command without an answer.
- **Why:** "sì, metti Commute in semibold anche nella splash"; "parti da una schermata di blocco schermo generica, poi fai apparire una notifica di commute [...] poi clicchi sulla notifica e atterri sulla stessa pagina, quella con il banner giallo"; "fagli fare una scrollata così vediamo che ci sono [...] i vari elementi"; "metti lì dentro un ulteriore box [...] una zona a parte [...] però fallo bianco"; "Nel pitch spiega [...] che alla base delle feature è il fatto che [...] gli utenti condividono la posizione usando commute [...] in modo che il ritardo venga segnalato automaticamente".

## 2026-12-18 23:24

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/components/README.md`, `05_Prototype/instructions/Prototype_Instructions.md`, `04_Specifications/SPEC-01_foundation.md`, `AGENTS.md`
- **Change:** The configurator (the grey bar at the top, with the link to the lock screen) and the bar of the registration flow show only when the prototype is opened on Marco's computer (`file://` or `localhost`), not on the published site. AGENTS instruction 77 extended.
- **Why:** "Nascondi la barra grigia per tutti, te l'ho detto nell'altro prompt".
- **Do not:** show the configurator on the published site.

## 2026-12-18 23:23

- **Files:** `06_Design/02_Style_Comparison/accessibility-2026-12-18.html` (created), `06_Design/02_Style_Comparison/README.md`, `05_Prototype/Accessibility_report.md`
- **Change:** Accessibility check of the changes of the day: findings A11Y-86 to A11Y-96 and Doubts 45 to 50 in the report, and a comparison page with each screen now and with the fixes proposed. Nothing is applied to the prototype.
- **Why:** "Fai andare il controllo dell'agente di accessibilità, però creami il solito file comparison, così vedo cosa cambia e cosa non cambia [...] e poi ti darò io la conferma".

## 2026-12-18 23:13

- **Files:** `06_Design/03_Logo/commute-mark.svg`, `06_Design/03_Logo/README.md`, `08_Pitch/index.html`, `08_Pitch/README.md`, `09_Project_Book/index.html`, `06_Design/02_Style_Comparison/logo-comparison.html`, `06_Design/02_Style_Comparison/README.md`, `05_Prototype/components/splash-screen.js`, `05_Prototype/components/README.md`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/hairline_prototype/splash.html`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The logo chosen, C of legs, saved as a file in the new folder `06_Design/03_Logo/`. In the pitch, beside the name on the cover (the name from 132 to 112px to make room) and above the thank you on the closing slide; in the project book, beside the title and in "The logo"; in the prototype, on the splash in place of the dashed "Logo" placeholder, whose two texts are removed. The component is shared, so the archived prototypes show it too. SPEC-01 updated; the comparison marked as decided.
- **Why:** "teniamo la C of legs, mettila anche nel pitch"; "Mettila anche nel prototipo, nella splash page iniziale".

## 2026-12-18 23:13

- **Files:** `05_Prototype/components/way-drawer.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`, `08_Pitch/recorder/loops.json`, `08_Pitch/media/loop-disruption.mp4`
- **Change:** Entry for commit 8278534d (2026-12-18 23:03), left out of it by mistake: "Switch to this for <day>" moved from the pinned bar to the end of the legs, and the disruption loop of the pitch scrolls the drawer to it before the tap. The button was made sticky again on the bottom edge of the drawer, without the gap, in the entry of 23:04.
- **Why:** Marco saw a gap between the Switch button and the tab bar in the disruption loop.

## 2026-12-18 23:14

- **Files:** `05_Prototype/hairline_prototype/index.html`, `05_Prototype/archive/nycta_prototype/index.html`, `05_Prototype/archive/hairline_schibsted_prototype/index.html`, `.gitignore`, `05_Prototype/components/screen-index.js`, `05_Prototype/js/index.js`, `05_Prototype/data/screens.js`, `05_Prototype/instructions/Prototype_Instructions.md`, `04_Specifications/SPEC-01_foundation.md`, the READMEs of `05_Prototype/` and of its folders, `AGENTS.md`
- **Change:** `index.html` of the prototype, and of its two archived copies, opens the registration, in the phone frame on a computer and as the pages alone on a phone, so "The prototype" in the project book does too. The notifications and the list of the screens for review moved to `review.html`, kept on Marco's computer and not published. AGENTS instruction 77.
- **Why:** "Quella roba lì non deve essere accessibile da nessuno se non da me. [...] Quando clicco the prototype parte il prototipo desktop [...] quello che parte con la registrazione".
- **Do not:** publish or link the list of the screens for review.

## 2026-12-18 23:08

- **Files:** `06_Design/02_Style_Comparison/logo-comparison.html`, `06_Design/02_Style_Comparison/logo-comparison.png`, `06_Design/02_Style_Comparison/README.md`, `09_Project_Book/index.html`
- **Change:** File created: seven candidate logos for Commute, drawn as SVG, each with the name, at small sizes, in one colour, on black, and with comments. In the project book, a new part "The logo" in the Design section, with the image and the link to the comparison.
- **Why:** "Pensiamo a un loghino per l'app Commute [...] più o meno lo stesso stile delle icone che abbiamo già usato, però che non sia un'icona, però che dia idea di multimodalità di viaggio [...] fammi un file di logo comparison con dei commenti, poi ti dico quale scegliere. Ovviamente mettilo poi nel project book".

## 2026-12-18 23:04

- **Files:** `05_Prototype/css/style.css`, `06_Design/02_Style_Comparison/hairline.css`, `05_Prototype/components/confirm-choice.js`, `05_Prototype/components/trip-book.js`, `05_Prototype/components/account-entry.js`, `05_Prototype/components/profile-summary.js`, `05_Prototype/components/README.md`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`, `08_Pitch/index.html`, `08_Pitch/media/loop-glance.mp4`, `08_Pitch/media/loop-disruption.mp4`, `08_Pitch/media/loop-book.mp4`, `AGENTS.md`
- **Change:** The alert on a trip under way: no black edge, the title and triangle white and Semibold. A button alone at the end of the drawer ("Switch to this for today") sticky on its bottom edge; the extra room at the end of the drawer, added earlier today for Book, removed (part of these CSS edits went into commit 8278534d of a parallel session). The switch dialog: Cancel and Switch across the whole width. "End trip" on the right. Booking: no "Pay with" row; with no payment method the button is "Add a payment method", which opens the card form on its own page, and Save returns to the booking; a green tick beside "Tickets booked". PIN: the card keeps its dots and Manage; Manage asks for a new PIN by email, with a 15-minute countdown and "Send a new link". Pitch loops recorded again. In `AGENTS.md`, the instruction on framing a field above the keyboard renumbered 76: a parallel session had added its own 75 first.
- **Why:** "Senza il bordino nero [...] con un font un po' più pesante. E in bianco"; "tenerlo sticky [...] attaccato alla bottom bar"; "quei 30, 40, 20 pixel tra la bottom bar e il contenuto [...] va tolto"; "allarga cancel e switch in modo che occupino tutta la larghezza"; "end trip lo mettiamo sulla destra"; "sostituisci [...] con add a payment method sulla CTA [...] mi apre direttamente una paginetta [...] quando clicco save [...] mi torna indietro all'acquisto"; "non mettere pay with card ending"; "di fianco a tickets booked [...] un'icona verde con la spunta"; "pin con i 6 puntini, manage, poi dentro manage [...] request a new pin [...] send a new link".

## 2026-12-18 22:53

- **Files:** `08_Pitch/index.html`
- **Change:** Back on a slide with a loop, the video is reloaded (`load()`, then `play()`) instead of only set to 0, and its steps go back to the first at once. Tested in Chrome in real time: the loop already started again before this change; the reload is kept for browsers that do not resume a hidden video after a seek.
- **Why:** Marco: going away from a slide and back, the loop and its steps must start again from zero; he saw them static ("se ho sbagliato non cambierà niente").

## 2026-12-18 22:29

- **Files:** `AGENTS.md`
- **Change:** Instruction 75 added to the log of section 1: after every change to the pitch, give its GitHub Pages link.
- **Why:** "Dammi il link GitHub Pages del pitch ogni volta che ti chiedo modifiche al pitch", reason not stated.

## 2026-12-18 22:22

- **Files:** `08_Pitch/index.html`, `08_Pitch/media/qr-project-book.svg` (created), `08_Pitch/README.md`, `09_Project_Book/book.css`, `09_Project_Book/README.md`
- **Change:** Pitch: the cover loses "This deck shows what we found and three solutions, with the prototype in use."; its pattern is made of small signs (30px, a quarter of the area of the 62px ones) on a 12 × 14 grid, with no fade and some cells left empty, more towards the edges; the loops get the phone's status bar (the hour of the scenario, signal, wifi, battery) drawn over them; solution 3 loses "Still under evaluation"; the closing slide has a smaller thank you, the pattern in the same place with other signs and holes, the prototype link (mobile view on a computer) and the knowledge base link in the middle, each with a small QR code for phones, and the name at the bottom. Project book: on phones the contents become a bar of chapters at the top and the page no longer overflows sideways.
- **Why:** Marco's review of the pitch: smaller signs ("un pallozzo è almeno un quarto di quelli che ci sono adesso"), no fade and not a full rectangle, the clock and system icons on the loops, the closing slide rearranged with a QR code of the knowledge base too, "se vogliono vedersela su mobile", and the project book responsive.
- **Do not:** fade the pattern to white; put back "Still under evaluation" on solution 3.

## 2026-12-18 22:53

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/js/alerts.js`, `05_Prototype/js/README.md`, `05_Prototype/components/tab-bar.js`, `05_Prototype/components/trip-live.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/components/trip-notices.js`, `05_Prototype/components/profile-summary.js`, `05_Prototype/components/saved-trips.js`, `05_Prototype/components/README.md`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/screens.js`, `05_Prototype/hairline_prototype/alerts.html`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Where nothing is set up (the scenario Registration of the QR code), the drill of the test prototype runs: a leg of the trip started is cancelled 10 seconds later, with the alert on the trip, the badge on the bell and the notification on Alerts (`Proto.drill`). The ways of the real search get an estimated price per ride, so "Book for <price>" shows on them (it was hidden: no price). Alerts is titled "Alerts". Profile: Manage as a small secondary button with a pencil, Your data read only, "Request a new PIN" (an email said to be sent, a 15-minute countdown) in place of Manage on the PIN. No line under the last switch of a list.
- **Why:** "Dopo [...] che l'utente ha fatto start trip, avvenga una disruption [...] facciamo dopo 10 secondi"; "metti solo alerts"; "il bottone manage sia simile a quello see more"; "non mettere i dati modificabili, metti solo i dati in lettura"; "togli l'ultimo filetto dopo platform change"; "pin dentro il profilo fai tipo request new pin [...] con il countdown di 15 minuti"; "ci dovrebbe anche essere book for e il prezzo. Riaggiungilo".

## 2026-12-18 22:46

- **Files:** `05_Prototype/components/phone-keyboard.js`, `05_Prototype/components/place-field.js`, `05_Prototype/components/home-map.js`, `05_Prototype/components/README.md`, `05_Prototype/hairline_prototype/today.html`, `05_Prototype/hairline_prototype/way.html`, `05_Prototype/hairline_prototype/README.md`, `06_Design/02_Style_Comparison/hairline.css`, `04_Specifications/SPEC-01_foundation.md`, `08_Pitch/index.html`, `08_Pitch/media/loop-glance.mp4`, `08_Pitch/media/loop-disruption.mp4`, `08_Pitch/media/loop-book.mp4`, `AGENTS.md`
- **Change:** On a real phone a dialog fits above the system keyboard, 40px from the edges of the screen, and the field typed in is framed; with the suggestions of an address open, the field goes to the top and they show under it (`Proto.frame`, replacing the scroll added in `place-field.js` earlier today). The map is resized with its box, so no strip of white page shows between it and the tab bar. The pages of the map set `theme-color` to the grey of the map, for the phone's bar with the clock. A field under its label is full width again (the 12px of the label inset were capped by `max-width: 100%`). Pitch loops recorded again. Instruction 75 in `AGENTS.md`.
- **Why:** "Mentre digito ed escono i suggerimenti lo schermo deve salire in modo da far vedere il campo che sto compilando e i suggerimenti [...] tenendo 40 pixel dal limitare dello schermo fisico"; "si vede una banda strana tra la bottom bar e la mappa"; "Riesci a mettere la mappa anche sotto l'orario e le iconcine di sistema senza avere la banda bianca?"

## 2026-12-18 22:28

- **Files:** `06_Design/02_Style_Comparison/hairline.css`, `05_Prototype/css/style.css`, `05_Prototype/components/booked-tickets.js`, `05_Prototype/components/alert-settings.js`, `05_Prototype/components/page-head.js`, `05_Prototype/components/trip-book.js`, `05_Prototype/components/saved-trips.js`, `05_Prototype/components/README.md`, `05_Prototype/js/trips.js`, `05_Prototype/js/README.md`, `05_Prototype/data/ui_text.js`, `05_Prototype/hairline_prototype/trips.html`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-03_alerts-on-the-usual-trip.md`, `06_Design/Style.md`, `08_Pitch/index.html`, `08_Pitch/media/loop-glance.mp4`, `08_Pitch/media/loop-disruption.mp4`, `08_Pitch/media/loop-book.mp4`, `AGENTS.md`
- **Change:** Every button at 4px on Plan too (the 20px rule over the map and in the drawer removed); "Search destination" 12px as a field, the position button round. The way step by step: the dot in line with the icons of its ride, the colour from the dot down, the dotted walk reaching the next dot. The dots of a trip under way in one white pill, no relief on each. A ticket's card: the QR code big in the middle, padding on every side, the means and price under it. Tab bar: 8px above the icons. Trips shows the trips saved in this browser (it never did; `saved-trips.js` was not loaded there), without repeating the usual trip. No line under the last saved trip. Favourite addresses with 12px corners. "When news may reach you" taken off Notifications. Back in the sticky row of the title. Room at the end of the drawer so that "Book for" scrolls clear of the bars. Booked: the title "Tickets booked" alone and the two buttons. Pitch loops recorded again. Instruction 74 in `AGENTS.md`.
- **Why:** "Tutti i bottoni devono avere la stessa cazzo di roundness"; "i pallini [...] allineati all'icona [...] la linea colorata deve partire dal pallino"; "la barretta lunga e i pallini stiano [...] nello stesso coso bianco"; "il QR code deve essere centrale, più grande, perché deve essere scansionato [...] metti il padding"; "la bottom bar ha poca area di rispetto sopra l'icona"; "ho già una trip salvata e dentro trips non la vedo"; "un filetto in basso che non serve a niente"; "togli via dalle notifications gli ultimi due, when news may reach you"; "il back comunque deve rimanere tappabile"; "manca il bottone buy, reintroduciamolo"; "non mi piace quel testo a epigrafe centrato [...] metti solo tickets booked".

## 2026-12-18 22:11

- **Files:** `06_Design/02_Style_Comparison/hairline.css`, `05_Prototype/css/style.css`, `05_Prototype/components/place-field.js`, `05_Prototype/components/pin-field.js`, `05_Prototype/components/dest-search.js`, `05_Prototype/components/home-map.js`, `05_Prototype/components/README.md`, `05_Prototype/data/map.js`, `05_Prototype/data/README.md`, `04_Specifications/SPEC-01_foundation.md`, `06_Design/Style.md`, `08_Pitch/index.html`, `08_Pitch/media/loop-glance.mp4`, `08_Pitch/media/loop-disruption.mp4`, `08_Pitch/media/loop-book.mp4`, `AGENTS.md`
- **Change:** Fields of the Hairline look have 12px corners (were pills, 999px; 20px on Plan), the destination and PIN boxes too, and their labels and errors start 12px in, where the corner ends. In a dialog, the suggestions of an address scroll into sight as they appear, above the phone's keyboard too. On a phone, Enter in the PIN and in the destination search hides the keyboard. The credit of the map is a plain "i" centred in a 24px circle, just above the position button (was "ⓘ" at the bottom left, off centre). Pitch loops recorded again, step times and `?v=3` updated. Instruction 73 in `AGENTS.md`.
- **Why:** "Non vedo i risultati, mi tocca scrollare"; "non mi piace la roundness degli input field [...] più grande dei bottoni, ma più piccola di 20 pixel"; "le label [...] esattamente al limite della roundness, in modo che non stiano appoggiate sul niente"; "quando digito il codice e premo invio [...] sparisca la tastiera"; the "i" "poco sopra il pin per centrare la posizione [...] la stessa distanza dalla I sia sopra che sotto".

## 2026-12-18 21:55

- **Files:** `08_Pitch/index.html`, `08_Pitch/media/loop-glance.mp4`, `08_Pitch/media/loop-disruption.mp4`, `08_Pitch/media/loop-book.mp4`, `08_Pitch/README.md`, `08_Pitch/01_pitch_evidence.md`, `08_Pitch/recorder/record-loops.mjs` and `08_Pitch/recorder/loops.json` (created), `AGENTS.md`
- **Change:** The deck is written to be read without a speaker: a line on the cover saying what the app and the deck are, a closing line on the context, a new slide on the research (132 sources, 3 interviews, 18 survey answers, 109 moments of the commute), a line under the steps of each solution, and the steps light up as the loop reaches them. The cover has a pattern of the app's signs on the right fading to white, and the course, Digital Product Design in the AI Era, in place of "Discovery and prototype", also on the closing slide. The last pain point is rewritten ("So people build their own safety rules"). The phone has less round corners (22px); the page around the slides is white. The three loops are recorded again from `05_Prototype/hairline_prototype/`, with shorter pauses at the end, and loaded with `?v=2` so that the browser does not show the old ones. Solution 3 is marked "Still under evaluation". The recording script and its steps are kept in `08_Pitch/recorder/`. Instruction 72 in `AGENTS.md`.
- **Why:** "Fai in modo che il pitch sia autoesplicativo io non sarò presente per parlarci sopra"; the cover "un micro patternino di iconcine sulla destra [...] fade verso il bianco"; "metti il nome del corso [...] Digital Product Design in the AI Era"; "prima di where it hurts [...] numeri sulla ricerca"; "so people build their own rules [...] non lo capisco bene"; "fallo un po' meno round"; "when the trip breaks non è un loop [...] ha ancora lo stile quello vecchio"; "non mi piace vedere le bande nere di fianco, fai tutto bianco"; "book it all at once [...] il loop non corrisponde al prototipo"; "quando ti rendi conto che il prototipo cambia, aggiorna ovviamente il prototipo nel pitch".

## 2026-12-18 21:54

- **Files:** `05_Prototype/css/style.css`, `06_Design/02_Style_Comparison/hairline.css`, `05_Prototype/Accessibility_report.md`
- **Change:** The four accessibility doubts 41–44 applied: the bell badge and the unread dot in `#d32f2f`; every small button (`.button-small`, `.button-xs`) with a 44px touch area from its real height; "Sent …" in small capitals at 17px; a chevron on the right of the "Trips affected" cards. In Hairline, the number of the badge and the name of a trip affected in Semibold 600.
- **Why:** Marco: "applica tutti e quattro … usa lo stile Hairline, quello nuovo con il font Hanken … le modifiche che hai proposto con lo stile Hanken, applicale pure".

## 2026-12-18 21:52

- **Files:** `08_Pitch/index.html`, `08_Pitch/media/qr-prototype.svg` (created), `08_Pitch/README.md`
- **Change:** The closing slide gets "Navigate the prototype →" (the prototype from the registration, `05_Prototype/hairline_prototype/splash.html?scenario=registration`) beside the existing link to the knowledge base, now a white button, and a QR code of the same start for phones (`&view=app`) on the right, with "Scan to try the prototype on your phone". The texts already on the slide are kept.
- **Why:** Marco: in the pitch only the version that starts from the registration, "perché alla fine quello lì è il prototipo migliore"; at the end the thank you with the link to the prototype and its QR code, and the way to the knowledge base, with the same texts as the slide.

## 2026-12-18 21:42

- **Files:** `05_Prototype/html/` → `05_Prototype/archive/nycta_prototype/`, `05_Prototype/test_prototype/` → `05_Prototype/archive/test_prototype/`, `05_Prototype/hairline_schibsted_prototype/` → `05_Prototype/archive/hairline_schibsted_prototype/` (moved, their `../` paths made `../../` so they still open; `test.js`); `05_Prototype/components/update-banner.js` (path of `version.json`); `05_Prototype/README.md`, `05_Prototype/archive/README.md`, the READMEs of the three moved folders and of `05_Prototype/hairline_prototype/` (and the comment on its pages), `05_Prototype/instructions/Prototype_Instructions.md`, `05_Prototype/js/common.js` (comment), `AGENTS.md` (layout table), `.claude/agents/accessibility.md`, `04_Specifications/SPEC-01_foundation.md`, `06_Design/02_Style_Comparison/` (`README.md`, `hairline.css`, `hairline-schibsted.css`, and the comparison pages, which now load the NYCTA pages from the archive), `07_Test/README.md`, `07_Test/01_test/README.md`, `07_Test/01_test/01_script.md`, `07_Test/01_test/02_script_it.md`, `07_Test/01_test/02_Agent/01_log.md`, `08_Pitch/Archive/README.md`, `09_Project_Book/index.html`, `09_Project_Book/Archive/index.html`
- **Change:** The prototypes without Hanken Grotesk are archived in `05_Prototype/archive/`: the NYCTA screens, the test build of the first user test and the Hairline copy with Schibsted Grotesk. `05_Prototype/hairline_prototype/` is now the prototype; the links that mean the prototype (project book, instructions, accessibility agent) point to it, the links to the old builds (tests, comparisons, pitch archive) point to the archive. The local pre-commit hook now writes `05_Prototype/archive/test_prototype/version.json`. `Accessibility_report.md` keeps the paths of its passes.
- **Why:** "archivia i prototipi senza hanken in una cartella Archivio dentro a prototype", then "Sposta tutto e aggiorna i link che puntano verso di essi".

## 2026-12-18 21:39

- **Files:** `08_Pitch/Archive/index.html`, `08_Pitch/Archive/media/loop-glance.mp4`, `08_Pitch/Archive/media/loop-disruption.mp4`, `08_Pitch/Archive/media/loop-book.mp4`, `08_Pitch/Archive/README.md`, `09_Project_Book/Archive/index.html`, `09_Project_Book/Archive/README.md` (created), `08_Pitch/README.md`, `09_Project_Book/README.md`
- **Change:** The deck and the book as they were before the Hairline look, in Schibsted Grotesk (commit `a1ab9f9a`), with the deck's loops of that time, are kept in an `Archive/` folder inside each; their paths are moved one folder down and they link to each other. The folder is named `Archive`, in English, as every file name of the project.
- **Why:** "archivia le versioni senza hanken in una cartella Archivio dentro a pitch e project book".

## 2026-12-18 21:37

- **Files:** `06_Design/02_Style_Comparison/README.md`
- **Change:** The row of `pitch-fonts.html` records the choice: Hanken Grotesk stays the font of the pitch deck and the project book, which already use it; nothing else changes.
- **Why:** "teniamo hanken grotesk", after the comparison with Schibsted Grotesk.

## 2026-12-18 21:37

- **Files:** `05_Prototype/hairline_schibsted_prototype/README.md`, `05_Prototype/README.md`, `06_Design/02_Style_Comparison/README.md`
- **Change:** Recorded Marco's choice: the Hairline look keeps the new font, Hanken Grotesk (Light 300, titles Semibold 600); the copy with Schibsted Grotesk at 400 is marked as not chosen and kept as a record.
- **Why:** "Ok teniamo il nuovo font", after trying the two copies of the prototype.
- **Do not:** put Schibsted Grotesk back in the Hairline look.

## 2026-12-18 21:36

- **Files:** `06_Design/02_Style_Comparison/pitch-fonts.html` and `06_Design/02_Style_Comparison/pitch-fonts.png` (created), `06_Design/02_Style_Comparison/README.md`, `09_Project_Book/index.html`
- **Change:** A comparison page of the fonts of the pitch and the project book: four slides and two pages of the book, each in Hanken Grotesk (now) and in Schibsted Grotesk (before), with the new weights, Light 300 and Semibold 600, in both; the font is swapped inside the frame, the deck and the book are not changed. A card for it among the comparisons of the project book.
- **Why:** "mi fai una pagina di style comparison con le slide del pitch e un paio di pagine del project book con il font nuovo e il font vecchio? teniamo i nuovi pesi dei font".

## 2026-12-18 21:33

- **Files:** `05_Prototype/hairline_schibsted_prototype/` (19 pages and `README.md`, created), `06_Design/02_Style_Comparison/hairline-schibsted.css` (created), `05_Prototype/README.md`, `06_Design/02_Style_Comparison/README.md`
- **Change:** A second copy of every page of `05_Prototype/html/` in the Hairline look, with `hairline-schibsted.css` after `hairline.css`: Schibsted Grotesk in place of Hanken Grotesk, text, buttons and links at Regular 400 (the lightest of the font), titles at Semibold 600. The prototype and the first copy are unchanged.
- **Why:** "Fai una copia usando i pesi nuovi dei font ma il vecchio font", reason not stated.

## 2026-12-18 21:33

- **Files:** `08_Pitch/media/loop-glance.mp4`, `08_Pitch/media/loop-disruption.mp4`, `08_Pitch/media/loop-book.mp4`, `08_Pitch/README.md`
- **Change:** The three loops of the deck recorded again, with the same steps, from `05_Prototype/hairline_prototype/` instead of `05_Prototype/html/`, so they show the prototype in the Hairline look; the project book shows the new loop of the trip at a glance too.
- **Why:** "cosa sarebbe il loop del prototipo con lo stile hairline", after the deck and the book took the Hairline look.

## 2026-12-18 21:26

- **Files:** `09_Project_Book/index.html`, `09_Project_Book/README.md`, `09_Project_Book/doc.html` and `09_Project_Book/book.css` (created), `08_Pitch/index.html`, `08_Pitch/README.md`, `.nojekyll` (created), `AGENTS.md`
- **Change:** The project book no longer sends to GitHub: the Markdown files open in a reader of its own, `doc.html`, which shows the file without its metadata block and keeps its links inside the book; `.nojekyll` at the root, so that GitHub Pages serves the Markdown files as they are. The link to the metadata schema is gone. "How the project ran" is a vertical line of stations, as the legs of the prototype. The design comparisons are listed as cards that open each comparison, and "The style guide" opens the page with every component (`design-system.html`). Book and deck take the Hairline look. The deck has controls at the bottom right, previous, the page, next and full screen, each with its label on hover, in place of the page number; the phones of the solutions are centred on the slide.
- **Why:** "Non andiamo su GitHub, fai delle pagine [...] con il contenuto dei file MD"; "non mettiamola il metadata schema"; "farla in verticale, come [...] le leg del prototipo"; "mettili la lista dei comparison e poi li fai cliccare"; "quando clicco sulla style guide voglio vedere i componenti"; "assegna lo stile airline al project book e anche al pitch"; "metti un navigatore che mi permette di andare indietro e andare avanti [...] l'icona [...] del quadratino [...] un'etichettina con scritto full screen"; "le immagini del prototipo [...] non sono centrate nella pagina".

## 2026-12-18 21:21

- **Files:** `05_Prototype/css/style.css`, `05_Prototype/Accessibility_report.md`
- **Change:** Accessibility pass on the changes of the day (A11Y-80 to A11Y-85, Doubts 41 to 44). The badge on the Alerts bell and the unread dot take `--colour-bad` `#e41103` in place of `#e53935` (white 4.8:1, was 4.2:1); the badge stops at the edge of its tab (2px of horizontal scroll at 320px with 200% text); the card titles of Alerts 16px → 17px (`--size-text`); "See more" on the cards gets a 44px touch area (`.news-more::after`; the shared `.button-small` gives 41px, left to Marco). Small capitals of "Sent …" and the look of the trip cards on a notification left as doubts.
- **Why:** Marco asked to check and fix the accessibility (WCAG 2.2 AA, mobile 390 × 844) of the elements changed today: Alerts, the notification page, the bell badge, Profile → Notifications, the swipe hint; fixes scoped to the new elements (instruction 65).

## 2026-12-18 21:18

- **Files:** `05_Prototype/components/way-list.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "Swipe to explore the timeline" under a way's timeline stays when the timeline is swiped; it no longer disappears.
- **Why:** Marco: "quando lo swipe non farla sparire, mantienila perché fa un po' brutto".
- **Do not:** hide the hint on the first swipe.

## 2026-12-18 21:13

- **Files:** `09_Project_Book/index.html`, `09_Project_Book/README.md`, `09_Project_Book/media/nycta-*.jpg` (6) (created), `08_Pitch/index.html`, `08_Pitch/README.md`, `08_Pitch/01_pitch_evidence.md`, `AGENTS.md`, `06_Design/01_Moodboard/New/` (4 images, added to Git)
- **Change:** The deck has a seventh, closing slide: "Thank you for your attention", Marco's name and the button "Take a look at the project's knowledge base →" to the project book. The project book is a new page in `09_Project_Book/`, one section per folder: intro (brief, how the project ran), research (questions, plan, desk research, interviews, survey), analysis (touchpoints, features, user stories), ideation (How-Might-We, ideas and concept), the list of the specifications, design (the two moodboards as a pin board, six pages of the NYCTA manual, the decisions on the style), prototype (screens, the design system page, components) and test (how it was run, results, backlog). Markdown files open on GitHub. A row for `09_Project_Book/` in the layout table of `AGENTS.md`.
- **Why:** "Mi manca un'ultima slide [...] grazie dell'attenzione, ripetiamo il mio nome [...] un link alla wiki del progetto, il project book [...] dai un'occhiata alla knowledge base del progetto cliccando qui"; for the wiki, "fai una sezione per ogni cartella", without the analysis prompts, skipping the prototype already shown in the deck, the moodboards "tipo Pinterest, con le card", and ending with the components and the test.

## 2026-12-18 21:10

- **Files:** `05_Prototype/hairline_prototype/` (19 pages and `README.md`, created), `05_Prototype/README.md`, `06_Design/02_Style_Comparison/hairline.css`, `06_Design/02_Style_Comparison/README.md`, `06_Design/02_Style_Comparison/nothing-components-*.png` (16)
- **Change:** A copy of every page of `05_Prototype/html/` in `05_Prototype/hairline_prototype/`, each with `hairline.css` loaded after `style.css`; scripts, components and data shared with the prototype, nothing else changed. In `hairline.css` the rule that removes the underline of links is now `!important`, as the underline rule of `style.css` won on some links (trip titles, Next trip); the Hairline images are redone.
- **Why:** "fai una copia del prototipo con questo nuovo stile [...] così la provo con le stesse dinamiche del prototipo [...] quello con plan, trips, tickets e alerts".

## 2026-12-18 18:27

- **Files:** created `05_Prototype/html/alert.html`, `05_Prototype/js/alert.js`, `05_Prototype/components/alert-detail.js`; changed `05_Prototype/components/announced-list.js`, `05_Prototype/js/common.js`, `05_Prototype/data/alerts.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/screens.js`, `05_Prototype/css/style.css`, `05_Prototype/html/README.md`, `05_Prototype/js/README.md`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-03_alerts-on-the-usual-trip.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-00_overview.md`
- **Change:** The cards of Alerts no longer open in place: date, title, when sent and a "See more" button, which opens a page of its own with the card's title, the whole text (written for the strike and the works, built from the run for a disruption), the trips affected and when it was sent; a red dot of 8px at the top right of each card not read.
- **Why:** Marco: "non voglio la freccina che mostra i dettagli, ma voglio una cta che dice see more e vado in una pagina apposita con il testo intero della notifica … le notifiche non lette avranno un pallino rosso di 8 px di diametro in alto a destra nella card".
- **Do not:** open the details inside the card with an arrow.

## 2026-12-18 18:24

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/components/announced-list.js`, `05_Prototype/components/tab-bar.js`, `05_Prototype/components/trip-save.js`, `05_Prototype/data/alerts.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/html/*.html` (pages with the tab bar: `data/ways.js`, `data/runs.js`), `05_Prototype/data/README.md`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-03_alerts-on-the-usual-trip.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** A leg late or cancelled in the scenario is also a notification on Alerts, first; every card, opened, shows "Trips affected" as small cards that open the trip (on the leg for a disruption) with "Back to Alerts"; a strike touches every saved trip, works the trips on that line. The badge on the bell is a round red badge with a white border and the number, over the top right of the bell, in the test prototype too (the dot removed).
- **Why:** Marco: "quando abbiamo una notifica del disruption … si aggiunge anche la notifica che dice la stessa cosa e … fa ritornare sul flusso, sulla leg … se c'è un national strike saranno tutte quante influenzate, e quindi magari posso scegliere fra quali trip. Ci sono delle micro card"; on the badge: "non va bene così", with a reference image.
- **Do not:** go back to the small red dot on the bell.

## 2026-12-18 18:20

- **Files:** `05_Prototype/data/alerts.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/js/common.js`, `05_Prototype/js/alerts.js`, `05_Prototype/components/announced-list.js`, `05_Prototype/components/tab-bar.js`, `05_Prototype/components/account-entry.js`, `05_Prototype/css/style.css`, `05_Prototype/html/*.html` (pages with the tab bar and `welcome.html`: `data/alerts.js`), `05_Prototype/html/alerts.html`, `05_Prototype/test_prototype/alerts.html`, `05_Prototype/components/alert-log.js` (moved to `05_Prototype/archive/components/`), `05_Prototype/archive/README.md`, `05_Prototype/components/README.md`, `05_Prototype/data/README.md`, `05_Prototype/html/README.md`, `04_Specifications/SPEC-03_alerts-on-the-usual-trip.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-00_overview.md`
- **Change:** Alerts shows only the two news cards: date in regular type, title heavier, a red dot while not read, details when opened, "Sent …" in small capitals at the bottom; no source, no "when you are told", no "Sent today" (`<alert-log>` archived). A red badge with the number not read on the bell of the tab bar. "What to be told about" and "When news may reach you" move to Profile, Notifications (`?edit=notify`), under the channels; the registration still asks only the channels.
- **Why:** Marco: "li mettiamo in una pagina del profilo, nella pagina dove si gestiscono le notification … In alerts … vedo solamente le due card … non voglio neanche sent today … un'iconcina rossa con un numerino sull'icona di alerts, e quelle che non sono state lette hanno un puntino … togli source operator notice e togli when you are told … quando mi è stata mandata, a che ora, magari in maiuscoletto".
- **Do not:** put the alert settings or the alerts sent today back on Alerts.

## 2026-12-18 18:20

- **Files:** `08_Pitch/index.html`, `08_Pitch/01_pitch_evidence.md`, `08_Pitch/README.md`, `08_Pitch/media/loop-glance.mp4`, `08_Pitch/media/loop-disruption.mp4`, `08_Pitch/media/loop-book.mp4` (created)
- **Change:** The deck goes from 13 slides to 6: cover with Marco's name, context, one slide of pain points without naming the research, then one slide per solution (trip at a glance; when the trip breaks; book it all at once, marked "to decide") with a loop recorded from the prototype in place of the live pages and the quotes per feature; the evidence file maps each slide to its evidence.
- **Why:** Marco: "metti il mio nome nella copertina e poi fai una sola slide con i maggiori pain point senza nominare la ricerca … Non mettere le feature in una slide sola, ma partiamo dalle soluzioni in cui farei vedere le schermate dal prototipo … con dei micro loop di animazione … meno slide".
- **Do not:** put the pain points with their sources on the slides, or a slide per feature with its quotes; a slide per solution, with the prototype in motion.


## 2026-12-18 18:12

- **Files:** `06_Design/02_Style_Comparison/hairline.css`, `06_Design/02_Style_Comparison/design-system.html`, `06_Design/02_Style_Comparison/design-system.png`, `06_Design/02_Style_Comparison/nothing-components.html`, `06_Design/02_Style_Comparison/nothing-components-*.png` (16), `06_Design/02_Style_Comparison/font-weights.html`, `06_Design/02_Style_Comparison/README.md`
- **Change:** Hairline takes Hanken Grotesk Light 300 for text and buttons, Semibold 600 for the titles of the pages and of the cards, and drops the underline of links (at rest and on hover). The design system's Type section and the Hairline images are redone; `font-weights.html` shows Hairline (Hanken) next to Schibsted 400 and Inter 300, as the "weights now" column no longer applied. The prototype is unchanged.
- **Why:** Marco chose "Hanken Grotesk · Light 300" from the font comparison, and asked: "Togli l'underline sui testi cliccabili che non mi piace".
- **Do not:** underline links in the Hairline look.

## 2026-12-18 18:05

- **Files:** `06_Design/02_Style_Comparison/hairline.css`, `06_Design/02_Style_Comparison/nothing-components.html`, `06_Design/02_Style_Comparison/design-system.html`, `06_Design/02_Style_Comparison/design-system.png`, `06_Design/02_Style_Comparison/font-weights.html`, `06_Design/02_Style_Comparison/font-weights-*.png` (6 images), `06_Design/02_Style_Comparison/README.md`
- **Change:** Files created: the Hairline CSS moved into `hairline.css` (the comparison now loads it); a design system page with every component in Hairline on one page; a font comparison with lighter weights (titles of pages and trip cards Semibold 600, buttons and text light) in Schibsted Grotesk 400, Hanken Grotesk 300 and Inter 300. The prototype is not changed.
- **Why:** Marco: "Fai una pagina con tutti i componenti come fosse un design system, tutto nella stessa pagina"; "il font è sempre bold, fammi una pagina font comparison dove utilizzi anche altri tagli più leggeri"; "terrei con il font semibold il titolo delle pagine e delle card dei trip, ma su bottoni e testi userei qualcosa di light".

## 2026-12-18 18:00

- **Files:** `06_Design/02_Style_Comparison/nothing-components.html`, `06_Design/02_Style_Comparison/nothing-components-today.png`, `06_Design/02_Style_Comparison/nothing-components-today-results.png`, `06_Design/02_Style_Comparison/nothing-components-way.png`, `06_Design/02_Style_Comparison/README.md`
- **Change:** In Hairline, on the pages of Plan (Today and Way detail, `main.home`) fields and buttons have 20px corners: From and To, Next trip, Search destination, Back to search, Save to favourites, Options, Leave now, the button back to the position and the buttons of the drawer. Elsewhere they stay 4px. Screenshots of those pages retaken.
- **Why:** Marco: "In plan invece riporta la roundness degli elementi a 20 perché voglio gli input a 20 px e anche gli altri elementi stavano meglio".

## 2026-12-18 17:58

- **Files:** `06_Design/02_Style_Comparison/nothing-components.html`, `06_Design/02_Style_Comparison/nothing-components-*.png`, `06_Design/02_Style_Comparison/README.md`
- **Change:** In Hairline the white buttons have a flat white face: the gradient from white to light grey removed; the raised edges stay. Screenshots retaken.
- **Why:** Marco: "Togli il gradient ai bottoni bianchi".
- **Do not:** put a gradient back on the white buttons of Hairline.

## 2026-12-18 17:45

- **Files:** `06_Design/02_Style_Comparison/nothing-components.html`, `06_Design/02_Style_Comparison/nothing-components-*.png`, `06_Design/02_Style_Comparison/README.md`
- **Change:** In Hairline the cards (and the messages, lock-screen and live cards, with the same 16px padding) have 20px corners in place of 24px: the 4px of the buttons plus the padding, so that card and button corners are concentric. Screenshots retaken.
- **Why:** Marco: "diminuisci la roundness delle card in modo che siano equidistanti dal bottone".

## 2026-12-18 17:52

- **Files:** `08_Pitch/index.html`, `08_Pitch/01_pitch_evidence.md`, `08_Pitch/README.md` (created), `AGENTS.md`
- **Change:** New folder `08_Pitch/` with the pitch deck in plain HTML (13 slides, the prototype's style, the live prototype pages inside the feature slides) and the chain from the six chosen features (F-01, F-06, F-02, F-04 + F-10, F-11, F-03) back to touchpoints, notes and quotes, every quote checked against its note; a row for the folder in the layout table of `AGENTS.md`.
- **Why:** Marco: "Prepariamo una presentazione per fare il pitch dell'app: selezioniamo le features da mostrare e poi a ritroso ripercorriamo e recuperiamo le evidenze dalla ricerca"; for the course jury; "Fai un HTML per la presentazione come abbiamo fatto il prototipo".

## 2026-12-18 17:43

- **Files:** `06_Design/02_Style_Comparison/nothing-components.html`, `06_Design/02_Style_Comparison/nothing-components-*.png`, `06_Design/02_Style_Comparison/README.md`
- **Change:** In Hairline the buttons and the badges have 4px corners (were 8px and pills); the buttons are raised out of the card with a neumorphic edge (light top left, dark bottom right, tight to the button, a faint gradient), in place of the drop shadow; Leave now gets the hairline edge of the others. Screenshots retaken at device scale 2.
- **Why:** Marco: "Anzi fallo a 4 px e adatta anche i badge, aggiungiamo una leggera ombra neumorfica anche ai bottoni come se emergessero dalla card, non l'ombra che farebbe il bottone se fosse sospeso di pochi pixel sopra alla card".
- **Do not:** give the Hairline buttons a drop shadow, as if floating above the card.

## 2026-12-18 17:38

- **Files:** `06_Design/02_Style_Comparison/nothing-components.html`, `06_Design/02_Style_Comparison/nothing-components-*.png`, `06_Design/02_Style_Comparison/README.md`
- **Change:** In the Hairline column every button has 8px corners in place of the pill: buttons, the main button, Save to favourites, Options, Leave now, Back to search, Search destination, Next trip, the days, the chips, the filters of the means, the button back to the position. Fields stay pills. Screenshots retaken.
- **Why:** Marco: "Metti 8px a tutti i bottoni del nuovo stile", reason not stated.

## 2026-12-18 17:35

- **Files:** `06_Design/02_Style_Comparison/nothing-components.html`, `06_Design/02_Style_Comparison/nothing-components-*.png`, `06_Design/02_Style_Comparison/README.md`
- **Change:** The new style named "Hairline" (title, heading, third column, README). The corners of Save to favourites, Options and Leave now on the ways found measured and written in the README; screenshots retaken with the map drawn, plus Today with the ways found (`nothing-components-today-results.png`).
- **Why:** Marco: "In questo nuovo style, diamogli un nome, i bottoni dei results, Save, options e leave hanno la stessa roundness dei bottoni vecchio stile, credo fossero 8 px, ma verifica", reason not stated.

## 2026-12-18 17:29

- **Files:** `06_Design/02_Style_Comparison/nothing-components.html`, `06_Design/02_Style_Comparison/nothing-components-*.png` (15 images), `06_Design/02_Style_Comparison/README.md`
- **Change:** File created: a comparison that carries the Nothing card treatment (hairline edge, thin soft shadow, round corners, no heavy black lines) to buttons, fields, pills, notices, dialogs, the drawer and the bars, next to now and to the cards only; screenshots of the 15 reachable pages. The prototype is not changed.
- **Why:** Marco: "Ora prendi lo stile di card shadows nothing e applicalo anche agli altri componenti, sempre e solo in style comparison", reason not stated.

## 2026-12-17 00:22

- **Files:** `06_Design/02_Style_Comparison/card-shadows.html`, `06_Design/02_Style_Comparison/card-shadows-*.png`, `06_Design/02_Style_Comparison/README.md`
- **Change:** In the Nothing and Wavelogs columns, the heavy black line under the page title removed; screenshots retaken.
- **Why:** Marco: "Togli il filetto pesante sotto il titolo nelle nuove versioni", reason not stated.

## 2026-12-17 00:20

- **Files:** `06_Design/02_Style_Comparison/card-shadows.html`, `06_Design/02_Style_Comparison/card-shadows-*.png` (8 images), `06_Design/02_Style_Comparison/README.md`
- **Change:** File created: a comparison that changes only the cards of the prototype (no black band, 24px corners, a thin soft shadow as Nothing or Wavelogs), with screenshots of the eight reachable pages with cards. The prototype is not changed.
- **Why:** Marco: "Non cambiare il font le icone o altro, solamente il trattamento delle card con quella sottile ombra di Nothing e Wave", reason not stated.

## 2026-12-16 23:59

- **Files:** `06_Design/02_Style_Comparison/moodboard-new.html`, `06_Design/02_Style_Comparison/moodboard-new-*.png`, `06_Design/02_Style_Comparison/README.md`
- **Change:** The screenshots cover only the 15 pages reachable in the prototype; removed those of `index.html`, `connection.html` and `lockscreen.html`. Way detail, Save, Book, Edit trip, Run and Alternative taken with the parameters of a real link, so they show their content; the comparison page accepts a page with parameters.
- **Why:** Marco: "Fai solo le pagine raggiungibili nel prototipo attuale", reason not stated.

## 2026-12-16 23:50

- **Files:** `06_Design/02_Style_Comparison/moodboard-new.html`, `06_Design/02_Style_Comparison/moodboard-new-*.png` (18 images), `06_Design/02_Style_Comparison/README.md`
- **Change:** Screenshots of every page of the prototype in the five looks. Fixes to the looks: the home band no longer hides Next trip; Wavelogs' floating tab bar centred on Today; in the dark look, lock-screen cards, map panels and the state colours readable.
- **Why:** Marco: "Fai tutte le pagine", reason not stated.

## 2026-12-16 23:39

- **Files:** `06_Design/02_Style_Comparison/moodboard-new.html`, `06_Design/02_Style_Comparison/moodboard-new-trips.png`, `06_Design/02_Style_Comparison/moodboard-new-results.png`, `06_Design/02_Style_Comparison/moodboard-new-profile.png`, `06_Design/02_Style_Comparison/README.md`
- **Change:** File created: a comparison page with Trips, Ways found and Profile in the current look and four looks from the new moodboard (Nothing, Wavelogs, Neumorphism light and dark), CSS injected into frames; screenshots of it; README rows. The prototype is not changed.
- **Why:** Marco: "Fai dei test di stile da farmi vedere ispirandoti alle nuove immagini dentro a 06_Design/01_Moodboard/New", reason not stated.

## 2026-12-16 23:27

- **Files:** `05_Prototype/js/today.js`, `05_Prototype/Accessibility_report.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Accessibility Doubts 38 to 40 decided as recommended. 38 (b): the yellow alert of a broken leg is `role="alert"` and vibrates only when the problem happens; on opening the page with the trip already broken it is a section named by its title, now an `h2`. 39 and 40 (a): left as they are. SPEC-01 ("The test prototype") says so.
- **Why:** Marco: "segui i consigli dell'agente sui dubbi 38, 39 e 40".

## 2026-12-16 23:16

- **Files:** `05_Prototype/components/tab-bar.js`, `05_Prototype/css/style.css`, `05_Prototype/Accessibility_report.md`, `05_Prototype/test_prototype/version.json`
- **Change:** Eleventh accessibility pass on the changes of the day (A11Y-75 to A11Y-79): the Trips tab marked `aria-current="true"`, not `"page"`, on a trip opened from Trips; the tab labels kept inside their tabs with large text (`.tab-bar a > span { max-width: 100% }`); the yellow alert of a broken leg limited to the screen and scrolling inside with 200% text, its title under the icon and its buttons inside the card when narrow; the saved-trip rows put "See more" under the name with large text. Doubts 38 to 40 left to Marco (`role="alert"` at load, four tabs at 320px with large text, the alert on a short phone); A11Y-79 (main Trips page at 320px with 200% text) left open.
- **Why:** Marco asked for the accessibility of the prototype changes made today to be checked and fixed (WCAG 2.2 AA, instruction 54).

## 2026-12-16 23:00

- **Files:** `05_Prototype/js/today.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`, `06_Design/Style.md`
- **Change:** BL-04: on the trip under way, a leg that can no longer be made is shown by a yellow card under Back, as wide as the map, in place of the small white pill: a large triangle, what happened, "This part of your trip can't be made. Find another way now.", "Search for alternatives" and "See the trip"; announced to screen readers, and a vibration on a phone. SPEC-01 ("The test prototype") and `06_Design/Style.md` describe it.
- **Why:** Marco: "procedi con BL-04"; his note of session 1: the alert is too small, the tester does not read, it must be more evident.

## 2026-12-16 22:56

- **Files:** `05_Prototype/components/way-list.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** BL-01: a way fits the means ticked when its longest ride is by a means ticked for long distances and its other rides are by a means ticked or by local public transport (local bus, tram, underground), ticked or not; before, every means had to be ticked, so a bus to the station dropped every train way and left the car alone. SPEC-01, Start page, says so. The results page of the main prototype (`<way-results>`) is unchanged.
- **Why:** Marco: "procedi con BL-01"; his decision in the session 1 notes: the alternatives must not be car only, the app is built on public transport, the car is only a workaround.

## 2026-12-16 22:51

- **Files:** `05_Prototype/js/today.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** BL-03: changing the day or hour on the search of alternatives keeps `switch` and `exclude` in the address, so the ways found stay alternatives with "Switch to this for today", and the way picked no longer starts a new trip. SPEC-01, Start page, "When", says so.
- **Why:** Marco: "procedi con BL-03".

## 2026-12-16 22:43

- **Files:** `05_Prototype/components/way-list.js`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** In the search of alternatives, when no other way fits the means ticked, `<way-list>` says "No other way with the means ticked in Options. Do you want to see every way, by every means?" with "Show all ways", which shows every way found (public transport first, the car last) for that search only; the means of the profile are not changed. SPEC-01 ("The test prototype" and the `<way-list>` row) says so.
- **Why:** Marco: "In questo caso cerca sempre di avere delle alternative con mezzi e bus, se metti lo stato vuoto chiedi se vuole ampliare a tutte le alternative e cancellare i filtri".

## 2026-12-16 22:27

- **Files:** `05_Prototype/components/way-list.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** BL-02: in the search of alternatives, a broken car leg ("road closed", no run and no time) now leaves out every way that drives the same road, at any time; before, only a run or a departure time could match, so the same car came back. SPEC-01, "The test prototype", says what a problem on a car leg is and which ways replace it.
- **Why:** Marco: "procedi con il prossimo", the next NOW ticket of `07_Test/03_Backlog/01_backlog.md`.

## 2026-12-16 22:18

- **Files:** `05_Prototype/data/ui_text.js`, `05_Prototype/components/tab-bar.js`, `05_Prototype/components/saved-trips.js`, `05_Prototype/components/trip-save.js`, `05_Prototype/components/first-trip-cta.js`, `05_Prototype/js/common.js`, `05_Prototype/js/trips.js`, `05_Prototype/js/profile.js`, `05_Prototype/test_prototype/trips.html`, `05_Prototype/test_prototype/README.md`, `05_Prototype/components/README.md`, `05_Prototype/js/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-17_trips.md`
- **Change:** The tab of the map, until now "Trips", is named "Plan"; a new tab "Trips" (bookmark icon) opens the Trips page (PG-16). In the test prototype, Trips (new copy `trips.html`) lists the trips saved, as the saved trips of Profile; "Manage" in Profile opens it, "See more" opens the trip with `from=trips`, which keeps Trips marked and goes "← Back to Trips". "Search of Trips" becomes "search of Plan" in the specs and comments. The main prototype keeps its PG-16 content.
- **Why:** Marco, starting the backlog from BL-06 (the agent tapped Trips from a trip and nothing happened): rename the current Trips to something like Plan, and put the user's trips in a new section Trips, "al momento come in saved trips".

## 2026-12-15 09:46

- **Files:** `07_Test/03_Backlog/01_backlog.md`, `07_Test/03_Backlog/README.md`, `07_Test/README.md`, `Index.md`
- **Change:** File created: the backlog of session 1, one ticket per finding of the report (ID, title, evidence word for word, where, severity, effort, cycle), ordered by severity then effort, 5 tickets NOW, and a "Spec to update" section. The READMEs of the backlog and of `07_Test/` describe it; `Index.md` lists it in a new group `07_Test/03_Backlog`.
- **Why:** Marco's prompt: "turn the report into a backlog"; then "sì, aggiorna Index, README e CHANGELOG".

## 2026-12-14 21:37

- **Files:** `07_Test/02_report/01_report.md`
- **Change:** The video of the screen sharing added as a third source of evidence, by minute. New findings: the same broken car offered as its own alternative (#2), the switch lost on changing the time, which made the loop (#3), the trip saved with "Does not repeat" (#8). Rewritten: the car-only ways, now with their cause, the means ticked at registration without the local bus (#1); the stuck app, now the loop and the registration again (#9); what the tester closed twice, "More details" with the alert and "Search for alternatives" (#10). "Recent" places and the date become BOTH. Findings renumbered (24); Task 1 of the human now FAIL; the idea of the loop now CONFIRMED; the lists updated. The tester used a computer, not a phone.
- **Why:** Marco: "sì, aggiorna il report con il video".

## 2026-12-14 21:26

- **Files:** `.gitignore`, `07_Test/01_test/01_Human/README.md`
- **Change:** The video files of `07_Test/` (mp4, mov, m4v, webm) kept out of Git, as the Word files; the README of the session says so.
- **Why:** Marco is adding the video of the screen sharing of session 1; it likely shows the tester's name, and it is large.

## 2026-12-14 21:23

- **Files:** `07_Test/03_Backlog/README.md`, `07_Test/README.md`
- **Change:** The backlog folder described: the problems that came out of the test report, to be worked on.
- **Why:** Marco: "il backlog serve per i problemi emersi dal report".

## 2026-12-14 21:18

- **Files:** `07_Test/test/` → `07_Test/01_test/` (`session_01/` → `01_Human/`, `agent/` → `02_Agent/`), `07_Test/test/report/` → `07_Test/02_report/`, `07_Test/03_Backlog/README.md` (created); `07_Test/README.md`, `07_Test/01_test/README.md`, `07_Test/02_report/README.md`, `01_script.md`, `02_script_it.md`, `01_report.md`, `Index.md`
- **Change:** After Marco renamed the folders of `07_Test/`: the relative links of the scripts and the report fixed, the README rows and the Index groups renamed, `07_Test/README.md` rewritten for the three folders, a README for the empty `03_Backlog/` so that Git keeps it. The agent log and the transcript keep their text.
- **Why:** Marco: "ho rinominato le cartelle di test, fai un check e aggiorna i soliti file".

## 2026-12-14 21:15

- **Files:** `07_Test/test/report/01_report.md`
- **Change:** Finding 5 corrected: the tester closed the cancellation alert twice, not the way to the alternatives; it is now finding 7, outside the ideas of Marco's note ("Marco saw it and did not write it down"), and the other findings renumbered (old 6 → 5, old 7 → 6); the references in the lists updated, the disagreement on the way to the alternatives replaced.
- **Why:** Marco: "nella nota 5 il tuo commento è sbagliato, quel messaggio è relativo al 2, non ho scritto nulla a riguardo, mi sono dimenticato".

## 2026-12-14 21:11

- **Files:** `07_Test/test/03_session_01_notes.md` → `session_01/01_session_01_notes.md`, `04_session_01_transcript.md` → `session_01/02_session_01_transcript.md`, `05_report.md` → `report/01_report.md`; `07_Test/test/session_01/README.md`, `07_Test/test/report/README.md` (created), `07_Test/test/README.md`, `01_script.md`, `02_script_it.md`, `Index.md`
- **Change:** The files of the human session moved to `session_01/` and the report to `report/`, apart from the agent run (`agent/`); the scripts stay in `test/`. Each folder numbered from 01. Links, `related` entries, README rows and Index groups updated; READMEs for the two new folders. The Word transcript moved to `session_01/` on disk, still out of Git.
- **Why:** Marco: "dividi i file relativi al test con [the tester] e quelli fatti da te in due cartelle differenti, inoltre crea una cartella per il report". The folder is called `session_01`, without the tester's name, as the metadata schema allows no names of participants.

## 2026-12-14 21:10

- **Files:** `07_Test/test/script.md` → `01_script.md`, `script_it.md` → `02_script_it.md`, `session_01_notes.md` → `03_session_01_notes.md`, `session_01_transcript.md` → `04_session_01_transcript.md`, `report.md` → `05_report.md`, `07_Test/test/agent/log.md` → `agent/01_log.md`; `07_Test/test/README.md`, `07_Test/test/agent/README.md`, `Index.md`, `AGENTS.md`
- **Change:** The files of `07_Test/` numbered in the order they were created; every link, `related` entry, README row and Index line updated (the log of the agent run keeps the script path of its time). The report, created at 21:07, gets its README row and Index line. `AGENTS.md` records instruction 71.
- **Why:** Marco: "rinomina i file dentro 07_test in maniera cronologica in base alla creazione e poi aggiorna Index, README e CHANGELOG".

## 2026-12-14 21:05

- **Files:** `07_Test/test/session_01_notes.md`
- **Change:** Task 4 notes added: only car alternatives, the same problem at every switch in an endless loop, and Marco's decision that the alternatives must not be car only; his words added verbatim to the original notes.
- **Why:** Marco: "Aggiungi nelle mie note per il task 4".

## 2026-12-14 20:59

- **Files:** `07_Test/test/Chiamata con Belluz, Camilla (Bip Red - Sketchin).docx` (removed from Git, kept on disk), `.gitignore`
- **Change:** The Word transcript of session 1, committed by mistake in the rename of the notes, taken out of the repository; `.gitignore` excludes the Word files of `07_Test/`.
- **Why:** Agent's own fix: the file name and the text hold the tester's name, which the metadata schema keeps out of the project; it was staged by mistake with `git add -A 07_Test`.
- **Do not:** stage a whole folder of `07_Test/` with `git add -A`: raw files of the sessions may be in it.

## 2026-12-14 20:58

- **Files:** `07_Test/test/session_01_transcript.md`, `07_Test/test/session_01_notes.md`, `07_Test/test/README.md`
- **Change:** File created: the transcript of session 1, converted from Marco's Word file with pandoc; speakers renamed Moderator and Tester, the tester's name replaced by `[tester]`, the call title and the pictures left out, the rest verbatim. The notes link to it; README row added. The Word file is not committed.
- **Why:** Marco: "questo è il transcript dello stesso test tramutalo in md". The names were taken out by the agent, as the metadata schema allows no names of participants and the notes had just been renamed for the same reason.

## 2026-12-14 20:55

- **Files:** `07_Test/test/Test-belluz.md` → `07_Test/test/session_01_notes.md`, `07_Test/test/script.md`, `07_Test/test/script_it.md`, `07_Test/test/README.md`, `Index.md`
- **Change:** The notes of the first test session renamed; the links, `related` entries, README row and Index line updated.
- **Why:** The old name may have carried the tester's name, and the metadata schema allows no names of participants; Marco: "sì, rinominalo in session_01_notes.md".

## 2026-12-14 20:53

- **Files:** `07_Test/test/script.md`, `07_Test/test/script_it.md`, `07_Test/test/Test-belluz.md`, `07_Test/test/Test-belluz.txt` (removed), `07_Test/README.md`, `07_Test/test/README.md`, `07_Test/test/agent/README.md`, `Index.md`, `AGENTS.md`
- **Change:** File created: the user test script (`script.md`, created 19:09, link to the test prototype added 19:20) and its Italian version (`script_it.md`, 19:35). Marco's session notes converted from `Test-belluz.txt` to `Test-belluz.md`: metadata block, English translation, the Italian original kept verbatim; the .txt removed. READMEs created for `07_Test/`, `test/` and `agent/`. `Index.md` lists the files of `07_Test/`; `AGENTS.md` widens the Index to `07_Test/`, adds the folder to the layout table and records instruction 70. The scripts link to each other and to the notes.
- **Why:** Marco asked for a user test script in `07_Test/test/script.md`, then "inserisci il link dentro allo script", "fai una versione dello script in italiano in un altro file", "aggiorna Index, CHANGELOG e README" and "trasforma questo file in md"; the Index, CHANGELOG and READMEs had been left out at first because he asked to change only the script.

## 2026-12-14 20:31

- **Files:** `07_Test/test/agent/log.md`, `07_Test/test/agent/screenshots/`
- **Change:** File created: the log of an agent running the user test script as a tester, with six screenshots of the problems; the screenshots are shown inside the log, under the step they belong to.
- **Why:** Marco asked an agent to run the test script as a test user and write the log; then "metti gli screenshot dentro al log".

## 2026-12-14 19:12

- **Files:** `05_Prototype/components/trip-save.js`, `05_Prototype/js/common.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The dialogs of Delete this trip and Take the next <bus> also have Cancel on the left and the action on the right.
- **Why:** Marco: "sì, fai uguale anche per delete e take the next".

## 2026-12-14 19:11

- **Files:** `05_Prototype/components/confirm-choice.js`, `way-drawer.js`, `trip-save.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** In the dialogs of the switch and of the switch back, Cancel on the left and Switch on the right (`<confirm-choice>` option `yesRight`).
- **Why:** Marco: "nella modale per confermare lo switch metti switch a destra e cancel a sinistra".

## 2026-12-14 19:01

- **Files:** `05_Prototype/components/way-drawer.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "Switch to this for <day>" pinned at the bottom of the way drawer, above the tab bar.
- **Why:** Marco: "metti il bottone switch for today sticky sopra la bottom bar".

## 2026-12-14 18:58

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/js/today.js`, `05_Prototype/components/next-trip.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "On time" badge with a green dot under the trip pill (Next trip, Trip in progress, Back on the trip under way) when nothing is wrong, in place of the late or cancelled pill.
- **Why:** Marco: "quando siamo pre trip o durante la trip … e non ci sono problemi inserisci un badge On time con un pallino verde … al posto di quella cancelled o late".

## 2026-12-14 18:46

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/components/dest-search.js`, `05_Prototype/components/place-field.js`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The search suggestions add the real address search (Transitous geocoder): any city, address or stop, cities first, before the places preloaded for four cities; the point chosen is kept.
- **Why:** Marco: "non viene trovata Padova, ma mi manda in via padova a milano. puoi precaricare tutti gli indirizzi"; preloading every address is not possible, so the search asks the address service live (agent's choice).

## 2026-12-14 18:32

- **Files:** `05_Prototype/data/ui_text.js`
- **Change:** Empty Notifications of the test: "All clear. Nothing to report on your trips right now: if anything changes, you'll find it here."
- **Why:** Marco: "quando notifications è vuoto … metti un messaggino che dice everything is fine … scrivilo meglio, come fosse il copy di un'app realistica".

## 2026-12-14 18:32

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/components/way-legs.js`, `trip-live.js`, `way-list.js`, `next-trip.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/today.html`, `05_Prototype/test_prototype/today.html`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "Take the next <bus>" asks for confirmation and switches the trip to the next run of that bus (same way, times moved), then shows the trip of that day; no search. After End trip, Next trip says "Next week" for the trips to that place.
- **Why:** Marco: "se clicco take the next bus mi refreshi la pagina del dettaglio … chiedimi conferma, è come se fosse uno switch … automatico, senza dover cercare"; "dopo aver premuto … end trip … vedo sempre il pill. Facciamo che metti invece della data tipo next week".
- **Do not:** send "Take the next" to a list of results.

## 2026-12-14 18:29

- **Files:** `05_Prototype/js/profile.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Profile has "← Back" to the page it was opened from; Saved trips (the list) has no dark line under its title, as Profile.
- **Why:** Marco: "quando sono dentro profile, mettiamo un back per tornare dovunque ero"; "l'intestazione di save trips … come quella di your data, cioè senza filetti".

## 2026-12-14 18:25

- **Files:** `05_Prototype/components/trip-save.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** A saved trip opened again (Next trip, Saved trips) shows its details as a way found (card and legs), with the auto-start line, Start and Delete; name, date and repeat only on Save.
- **Why:** Marco: "la versione in cui gli posso mettere un nome opzionale, una data e il repeat è solo quando clicco su save trip. In tutte le altre occasioni … l'header … e sotto abbiamo le leg".
- **Do not:** show the name, date and repeat fields on a trip already saved.

## 2026-12-14 18:21

- **Files:** `05_Prototype/components/trip-notices.js` (created), `05_Prototype/components/tab-bar.js`, `trip-live.js`, `trip-save.js`, `way-legs.js`, `05_Prototype/components/README.md`, `05_Prototype/js/alerts.js`, `05_Prototype/js/common.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/test_prototype/alerts.html`, `README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Test prototype: when a leg is cancelled, a red dot on the Notifications bell; Notifications lists "On your trip to <destination>" with the leg cancelled, opening the trip of today scrolled to that leg; on the live card of that leg, the triangle on More details, with what happened, "Search for alternatives" and, for a bus, "Take the next".
- **Why:** Marco: "aggiungi uno rosso … sulla campanella delle notifiche … una notifica correlata alla trip … autoscroll … sulla leg che ha la notifica … sulla card della leg … l'iconcina con l'alert … more details … search for alternatives lo mettiamo direttamente lì dentro".

## 2026-12-14 18:18

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/components/way-legs.js`, `way-list.js`, `next-trip.js`, `trip-live.js`, `trip-save.js`, `way-drawer.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "Take the next <bus>" by a cancelled bus leg (only buses, only when a later run is found); End trip marks today's saved trip to that place as made, so Next trip shows its next day or nothing; the pills at the top of the map (Next trip, Back) centred on the profile icon.
- **Why:** Marco, after a test on the phone: "se è un autobus puoi anche dire … prendo il successivo … se c'è di mezzo un treno o un coach … non ha senso"; "l'icona del profilo e l'icona next trip sono disallineate"; after End trip "c'è ancora la stessa trip che ho appena fatto come next trip".

## 2026-12-14 18:14

- **Files:** `05_Prototype/components/way-list.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The search of alternatives leaves out every way that rides the cancelled leg (same run, or same service at the same departure), not only the way replaced.
- **Why:** Marco: bus 56 was cancelled and then offered among the alternatives; "se una leg viene cancellata, fa in modo di non propormela nei risultati delle alternative".

## 2026-12-14 18:09

- **Files:** `05_Prototype/components/way-drawer.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The results drawer has "← Back to search" above it, to the map with the search (not in the search of alternatives, which keeps "← Back to trip").
- **Why:** Marco: "nello screen dei risultati inserisci sopra al cassetto un bottone back, perché non c'è un altro modo per tornare alla pagina principale".

## 2026-12-14 18:06

- **Files:** `05_Prototype/components/update-banner.js`, `05_Prototype/components/README.md`, `05_Prototype/test_prototype/test.js`, `05_Prototype/test_prototype/README.md`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Test prototype: "Search for updates" and the version at the bottom of Profile (`<update-check>`); it and "Update" of the banner now ask the server again for every file of the test before loading the page again.
- **Why:** Marco: reloading the page on the phone did not update it; "inserisci dentro il profilo un bottone che si chiama Search for Updates, che triggera questo update".

## 2026-12-14 18:02

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/js/profile.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** On a real phone the map page is fixed to the screen and ends at the top of the tab bar (measured), the tab bar fixed at the bottom. Profile: no dark line under the title, twice the side margin before the first card.
- **Why:** Marco, on the phone: the search bar and the position button "sono coperti dalla bottom bar"; "fra la riga profile e il primo box … il doppio la stessa distanza che c'è dal bordo … togli via il filetto scuro sotto a profile".

## 2026-12-14 17:58

- **Files:** `05_Prototype/data/ui_text.js`, `05_Prototype/components/tab-bar.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** In the test prototype the Alerts tab is named "Notifications" (the main prototype keeps "Alerts").
- **Why:** Marco: "sì, chiamalo notifications".

## 2026-12-14 17:52

- **Files:** `05_Prototype/components/update-banner.js` (created), `05_Prototype/test_prototype/sw.js`, `version.json`, `alerts.html` (created), `05_Prototype/test_prototype/test.js`, `index.html`, `README.md`, `05_Prototype/components/tab-bar.js`, `05_Prototype/components/README.md`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Test prototype: tab bar with Trips and Alerts; the map page as tall as the phone's screen (profile, search, position always in sight); the app opens on the start page once registered; a banner "The app has been updated." with "Update" when a new version is out, keeping what was entered.
- **Why:** Marco, testing on the phone: "vorrei vedere notification comunque in basso", "facciamo sticky anche … search destination e il bottone per pinpointare", "il profilo deve essere accessibile"; "quando c'è un upgrade del codice … un banner … così non devo rifare tutto dall'inizio".

## 2026-12-14 17:45

- **Files:** `05_Prototype/components/install-app.js` (created), `05_Prototype/components/README.md`, `05_Prototype/data/ui_text.js`, `05_Prototype/test_prototype/test.js`, `05_Prototype/test_prototype/splash.html`, `05_Prototype/test_prototype/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The splash of the test prototype, opened in a phone's browser, asks at once to install the app: "Install" on Chrome for Android, the steps for the home screen on the iPhone.
- **Why:** Marco: "puoi far innescare l'installa app subito?"

## 2026-12-14 17:26

- **Files:** `05_Prototype/test_prototype/` (created: `manifest.webmanifest`, `icon-180.png`, `icon-192.png`, `icon-512.png`; edited: the seven pages, `README.md`), `04_Specifications/SPEC-01_foundation.md`
- **Change:** The test prototype is a web app: manifest (`standalone`, start at `index.html`), placeholder icon, the `*-web-app-capable` lines; added to the home screen it opens without the browser's bars.
- **Why:** Marco: "fai in modo che quando si clicca il link si apre … senza barre degli indirizzi, deve sembrare un'app".

## 2026-12-14 17:21

- **Files:** `05_Prototype/test_prototype/` (created: `index.html`, `test.js`, `README.md`, copies of `splash`, `welcome`, `today`, `way`, `save`, `profile`), `05_Prototype/js/common.js`, `05_Prototype/js/today.js`, `05_Prototype/components/account-entry.js`, `next-trip.js`, `profile-summary.js`, `tab-bar.js`, `trip-live.js`, `trip-save.js`, `way-drawer.js`, `way-list.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** A test prototype in its own folder, on the same code: splash first, empty login, registration without payment, search and Profile only, real ways with no fares or booking, a leg cancelled 10 seconds after the start with an alert, the switch to an alternative "for today", then the dot moving by itself to the arrival and End trip. Its storage is kept apart (`test:` keys).
- **Why:** Marco: "ora prepariamo lo scenario di test… sfrutta tutto il codice che abbiamo già usato… però vorrei che fosse in una cartella diversa… test prototype".

## 2026-12-14 17:06

- **Files:** `05_Prototype/components/trip-save.js`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "Switch back to original trip" asks first in a dialog (Switch back or Cancel).
- **Why:** Marco: "sì, metti la conferma anche per lo switch back".

## 2026-12-14 17:05

- **Files:** `05_Prototype/components/way-drawer.js`, `05_Prototype/components/trip-save.js`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "Switch to this for <day>" asks first in a dialog; the trip of a day switched to another way has "Switch back to original trip", which undoes the switch.
- **Why:** Marco: ask for confirmation before switching, and a way to undo the switch.

## 2026-12-14 17:03

- **Files:** `05_Prototype/components/next-trip.js`, `05_Prototype/components/trip-save.js`, `05_Prototype/components/way-chain.js`, `05_Prototype/components/way-legs.js`, `05_Prototype/components/way-list.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/js/common.js`, `05_Prototype/js/save.js`, `05_Prototype/html/save.html`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** A second pill under Next trip when a leg of that trip has a problem (Late, Cancelled), with a yellow triangle; it opens the trip of that day (`save.html?trip=&on=`): the card with a triangle by the leg, the problem under it, the legs one after the other, "Search for alternatives" by the leg (the results without that way); an alternative has "Switch to this for <day>", which makes it the way of that trip for that day. Late keeps "Start the trip", cancelled does not. The works line removed from the pill.
- **Why:** Marco: the trip pill had no note of the problem; a separate alert pill, a trip-of-the-day page with the alert by the leg, alternatives in a drawer as the results, switch for that day or keep the late one; a cancelled one only allows another.

## 2026-12-14 16:51

- **Files:** `05_Prototype/components/next-trip.js`, `05_Prototype/components/trip-save.js`, `05_Prototype/js/today.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The works warning under Next trip only in the scenario Late. A saved trip opened from Next trip has "← Back" to the map (kept through Start the trip and its "Back to trip details"); opened from Profile, "← Back to Saved trips".
- **Why:** Marco: no alert in On time, the alert in Late; Back must return to where the trip was opened from, the map or the saved trips.

## 2026-12-14 16:44

- **Files:** `05_Prototype/js/common.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The usual trip of the mock commuter (T1) is added once to the saved trips in the scenarios set up even when other trips are already saved (flag `commute.seeded`, cleared with the scenario Registration).
- **Why:** Marco saw nothing at the top: with a trip of his already saved, T1 had never been added, and his own trip was on a day gone by, so no next trip showed.

## 2026-12-14 16:43

- **Files:** `05_Prototype/components/next-trip.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The previous change reversed: the pill shows "Next trip · <day> · <name>" again, the first trip coming, and opens that trip (`save.html?trip=`); with no trip planned it shows nothing ("Saved trips (n)" removed).
- **Why:** Marco: he wants the next trip and, tapping it, the card of that one trip with its bus and train, not the results of a search; all the saved trips are in Profile. The previous request had been misread as replacing it with "Saved trips".
- **Do not:** show "Saved trips (n)" in the pill.

## 2026-12-14 16:39

- **Files:** `05_Prototype/components/next-trip.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The pill at the top of the map shows "Saved trips (n)", to the saved trips page, also when a trip is planned, in place of "Next trip · <day> · <name>"; the works ahead stay under it. "Trip in progress" on a travel day is unchanged.
- **Why:** Marco: "Mostra Saved Trips e non Next trip · Tue 24 Nov · Verona to Milan apartment".
- **Do not:** show "Next trip · <day> · <name>" in the pill.

## 2026-12-14 16:36

- **Files:** `05_Prototype/components/next-trip.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/components/trip-save.js`, `05_Prototype/js/common.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** On a day with no travel the pill is the next trip, never "Trip in progress". A trip saved from "Your position" keeps the address of the position (reverse geocoding) and its point, and starts from it. Once a destination is a favourite, the drawer shows the label "Already in favourites" instead of "Delete from favourites". The real ways found are kept in every scenario, so "Trip in progress" opens the trip under way and not the results.
- **Why:** Marco: next trip on a day with no travel; a saved trip must start from where it was saved, not from where he is; favourites are deleted from the addresses; Trip in progress must open the saved trip, not all the results.
- **Do not:** delete a favourite from the drawer; save "Your position" as the start of a trip.

## 2026-12-14 16:30

- **Files:** `05_Prototype/js/today.js`, `05_Prototype/js/common.js`, `05_Prototype/html/today.html`, `05_Prototype/components/today-trip.js` (moved to `05_Prototype/archive/components/today-trip.js`), `05_Prototype/archive/README.md`, `05_Prototype/components/README.md`, `05_Prototype/html/README.md`, `05_Prototype/js/README.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-04_todays-trip-at-a-glance.md`, `04_Specifications/SPEC-00_overview.md`
- **Change:** Trips (today.html) is the map with the search in every scenario, the travel days of the scenarios set up included; the page of the trip of today (`<today-trip>`) archived. In those scenarios the mock commuter's usual trip is saved once in the browser (T1, W1, every Tuesday and Wednesday), so that "Next trip" shows at the top. SPEC-04 marked as not in the prototype.
- **Why:** Marco: "Today's trip" no longer exists; Trips shows the map with Search destination and the next trip planned at the top.
- **Do not:** bring back the page of the trip of today on Trips.

## 2026-12-14 16:25

- **Files:** `05_Prototype/components/trip-live.js`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** On arrival (within 50 m of the end of the last leg, or after it), "You have arrived" and "End trip", which ends the trip under way and goes back to the search. The legs follow the position in order: never back, a later leg only when clearly nearer than the leg under way.
- **Why:** Marco: an End trip on arriving; a place passed twice must count first for the earlier leg, then for the later one, not the other way.
- **Do not:** pick the leg under way as simply the nearest one.

## 2026-12-14 15:57

- **Files:** `05_Prototype/components/trip-live.js`, `05_Prototype/components/home-map.js`, `05_Prototype/components/way-chain.js`, `05_Prototype/components/trip-save.js`, `05_Prototype/js/today.js`, `05_Prototype/js/common.js`, `05_Prototype/data/operators.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/save.html`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Trip under way: the leg nearest to the real position becomes the leg under way, those before done; "More details" only on legs with stops, listing the leg's stops (kept from the timetable) in a card that grows upwards and scrolls, then "Less details"; the map zooms on the leg in sight. Line badges: ATM bus with its number alone, underground "M2", other ATM services with the mark "ATM". "Back to search" not underlined. Saved trip with a day or repeat: "The trip will start automatically on <day>" above Start; Delete asked in a dialog.
- **Why:** Marco: legs that complete themselves with the position; stops in More details; the "M" before the bus 56 confuses; zoom on the leg swiped to; a planned trip says when it starts; delete confirmed first.

## 2026-12-14 15:28

- **Files:** `05_Prototype/js/today.js`, `05_Prototype/js/common.js`, `05_Prototype/components/next-trip.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/components/trip-save.js`, `05_Prototype/components/trip-book.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The live trip has a Back at the top left: "Back to trip details" to where it was started (the saved trip, or Way detail), or "Back to search". A trip started is kept as under way (`commute.active`); Today stays on the search and shows "Trip in progress · <destination>" at the top of the map, which opens it. "Saved trips (n)" there opens the saved trips page.
- **Why:** Marco: once a trip started he could do nothing else; the app should open on the search, with a notice of the trip under way to enter it, and a Back from the trip to where he came from.

## 2026-12-14 15:17

- **Files:** `05_Prototype/components/saved-trips.js`, `05_Prototype/components/trip-save.js`, `05_Prototype/js/common.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Saved trips list: the name, "From <start> to <destination>" under it, and "See more" with an eye on the right; no day and no Delete. A saved trip's page: no Save; "Start the trip" as the main button, then "Delete this trip", secondary in red with a bin; changes to it kept as they are made.
- **Why:** Marco: a name chosen may not say where the trip goes; a saved trip cannot be saved again, so Delete takes the place of Save.
- **Do not:** show Save on a trip already saved; put Delete or the day in the list of saved trips.

## 2026-12-14 15:13

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/components/app-bar.js`, `05_Prototype/components/trip-save.js`, `05_Prototype/components/trip-book.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`, `06_Design/Style.md`
- **Change:** The profile icon has no ring, border, shadow or disc around it (`Proto.avatar`); with a first and last name entered, their initials in a dark disc in its place. The outline of the current page on it removed.
- **Why:** Marco: no double circles around the profile icon, only the icon; with name and surname, their initials.
- **Do not:** put a circle, border or outline around the profile icon.

## 2026-12-14 15:09

- **Files:** `05_Prototype/components/trip-save.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/components/saved-trips.js`, `05_Prototype/components/profile-summary.js`, `05_Prototype/components/account-entry.js`, `05_Prototype/components/payment-method.js`, `05_Prototype/components/way-actions.js`, `05_Prototype/js/profile.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `05_Prototype/js/README.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`
- **Change:** Save a trip goes back to the way with the banner "Trip saved", and "Save to your trips" there becomes "Delete from saved trips". Profile: saved trips and favourite addresses as counts, with "Manage" (the saved trips on `profile.html?show=trips`); "Manage" in place of "Change"; no intro and no prototype note; cards renamed (Your data, Means of transport with getting around on the same page, Notifications, Payment method); Position managed with a "Share position" switch and "Save". The status notices "Trip saved" in Profile, "Added" after a payment method and "Trip of today" after "Take this way today" removed.
- **Why:** Marco: stay on the trip after saving it, with a banner; no more notices with the yellow line, only what the elements of the interface do; a simpler Profile.
- **Do not:** open the saved trips in Profile after saving a trip; bring back the yellow-line confirmation notices.

## 2026-12-14 14:42

- **Files:** `05_Prototype/components/phone-keyboard.js`, `05_Prototype/css/style.css`, `05_Prototype/js/common.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The drawn keyboard covers the page and its sticky bottom bar instead of pushing it up (no room taken in the phone frame); a new key (icon `keyboard-close`) in the bottom row hides it by taking the focus off the field.
- **Why:** Marco: when the fake keyboard comes up in Chrome it must cover the sticky part, not move it up, and it needs an element that hides it.

## 2026-12-14 14:40

- **Files:** `05_Prototype/components/tab-bar.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The tab of the section already open does nothing also on the pages reached from it (Trips on a way opened from the results); the link of Trips back to the results (`?dest=`) removed.
- **Why:** Marco: if he taps Trips while already in Trips, nothing must happen; the results are reached with "Back to results".
- **Do not:** make Trips in the bottom bar go back to the results.

## 2026-12-14 14:38

- **Files:** `05_Prototype/components/tab-bar.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The tab of the section already open no longer reloads the page (the tap does nothing), so a search on Trips is kept; Trips from a way opened from the results goes back to those results (`?dest=`).
- **Why:** Marco: on Trips, while searching, tapping Trips in the bottom bar refreshed the page.

## 2026-12-14 14:29

- **Files:** `AGENTS.md`
- **Change:** New standing instruction 69: after every change, commit and push to GitHub; instruction 49 (commit, do not push) marked as replaced.
- **Why:** Marco: "Sì committa e pusha", so that the prototype on GitHub Pages is always up to date without pushing from his PC.
- **Do not:** leave commits unpushed at the end of a change.

## 2026-12-14 14:26

- **Files:** `05_Prototype/js/common.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The real search looks a favourite address up by its address, not by its name, for From and To; the places and the results are kept by the address searched (`commute.places2`), so that a place found wrong before is not reused.
- **Why:** Marco tested From "Home" (Via Isarco 35, Verona) to Milan and got a way from Scotland: the geocoder had searched the word "Home".

## 2026-12-14 00:56

- **Files:** `05_Prototype/archive/` (created, with its `README.md`: the set-up, `missing-setup`, the five single-ticket components restored from Git; claims and fare advice moved there from `html/`, `js/`, `components/`, `data/`), `05_Prototype/components/app-bar.js`, `05_Prototype/css/style.css`, `05_Prototype/js/tickets.js`, `05_Prototype/js/alerts.js`, `05_Prototype/data/screens.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/notifications.js`, `05_Prototype/README.md` and the READMEs of `components/`, `data/`, `html/`, `js/`, `AGENTS.md`, `04_Specifications/SPEC-00_overview.md`, `SPEC-01_foundation.md`, `SPEC-11_the-fare-that-fits-the-days.md`, `SPEC-12_compensation-from-the-trip.md`
- **Change:** The pages and components removed are kept in an archive folder instead of deleted; claims and the fare advice moved there too. The header of every page keeps only the profile icon: no logo "Commute" and no day (the splash keeps its logo). No subtitle on Tickets and Alerts.
- **Why:** Marco: keep them in an Archive folder, "si sa mai che le riutilizzeremo"; move claims and the fare advice too; remove the Commute logo and the date from the header of every page but the splash; remove the subtitle of Tickets and Alerts.

## 2026-12-14 00:50

- **Files:** `05_Prototype/html/setup.html`, `05_Prototype/js/setup.js`, `05_Prototype/components/setup-flow.js`, `05_Prototype/components/missing-setup.js` (deleted), `05_Prototype/components/first-trip-cta.js`, `05_Prototype/components/profile-summary.js`, `05_Prototype/components/way-actions.js`, `05_Prototype/components/fare-advice.js`, `05_Prototype/components/payment-method.js`, `05_Prototype/components/door-list.js`, `05_Prototype/components/trip-repeat.js`, `05_Prototype/js/alerts.js`, `05_Prototype/js/trips.js`, `05_Prototype/html/alerts.html`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/screens.js`, `05_Prototype/data/profile.js`, `modes.js`, `places.js`, `payments.js`, `operators.js`, `ways.js`, `05_Prototype/components/README.md`, `05_Prototype/html/README.md`, `05_Prototype/js/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-03_alerts-on-the-usual-trip.md`, `04_Specifications/SPEC-04_todays-trip-at-a-glance.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `04_Specifications/SPEC-17_trips.md`, `AGENTS.md`
- **Change:** The set-up removed: its page (PG-15), flow and "Missing … Set it up" prompts deleted. "No trip saved yet" with "Search a destination" in place of a missing trip (Alerts, Run, Connection, Trips); "Add a trip" opens the search; "Save to your trips" on the old Way detail opens Save a trip; own rules shown on Profile from the data, not changed; the fare advice has no link to change how often. SPEC-01 Initial set-up rewritten as removed, with where each of its elements is entered now; the other specifications follow. AGENTS.md instruction 67.
- **Why:** Marco: "la sezione set it up eliminiamola, perché ormai basta il flusso": search a route and save it; "non ne voglio creare uno in un altro modo".
- **Do not:** bring back the set-up, "Set it up" links or any other way to create a trip than searching and saving.

## 2026-12-14 00:46

- **Files:** `05_Prototype/js/tickets.js`, `05_Prototype/html/tickets.html`, `05_Prototype/data/tickets.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/screens.js`, `05_Prototype/css/style.css`, `05_Prototype/components/booked-tickets.js`, `05_Prototype/components/ticket-list.js`, `ticket-card.js`, `ticket-move.js`, `ticket-entry.js`, `ticket-show.js` (deleted), `05_Prototype/components/README.md`, `05_Prototype/data/README.md`, `05_Prototype/html/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-10_tickets-that-work-when-needed.md`, `04_Specifications/SPEC-11_the-fare-that-fits-the-days.md`, `04_Specifications/SPEC-12_compensation-from-the-trip.md`, `04_Specifications/01_Open_Questions/OQ-24_moving-a-ticket-with-no-signal.md`
- **Change:** Tickets shows only the trips with tickets (To Milan, To Venice, and those booked here). Removed: the old ticket boxes and moving a ticket, adding a ticket bought elsewhere, "Find a way and book it as one journey", the link to compensation, the fare that fits the days and "Missing: usual trip". The five ticket components and the single tickets of `tickets.js` deleted; SPEC-10 rules, components, datasets and criteria rewritten; SPEC-11 and SPEC-12 lose their place on Tickets; OQ-24 notes moving is dropped.
- **Why:** Marco: moving tickets is too complicated; leave only the tickets to see; remove the old boxes, "find a way and book it", "compensation for late trips", "add ticket" and "Missing usual trip, set it up".
- **Do not:** bring back moving or entering tickets, or the fare advice and the claims link on Tickets.

## 2026-12-14 00:44

- **Files:** `05_Prototype/components/repeat-pick.js` (created), `05_Prototype/components/trip-save.js`, `05_Prototype/js/common.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/html/save.html`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Save to your trips: From (the start typed, or "Your position") and To under the title, in place of "To <place>. Saved trips are in your profile."; a "Date" field with its calendar right under the name, the day of the search to start; the checkbox "Plan this trip" and its radios replaced by "Repeat", a field "Does not repeat ⌄" with a menu (every day, week, month, year, Custom…) and a Custom dialog (start, daily/weekly/monthly/yearly, every 1–12, weekdays, end never or on a day, a sentence that says it, Cancel and Save), as in Microsoft Teams. New repeat `{kind: "rule"}` understood by the next day of a trip and its words.
- **Why:** Marco: put From and To with the right address, drop the sentence about the profile, the date under the name with a calendar (from Leave now), and a chevron as in Teams in place of the checkbox, with the custom repeat in a dialog like his screenshot.
- **Do not:** bring back the checkbox "Plan this trip" or "Just once" on Save a trip.

## 2026-12-14 00:38

- **Files:** `05_Prototype/components/booked-tickets.js`, `05_Prototype/components/trip-book.js`, `05_Prototype/js/tickets.js`, `05_Prototype/data/tickets.js`, `05_Prototype/data/operators.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `05_Prototype/data/README.md`, `05_Prototype/html/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Tickets opens on "Your trips": one card per trip with tickets (day, destination, from → to, means, number of tickets and total), two trips planned in the mock data (Verona – Milan on Thu 19 Nov, Turin – Venice on Tue 24 Nov) plus those booked here. A card opens the trip (`?trip=`; a single trip opens at once): one card per leg with its ticket and price (the bus to the station, the train, the local transport at the destination); a leg's card opens its QR code big. "See your tickets" after booking opens that trip.
- **Why:** Marco: in Tickets see the trips being made, with date, destination and number of tickets; a trip opens the single tickets of each leg with their price; a ticket opens its QR code; with only one trip, its detail at once. He had asked for it before.
- **Do not:** go back to one flat list "Booked here" with every leg of every trip.

## 2026-12-14 00:38

- **Files:** `05_Prototype/js/common.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The real position is asked to the browser once, then kept in this browser (`commute.here` moved from sessionStorage to localStorage, cleared on entering the scenario Registration); later pages use it and refresh it only in silence when the permission is already granted.
- **Why:** Marco: the browser kept asking whether to share the position; once must be enough.
- **Do not:** ask the browser for the position at every page.

## 2026-12-14 00:34

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/js/way.js`, `05_Prototype/js/today.js`, `05_Prototype/html/way.html`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Way detail opened from the results keeps From and To at the top (`<trip-ends>`): To opens the search on the results again, a new From finds the ways again. A leg shape from Transitous that strays far from its two stops (a Milan tram whose data put a point at latitude 0) is dropped and the leg drawn straight, also for the ways already kept in the browser.
- **Why:** Marco: keep To and From at the top after choosing a result, as on the results page; a Milan–Verona way drew a line to the middle of the Gulf of Guinea.

## 2026-12-14 00:31

- **Files:** `05_Prototype/components/way-list.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The chain of means beside the times and length of each way card shows the means only, no walks; the walks stay in the timeline under it.
- **Why:** Marco: "subito di fianco all'orario e alla durata metti solamente i mezzi, senza mettere tutti quanti i momenti a piedi"; keep the walks only in the timeline.

## 2026-12-14 00:26

- **Files:** `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-10_tickets-that-work-when-needed.md`, `05_Prototype/components/README.md`, `05_Prototype/components/account-entry.js`, `05_Prototype/components/payment-method.js`, `05_Prototype/components/setup-flow.js`, `05_Prototype/components/trip-book.js`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/data/legal.js`, `05_Prototype/data/payments.js`, `05_Prototype/data/screens.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/README.md`, `05_Prototype/html/welcome.html`, `05_Prototype/js/book.js`, `05_Prototype/js/welcome.js`
- **Change:** "A way to pay" renamed "Payment method" everywhere in the prototype and the specifications: the step of the registration and its stepper, the texts of booking and of the set-up ("Add a payment method in Profile", "Payment methods you hold"), the comments, the READMEs, SPEC-00, SPEC-01, SPEC-10. History files (CHANGELOG, accessibility report) left as they were.
- **Why:** Marco: change "a way to pay" to "payment method" everywhere.

## 2026-12-14 00:24

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/components/way-list.js`, `05_Prototype/components/home-map.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/instructions/Prototype_Instructions.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Outside the data scenarios the ways found are real: public transport from Transitous (real lines, operators, times, stops and shapes) and the car from OSRM, for the start and destination entered, at the time chosen; places geocoded by Transitous; kept in this browser so that detail, live trip and saving work; no price, so no booking. A ride inside a city now fits the short-distance means. The data scenarios keep the mock ways.
- **Why:** Marco: the results must depend on the From and To the tester enters (a trip between two places in Milan always said two hours).
- **Do not:** show the mock Verona–Milan ways for a From and To entered by a tester.

## 2026-12-14 00:17

- **Files:** `05_Prototype/components/way-list.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Under the timeline of each way found, when it runs past the card, a small grey "Swipe to explore the timeline ›", hidden once the timeline is moved.
- **Why:** Marco: on the timeline of the results, a small line inviting to explore it.

## 2026-12-14 00:16

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/components/home-map.js`, `05_Prototype/instructions/Prototype_Instructions.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The ways drawn from a real or typed start, or to a destination the mock ways do not reach, now follow the roads, found by OSRM's public router on OpenStreetMap (kept for the visit in sessionStorage), in place of the made-up arcs; the mock Verona–Milan way still follows its railway.
- **Why:** Marco: the routes looked made up; make them realistic, following the map, not unrealistic curves.
- **Do not:** draw arcs or other made-up shapes for a way.

## 2026-12-14 00:14

- **Files:** `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The drawer without a start now says "If you need directions, share your position or search for a starting point in the field above." (and the refusal message points to the same field); "Reset to now" in the When dialog sits in the middle, as wide as the dialog.
- **Why:** Marco: a message like "if you need indications share your position or search for a starting point in the field above"; Reset to now in the middle.

## 2026-12-14 00:12

- **Files:** `05_Prototype/components/when-pick.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The dialog of "Leave now" redone on Marco's screenshots of a map app: tabs Leave and Arrive, hour and minute wheels that snap (spin buttons for the keyboard), the day with ‹ and › (Today, Tomorrow, then the date), "Reset to now", Cancel and Set side by side. Leaving today at the time of now counts as "Leave now". The radios and the date and time fields removed.
- **Why:** Marco: clicking Leave now must open a dialog like the ones attached.

## 2026-12-14 00:10

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/js/today.js`, `05_Prototype/components/trip-ends.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/components/home-map.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Without the tester's position and with nothing in From, the start is asked: From empty, the drawer shows "Where do you start from?" with "Use my position" (asks the browser again; on refusal, points to From) in place of the ways; the map shows the destination alone, no blue dot in Verona. A place chosen in From is kept for the visit and the way is drawn from it. Fixed the map keeping a padding that stopped it from fitting the way.
- **Why:** Marco: if the position was not shared, ask for it again or ask for the starting place, otherwise the way cannot be made.
- **Do not:** start the tester from Verona when their position is unknown.

## 2026-12-14 00:03

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/js/today.js`, `05_Prototype/js/way.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The way on the map always ends at the destination chosen, so the map moves there: up to that stop along the railway when the mock way stops there, else an arc from the start of the mock way (or from the real position) to the destination's station or city centre. Before, without a real position, the map always showed the mock Verona–Milan way.
- **Why:** Marco: after choosing the destination in Search destination, the map should move to the destination.

## 2026-12-13 23:55

- **Files:** `05_Prototype/components/home-map.js`, `05_Prototype/data/map.js`, `05_Prototype/data/map_style.js` (created), `05_Prototype/data/map_glyphs.js` (created), `05_Prototype/assets/vendor/maplibre-gl/` (created), `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/html/today.html`, `05_Prototype/html/way.html`, `05_Prototype/assets/README.md`, `05_Prototype/data/README.md`, `05_Prototype/components/README.md`, `05_Prototype/instructions/Prototype_Instructions.md`, `04_Specifications/SPEC-01_foundation.md`, `06_Design/Style.md`
- **Change:** The map is now a vector map drawn by MapLibre GL JS 5.24.1 (the prototype's first library, in `assets/vendor/`) from OpenFreeMap's Positron tiles, with its labels in Schibsted Grotesk (glyphs made from the font with fontTools and fontnik, in `data/map_glyphs.js`); Esri's image tiles and the tint removed. The credit moved behind a small "ⓘ" at the bottom left.
- **Why:** Marco: the map in the same font as the app (he chose the vector map among the options); hide the copyright, which OpenStreetMap's licence does not allow removing.
- **Do not:** go back to image tiles, whose labels cannot take the font of the app.

## 2026-12-13 23:49

- **Files:** `05_Prototype/components/trip-live.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The trip started: the leg cards sit straight on the map (no white drawer around them), with a shadow, above the credit of the map; the two big arrows replaced by small dots, one per leg, the leg in sight longer and black, each dot a 24px button that shows its leg.
- **Why:** Marco: the carousel of the legs not in a drawer but its cards on the map; no big arrows, small dots as many as the cards, the leg being seen highlighted.
- **Do not:** bring back the drawer around the cards or the big arrows.

## 2026-12-13 23:35

- **Files:** `05_Prototype/components/when-pick.js` (created), `05_Prototype/components/trip-ends.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/components/home-map.js`, `05_Prototype/js/common.js`, `05_Prototype/js/today.js`, `05_Prototype/js/way.js`, `05_Prototype/data/map.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/html/today.html`, `05_Prototype/html/way.html`, `05_Prototype/components/README.md`, `05_Prototype/data/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "Leave now ▾" moved from under From and To into the drawer, right above the results (new `<when-pick>`). From and To lose their white box: dots and fields straight on the map, the fields with a light shadow. With the tester's real position, the way on the map goes from there to the destination (an arc; the destination on its station or in the middle of its city, `map.cities`), on Today, Way detail and the trip started; the legs stay the mock ones.
- **Why:** Marco: Leave now near the results, the top as clean as possible with only dots and fields; draw from the user's real position to the destination, not from Verona, since the tester may not be in Verona.
- **Do not:** put the box back around From and To, or Leave now under them.

## 2026-12-13 23:29

- **Files:** `05_Prototype/components/phone-keyboard.js`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The drawn phone keyboard shows only on a desktop browser: on a touch screen with no hover (a real phone or tablet, and the browser's phone emulation) it is not drawn, and the system keyboard comes up, on the PIN screen too.
- **Why:** Marco: on mobile the system keyboard really comes up, so the fake one on the PIN screen goes; the fake keyboard only on a desktop browser.
- **Do not:** draw the keyboard on a real phone again.

## 2026-12-13 19:47

- **Files:** `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** On the splash, "Create an account" and "Log in" are pinned to the bottom (sticky, as the bottom bar of the registration), and the page is as tall as the screen actually visible on a phone (`100dvh`, with `100vh` as fallback), so they are seen without scrolling; the `min-height: 70vh` of the splash removed.
- **Why:** Marco: login and create an account at the start sticky at the bottom, with no need to scroll.

## 2026-12-13 19:45

- **Files:** `05_Prototype/components/next-trip.js`, `05_Prototype/css/style.css`, `05_Prototype/Accessibility_report.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Marco's answers to the accessibility Doubts 35 to 37: finished legs stay unfaded (35a); the "Next trip" pill wraps on as many lines as it needs, never cut, the icon beside its first words (36b, A11Y-71 fixed); the month day chips stay seven a row (37a, A11Y-73 accepted).
- **Why:** Marco: "1 si, 2 si, 3 7 per riga".

## 2026-12-13 19:42

- **Files:** `05_Prototype/Accessibility_report.md`, `05_Prototype/css/style.css`, `05_Prototype/components/trip-repeat.js`, `05_Prototype/components/trip-live.js`
- **Change:** Accessibility pass on the parts added on 2026-12-13 (A11Y-68 to A11Y-74): finished legs of the live view no longer faded (contrast), the errors of the day and month choices focused and tied to their field, the QR row of Tickets wraps at 320px with large text, the Next trip pill with works no longer cuts its text, the row of leg cards a named group. Doubts 35 to 37 for Marco.
- **Why:** Marco asked to run the accessibility agent on the new components.

## 2026-12-13 19:41

- **Files:** `05_Prototype/components/payment-method.js`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The card of the step "A way to pay" (and of the set-up) starts empty, with placeholders; Proceed or Save checks the name, the number (13 to 19 digits), the expiry (MM/YY) and the security code (3 or 4 digits), each error under its field; Skip still goes on without.
- **Why:** Marco: "Metti payment method e lascialo vuoto e fallo compilare all'utente se vuole".
- **Do not:** prefill the card with the test number again.

## 2026-12-13 19:40

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/css/style.css`, `06_Design/Style.md`, `AGENTS.md`
- **Change:** The focus ring shows only when the keyboard is used: `common.js` sets `<html data-input>` to "pointer" on a tap or click and to "keyboard" on Tab, the arrows, Escape, Enter, Space; the style hides the ring on "pointer", on fields and chips too. AGENTS rule 68.
- **Why:** Marco: the focus showed on the fields even with no keyboard input; take it away when the keyboard is not used.

## 2026-12-13 19:36

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/components/account-entry.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/components/home-map.js`, `04_Specifications/SPEC-01_foundation.md`, `AGENTS.md`
- **Change:** The scenario Registration clears what was stored only on entering it (a new tab, or coming from another scenario), no longer at every page; a scenario asked for by a link (after registering "none", on logging in the mock commuter) now wins over the one of the page. The steps of the registration are kept as a draft for the visit (no PIN), so a page opened again finds them. Favourite addresses saved on Today are kept even with no registration. With the position allowed at registration, the browser is asked for the real position and the map is centred on it, kept for the visit only (`05_Prototype/components/home-map.js`). AGENTS rule 67, updating 61.
- **Why:** Marco: remember the choices of a user testing the app, from one screen of the registration to the next, and the addresses and trips saved; with the position allowed, use the real position for that test session only, so the map is not on Verona.

## 2026-12-13 19:27

- **Files:** `05_Prototype/components/trip-book.js`, `05_Prototype/components/booked-tickets.js`, `05_Prototype/components/qr-code.js`, `05_Prototype/html/book.html`, `05_Prototype/js/book.js` (created), `05_Prototype/components/next-trip.js`, `05_Prototype/components/tab-bar.js`, `05_Prototype/components/trip-ends.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/components/way-list.js`, `05_Prototype/js/common.js`, `05_Prototype/js/today.js`, `05_Prototype/js/tickets.js`, `05_Prototype/html/tickets.html`, `05_Prototype/data/ways.js`, `05_Prototype/data/operators.js`, `05_Prototype/data/screens.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `05_Prototype/html/README.md`, `05_Prototype/data/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "Book for <price>" opens Book a trip (PG-24): each leg with its estimated price and what it gives, total, way to pay, "Confirm and pay", then "Booked". Tickets shows the trips booked first: a QR code per leg, big in one tap; for BlaBlaCar the confirmation and "Open in BlaBlaCar". The tab bar is Trips, Tickets, Alerts (Today and Trips in one). "Next trip" says "Line works from Mon 30 Nov" when its way takes the railway with works. The day and hour chosen move the ways (leave after, arrive by; only the car at night). Legs of ways.js get `fare`, `ticket`, `item`.
- **Why:** Marco: carry out what was left: the booking recap and confirmation, tickets with QR codes, Today and Trips merged in the tab bar, warnings in the banner, results that follow the date and time, and the accessibility check.
- **Do not:** bring back the yes/no confirmation in place of the booking page, or Today and Trips as two tabs.

## 2026-12-13 18:51

- **Files:** `05_Prototype/components/trip-live.js`, `05_Prototype/components/trip-save.js`, `05_Prototype/components/saved-trips.js`, `05_Prototype/components/next-trip.js` (created), `05_Prototype/html/save.html`, `05_Prototype/js/save.js` (created), `05_Prototype/components/trip-ends.js`, `05_Prototype/components/trip-repeat.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/components/home-map.js`, `05_Prototype/js/common.js`, `05_Prototype/js/today.js`, `05_Prototype/js/profile.js`, `05_Prototype/html/today.html`, `05_Prototype/html/profile.html`, `05_Prototype/data/ways.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/screens.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `05_Prototype/html/README.md`, `05_Prototype/data/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "Leave now ▾" under From and To (leave at, arrive by, day and time). Start the trip opens at once a live view: legs as cards to swipe above the tab bar from the leg where the commuter is, "More details" with stops and times, "You have arrived" at the end. Save to your trips is a page of its own (PG-23): the way as a result, an optional name, an optional day or repeat (set days, 1–7 days a week, days of the month on a calendar), Save; a saved trip opens there with Delete and Start. Saved trips and the history of trips started and not saved in Profile; "Next trip · day · name" or "Saved trips (n)" at the top of the map. Kept in this browser.
- **Why:** Marco: change the date and time of the results; start with no question into a live view; no "End trip", delete a trip by opening it; save with no set-up steps, a name and a frequency only if wanted; a day gone by leaves the trip with no day; unsaved trips kept in a history; saved trips in Profile for now, the next one at the top of the map.
- **Do not:** bring back the confirmation before starting, "Trip of today", "End trip", or the set-up steps and Skip when saving a trip.

## 2026-12-13 18:05

- **Files:** `05_Prototype/components/way-drawer.js`, `05_Prototype/components/way-list.js`, `05_Prototype/components/way-legs.js`, `05_Prototype/js/way.js`, `05_Prototype/html/way.html`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/components/README.md`, `05_Prototype/html/README.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-09_times-that-can-be-kept.md`, `06_Design/Style.md`
- **Change:** Options of the drawer: Close at the top, two titles only, every means ticked to start, no "On foot", "Update results". A clearer line between the ways. Way detail opened from Today made as Today: map with the way, drawer with "Back to results" on its edge, the card of the way, the way step by step as in Google Maps (dots and lines, walking and waiting between rides, a pin at the door), then Start the trip, Save to your trips, Book; no band, title, sketch map or box of facts.
- **Why:** Marco's review of Options and of the detail of a way: the result opens as if the card expanded, with the walking pieces as in Google Maps, and the actions at the bottom.
- **Do not:** bring back the hints under the titles of Options, "On foot" among them, or "Back to the ways".

## 2026-12-13 17:51

- **Files:** `05_Prototype/components/way-list.js` (new), `05_Prototype/components/way-legs.js` (new), `05_Prototype/components/trip-ends.js`, `05_Prototype/components/way-drawer.js`, `05_Prototype/components/home-map.js`, `05_Prototype/data/ways.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/js/today.js`, `05_Prototype/js/way.js`, `05_Prototype/html/today.html`, `05_Prototype/html/way.html`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `05_Prototype/data/README.md`, `05_Prototype/html/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-09_times-that-can-be-kept.md`, `06_Design/Style.md`
- **Change:** on Today with a destination chosen: the box of From and To is smaller, with no Back, and has the dots of the way joined by a dotted line; the way on the map follows the railway or motorway (new `lines` in `ways.js`); "Save to favourites" shows a banner and becomes "Delete from favourites"; Options holds the long and short distances of the registration, every means in sight; the ways are one list (`<way-list>`) with no tabs, radio buttons, road notes or mock note, each card opening Way detail divided into legs (`<way-legs>`), with its own timeline, words and minutes always written, the times above, ending at its arrival.
- **Why:** Marco's review of the drawer and the box of From and To: Back not needed (Today goes back), the dots of the way, a route with curves, a banner on saving, Options as in the registration, all the results in one screen filtered by the options, a card that opens the detail by legs as on Today, the timeline readable on each row.
- **Do not:** put tabs by group of means or radio buttons in the drawer of Today; do not put a shared time axis over the rows there.

## 2026-12-13 17:28

- **Files:** `05_Prototype/components/dest-search.js` (new), `05_Prototype/components/trip-ends.js` (new), `05_Prototype/components/way-drawer.js` (new), `05_Prototype/data/recents.js` (new), `05_Prototype/components/quick-search.js` (deleted), `05_Prototype/components/home-map.js`, `05_Prototype/js/today.js`, `05_Prototype/js/common.js`, `05_Prototype/html/today.html`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/components/README.md`, `05_Prototype/data/README.md`, `05_Prototype/html/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-04_todays-trip-at-a-glance.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `06_Design/Style.md`
- **Change:** Today with no trip in progress has no band: the map from under the status bar, the profile a round button. "Search destination" at the bottom beside the button back to the position opens a search page (favourites, recent destinations, places typed) that grows out of it. A destination chosen shows From and To in a small box at the top, the ways found in a drawer from the bottom (Save to favourites, Options with the means, the best first by the preferences), and the way chosen drawn on the map. `<quick-search>` removed.
- **Why:** Marco: remove the band and the From/To panel; a single "Search destination" at the bottom as Safari's address bar, opening a search page with a micro animation, favourites and recents as Google; on a destination, the map on it, save to favourites, the ways by the preferences in a drawer with Options to filter, From changeable at the top, the route of the way chosen on the map.
- **Do not:** bring back the band or the From, To and Search panel on Today with no trip in progress.

## 2026-12-13 17:03

- **Files:** `05_Prototype/data/map.js`, `04_Specifications/SPEC-01_foundation.md`, `06_Design/Style.md`
- **Change:** the map of Today is grey again (`tint: ""`).
- **Why:** Marco: "Riportala in grigio".
- **Do not:** tint the map blue.

## 2026-12-13 17:02

- **Files:** `05_Prototype/data/map.js`, `04_Specifications/SPEC-01_foundation.md`, `06_Design/Style.md`
- **Change:** the map of Today is tinted blue (`tint: "#3b6ea8"`).
- **Why:** Marco: "metti il tint blu".

## 2026-12-13 17:00

- **Files:** `05_Prototype/data/map.js`, `05_Prototype/components/home-map.js`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/components/README.md`, `05_Prototype/instructions/Prototype_Instructions.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/01_Open_Questions/OQ-36_the-map-of-a-route.md`, `06_Design/Style.md`
- **Change:** the map of Today is Esri's Light Gray Canvas (a grey ground, then a layer of names) instead of the OpenStreetMap style; `<home-map>` draws several tile layers and a `tint` from `data/map.js` that turns the map into one colour (`mix-blend-mode: color`), empty for grey. Style.md records the look of the map.
- **Why:** Marco: the map has too many colours; he wants something more minimal, "alla Google", monochrome, whose colours can be changed, without the brown.
- **Do not:** bring back the many-coloured OpenStreetMap style for the maps.

## 2026-12-13 16:55

- **Files:** `05_Prototype/data/map.js`, `05_Prototype/data/README.md`, `05_Prototype/instructions/Prototype_Instructions.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/01_Open_Questions/OQ-36_the-map-of-a-route.md`
- **Change:** the map of Today takes its tiles from the German community server of OpenStreetMap (tile.openstreetmap.de) instead of tile.openstreetmap.org; Esri World Street Map noted in `map.js` as the fallback. The documents that named the tile server say so.
- **Why:** Marco: "Non si vede la mappa". In his Chrome the main OpenStreetMap server answered "Access blocked" (403) because a page opened from a file sends no referrer; CARTO asks for a key.

## 2026-12-13 16:49

- **Files:** `05_Prototype/components/home-map.js`, `05_Prototype/components/quick-search.js`, `05_Prototype/data/map.js`, `05_Prototype/js/today.js`, `05_Prototype/js/common.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/html/today.html`, `05_Prototype/components/README.md`, `05_Prototype/data/README.md`, `05_Prototype/html/README.md`, `05_Prototype/instructions/Prototype_Instructions.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-04_todays-trip-at-a-glance.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/01_Open_Questions/OQ-36_the-map-of-a-route.md`
- **Change:** Files `home-map.js`, `quick-search.js` and `map.js` created. Today with no trip in progress (nothing set up, as after the registration) no longer shows "Plan a trip" and "Set up your first trip": the map of OpenStreetMap tiles fills the page (drag, pinch, wheel, double click, keys), the commuter a blue dot in the middle, a round button back to the position above the tab bar, and in a white panel at the top only From, To and "Search" with a magnifying glass, to Ways found. Icons `magnify` and `crosshairs-gps`. The prototype now loads map tiles from the OpenStreetMap server (an exception to "no remote services", in the instructions and SPEC-01 Architecture; OQ-36 decided in part).
- **Why:** Marco: the Today page ultra simple, the main screen of the app after the registration and when no trip is in progress: a map as in Google Maps with the commuter's blue dot in the middle, two small fields From and To suggesting the position and the saved addresses, Search with a magnifying glass, the bottom bar, and a small button to centre the map again; the map from the same service as the address search.
- **Do not:** put the search with day, time and means, or the invitation to set up the first trip, back on this screen.

## 2026-12-13 16:35

- **Files:** `05_Prototype/components/payment-method.js`, `05_Prototype/components/account-entry.js`, `05_Prototype/components/profile-summary.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** `<payment-method>` offers a card only; the choice of a card or PayPal is kept behind the attribute `paypal`. `<account-entry>` with `?edit=<step>` opens one step of the registration from Profile: no "Create an account", no stepper, the name of the step as h1 (its question as an h2 looking as the h3 of the registration), "← Back to Profile", "Save" in place of "Proceed", no Skip; it starts from the profile and saves into the browser's registration, then Profile. `<profile-summary>`: "Change" on every card opens that screen (own rules still in the set-up); new PIN card (`profile.pin`); the line about what is kept. SPEC-01 rows of the three components, step 9, PG-20 and PG-21; components README.
- **Why:** Marco: for now only a credit card, keeping the page made so far somewhere (he is not sure the step will stay); every part of the registration reachable from Profile, each with its CTA, on the same screen and elements without the title "Create an account" and the stepper.

## 2026-12-13 16:28

- **Files:** `CHANGELOG.md`, `05_Prototype/instructions/Prototype_Instructions.md`, `05_Prototype/css/style.css`, `06_Design/Style.md`
- **Change:** The times of the twelve entries of 2026-12-12 from 18:10 to 21:15, estimated by the agent instead of read from the clock, are set to the time of each one's commit (17:59 to 18:44), and the `date` of the prototype instructions with them (18:44). The "Back to" link of `<page-head>` looks as the Back of the registration: not underlined, its arrow 2px in (`a.back`, `:not(.back)` in the underline rule of links). Style.md "Back and the bottom bar".
- **Why:** Marco: correct the times of the changelog; make every Back as in the registration.

## 2026-12-13 16:25

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/components/setup-flow.js`, `05_Prototype/components/page-head.js`, `05_Prototype/components/door-list.js`, `05_Prototype/components/phone-keyboard.js`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/js/results.js`, `05_Prototype/Accessibility_report.md`, `04_Specifications/SPEC-01_foundation.md`, `06_Design/Style.md`, `AGENTS.md`
- **Change:** Back becomes "← Back to <where>", visible, on a row of its own above the title: the registration ("Back to <the step before>", "Back to the start"), the set-up steps and `<page-head>` (a place alone said "Back to <place>"; Results "Back to the search"); texts `setup.back_to`, `account.back_start`, `ways.back_search`; the arrow-beside-title rules and `.back-button` removed. The address error in `<door-list>` goes at the first key. With the drawn keys up a dialog fits in the room above them and scrolls (`.modal.kb-up`), its styles reset when it closes (it kept `min-height: 0` before). Report Doubts 30 to 34 answered; AGENTS log 66.
- **Why:** Marco's answers to the accessibility Doubts: "Back to" at the top of the page with "Create an account" under it; the error cleared while typing; the dialog scrolls when it must (keys up, no room) and not otherwise; it may move above the phone when needed; large text left as is for now.
- **Do not:** go back to the arrow alone beside the title.

## 2026-12-12 20:01

- **Files:** `05_Prototype/css/style.css`, `05_Prototype/components/phone-keyboard.js`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`, `05_Prototype/Accessibility_report.md`
- **Change:** Ninth accessibility pass on the changes of the day (A11Y-62 to A11Y-67): the dialog with the drawn keys moves further up so the field, its error and its suggestions are not under the keys; scroll padding on the page and the frame so a focused control is not hidden by the sticky band, title row, tab bar or keys (`.place-input` scroll margin removed); in the address dialog an empty suggestion box is not drawn (it hid the error) and the dialog scrolls on screens shorter than 34em; `min-width: 0` on `fieldset` and on the title beside Back, and the "Add a favourite address" button wraps, for 320px with 200% text. Report: findings, changes, Doubts 30 to 34. SPEC-01 and components README, row of `<phone-keyboard>`.
- **Why:** Agent's initiative on the request to review the changes of 2026-12-12 against WCAG 2.2 AA (2.4.11 Focus Not Obscured, 3.3.1, 1.4.10); the fixes are scoped or strictly accessibility, as AGENTS 65 allows.

## 2026-12-12 18:44

- **Files:** `05_Prototype/components/phone-keyboard.js`, `05_Prototype/css/style.css`, 14 pages of `05_Prototype/html/` (alerts, alternative, claims, connection, index, lockscreen, profile, results, run, splash, tickets, trip, trips, way), `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`, `05_Prototype/instructions/Prototype_Instructions.md`
- **Change:** `<phone-keyboard>` comes up on its own in every text field (text, email, password, search, tel, url, number) of the mobile view, the browser's phone emulation included, and never in the app view; a "123" / "ABC" layer of numbers and signs; email and number fields typed at the end; in a dialog on a narrow screen the dialog stays centred. Loaded on every page. Replaces the rule of 18:39 (no drawn keyboard at 440px or less).
- **Why:** Marco works in Chrome's phone emulation, which shows no system keyboard, and wants the drawn keyboard there in every input field, Name and Address included.
- **Do not:** hide the drawn keyboard on narrow screens in the mobile view; the real-phone tests use the app view.

## 2026-12-12 18:41

- **Files:** `05_Prototype/css/style.css`
- **Change:** "Delete" on a favourite address box is centred on the height of the box.
- **Why:** Marco: centre the Delete button on the address box.

## 2026-12-12 18:39

- **Files:** `05_Prototype/components/phone-keyboard.js`, `05_Prototype/js/common.js`, `04_Specifications/SPEC-01_foundation.md`, `05_Prototype/instructions/Prototype_Instructions.md`
- **Change:** `<phone-keyboard>`: with a dialog open, the drawn keys go in the dialog, fixed at the bottom of the phone frame, and the dialog moves up above them, as tall as its content (`frameDialogs` keeps it there); on a screen 440px wide or less no keyboard is drawn, so the system keyboard comes up. SPEC-01 row of `<phone-keyboard>`, prototype instructions.
- **Why:** Marco: with the dialog open the keyboard appeared under it and could not be seen; in the mockup show it with the dialog above it; on a real mobile page, in a browser or on a phone, the system keyboard must come up.

## 2026-12-12 18:33

- **Files:** `05_Prototype/components/door-list.js`, `05_Prototype/js/common.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Each favourite address box: "Close" becomes "Delete" with the bin icon (`delete`, Material Design Icons, added to the icons of `common.js`); its name for screen readers is "Delete <name>". The Close of the dialog keeps its word through a text of its own (`door_close`). SPEC-01 and the components README.
- **Why:** Marco: no Close on the address box but a delete button with the bin icon; every address added has the same form, the name given, the address and Delete. (He would rather have an icon to manage the address, later.)

## 2026-12-12 18:28

- **Files:** `05_Prototype/css/style.css`, `AGENTS.md`
- **Change:** In the dialog "Add a favourite address" only, the address field sits 16px under the name field and its label has the weight of the other labels, as in the steps of the registration (`.door-dialog place-field`, `.door-dialog .place-label`); `<place-field>` itself is unchanged. AGENTS log 65.
- **Why:** Marco: something was wrong with the input fields; bring the proportions and distances back to those of the other registration steps; from now on never change the components unless told explicitly.
- **Do not:** change a shared component or its shared style to fix one screen.

## 2026-12-12 18:25

- **Files:** `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The rule `.fields > place-field { margin: 0 }` of the entry before is removed: the space between Name and Address is as it was. The dialog "Add a favourite address" is taller (at least 34rem, at most 80% of the screen), with Cancel and Save at its bottom; 24px under Close, 32px under the fields.
- **Why:** Marco: everything looked compressed; keep the distances there were before and make the dialog taller.
- **Do not:** remove the margin of `<place-field>` inside a form to tighten the fields.

## 2026-12-12 18:22

- **Files:** `05_Prototype/components/door-list.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The dialog "Add a favourite address": Close alone on the top row, right-aligned with the fields; the title on its own row over a thin grey line; Cancel a secondary button above Save, both as wide as the dialog. A `<place-field>` inside `.fields` loses its own margin, so it sits 16px from the field before it as the other fields do.
- **Why:** Marco: Cancel secondary like Skip, above Save; a light line under the title; Close at the top on the right, then the title, the line, the fields and the buttons.

## 2026-12-12 18:17

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/components/setup-flow.js`, `05_Prototype/components/page-head.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`, `06_Design/Style.md`, `AGENTS.md`
- **Change:** Fix: on a screen 440px wide or less the frame stretches to the screen (`.device { flex: 1 0 auto }`), so the bottom bar of the registration is pinned at the bottom again. Back becomes the arrow alone (named by its words for screen readers), at the top left of the title: "Create an account" in the registration, the step title in the set-up, the page title in `<page-head>` (title and arrow now in a sticky `.page-title` row). The bottom buttons are stacked, each as wide as the column: Skip above, Proceed / Next last. Address boxes tighter (4px). Style.md "Back and the bottom bar", SPEC-01, AGENTS log 64 (updates 57).
- **Why:** Marco: Skip, Back and Proceed had moved to the top instead of being pinned at the bottom; after feedback he agrees with, Back goes to the top beside the title as an arrow only, and Skip above Proceed, full width, across the registration and wherever there is a Back; title and arrow both on the left for now.
- **Do not:** put "Back" with its word among the buttons at the bottom.

## 2026-12-12 18:12

- **Files:** `05_Prototype/components/place-field.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** `<place-field>`: when the text typed finds nothing and ends with a house number ("via isarco 35", "via isarco, 35a", "35/2"), the street is found by the rest and suggested with the number ("Via Isarco 35, Verona"); only streets take a number. SPEC-01 row of `<place-field>`.
- **Why:** Marco: typing the house number after "via isarco" removed the suggestion and showed "No place found"; he wants to add any number and keep the right result, as in Google.

## 2026-12-12 18:09

- **Files:** `05_Prototype/css/style.css`
- **Change:** The rule that hides the configurator and the flow bar on a screen 440px wide or less now names their class too (`scenario-switch.config-bar`, `scenario-switch.config-float`, `flow-nav.config-bar`): `.config-bar { display: flex }` won over the tag alone, so they still showed.
- **Why:** Marco: the configuration still showed in the browser's phone emulation.

## 2026-12-12 18:01

- **Files:** `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`, `05_Prototype/instructions/Prototype_Instructions.md`
- **Change:** On a screen 440px wide or less, `<scenario-switch>` and `<flow-nav>` are hidden in every view. SPEC-01 rows of the two components and the prototype instructions (Scenarios and configurator).
- **Why:** Marco: the configuration of the prototype must not show on a phone; how to handle it there will be decided later.

## 2026-12-12 17:59

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/css/style.css`, `06_Design/Style.md`, `AGENTS.md`
- **Change:** Dialogs (`.modal`) get 16px corners. In the mobile view every dialog opens centred on the screen of the phone frame and its dark, blurred backdrop is cut to that screen (`frameDialogs` in `common.js`, `--frame-*` and `.modal[data-framed]::backdrop`). Style.md ("Radius", "Dialogs") and AGENTS log 63.
- **Why:** Marco: round the modal to 16px; the modal must stay inside the mobile mockup, not on the page as on desktop.

## 2026-12-12 17:56

- **Files:** `05_Prototype/components/door-list.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`, `06_Design/Style.md`, `AGENTS.md`
- **Change:** "Add a favourite address" in `<door-list>` opens a dialog: title and "Close" at the top, 24px above the name and the address, "Cancel" and "Save"; "Save" needs the address (error under the field) and adds a box showing name and address, with "Close" to remove it. Every `.modal` backdrop now darkens (45%) and blurs (6px) the page. Texts `door_cancel`, `door_place_error`. SPEC-01, Style.md ("Dialogs"), components README, AGENTS log 63.
- **Why:** Marco: the creation of a favourite address as a modal, with wider spaces (Close was too close to the name and address fields); all modals blur and darken what is under them, so that they stand out.

## 2026-12-10 10:30

- **Files:** `05_Prototype/components/door-list.js`, `05_Prototype/components/account-entry.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** `<door-list>` starts with no box, only "Add a favourite address" at the top; "Close" shown on every box. Step 5 of the registration gets "Skip", full width as "Not now" of step 2, going on with no address saved (`account.skip`). SPEC-01 and the components README.
- **Why:** Marco: on landing, an add address button at the top with no box; a Skip button on the addresses step like the one of step 2; reason not stated.

## 2026-12-10 00:39

- **Files:** `05_Prototype/components/door-list.js`, `05_Prototype/components/account-entry.js`, `05_Prototype/components/setup-flow.js`, `05_Prototype/js/common.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/html/welcome.html`, `05_Prototype/html/setup.html`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** File `door-list.js` created: `<door-list>`, the favourite address boxes, used by step 5 of the registration and by the set-up page, which no longer suggests Home, Office and School. "Close", a small tertiary button with a cross (icon `close`), top right of each box while there are two or more, removes it. The plus of "Add a favourite address" as big as the arrow of Back on every tertiary button. Texts `door_placeholder` and `door_suggestions` removed, `door_remove` and `door_remove_label` added; CSS of `.door-row` and `.door-suggested` removed. SPEC-01 and the components README.
- **Why:** Marco: align the set-up page with step 5 of the registration; boxes added by mistake can be removed with a cross and the word Close, a smaller variant of the Back button; reason not stated.
- **Do not:** suggest three prefilled boxes (Home, Office, School) on the set-up page either.

## 2026-12-10 00:34

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Step 5 of the registration (Favourite addresses): "They come first wherever you type an address." removed from the intro; one box to start instead of the three suggested (Home, Office, School), its name empty with the hint "e.g. Home" (`door_name_hint`); padding of the box 8px instead of 16px; the plus of "Add a favourite address" 24px, as the arrow of Back; the last line reads "If you skip this step, you can still save your addresses later." SPEC-01 step 7 of Log in or register.
- **Why:** Marco: drop the sentence, a single box with less padding, a hint "e.g. Home" in the first field, the plus as big as the Back arrow, a last line saying the addresses can be saved later if the step is skipped; reason not stated.
- **Do not:** suggest three prefilled boxes (Home, Office, School) in the registration.

## 2026-12-10 00:15

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Preferences step: "Walking is always included" removed from the hint of short distances; "On foot" (`walk`) added as the first choice of short distances; Car moved last in both lists (`Proto.options`); `Proto.modeName` takes names from `ui_text.modes` when a means is not in `modes.js`; the last line reads "You will always see the other means of transport available too. Change it here at any time." SPEC-01, Initial set-up, Preferences.
- **Why:** Marco: drop the sentence on walking and make it a choice of the short distances, Car last among the choices, last sentence with the same sense saying the other available means are always shown; reason not stated.

## 2026-12-10 00:04

- **Files:** `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Step 3 of the registration (Preferences): shorter intro ("Select the means of transport you prefer in the categories below."); the groups are "Long distances, between cities" and "Short distances, in a city", with hints for travel between cities or from the area around a large city into its centre, and for getting around within a city; the summary of the set-up says "distances" too. SPEC-01, step 5 of Log in or register, describes the texts.
- **Why:** Marco: make the intro shorter and simpler, do not name legs but distances, keep "between cities" and "in a city", explain that long distances also cover the hinterland of large cities to the centre and short ones getting around a city; reason not stated.

## 2026-12-09 20:58

- **Files:** `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The checkbox of step 1 of the registration reads again "Accept Terms of Use and Privacy Notice", without articles, on one line; SPEC-01 says "on one line" again.
- **Why:** Marco: "Puoi mettere di nuovo il testo abbreviato senza articoli in modo che stia su una sola riga"; the trial with the earlier text is over.

## 2026-12-09 20:57

- **Files:** `AGENTS.md`
- **Change:** Instruction 62 added to the log of section 1: changes in Figma only when Marco asks for them.
- **Why:** Marco: "Fai modifiche in figma solo se te lo dico io"; reason not stated. The agent had carried the checkbox text and alignment into the Figma frame without being asked.
- **Do not:** carry changes of the prototype or the specifications into the Figma file on the agent's own initiative.

## 2026-12-09 20:56

- **Files:** `05_Prototype/css/style.css`, `06_Design/Style.md`
- **Change:** The box of a checkbox row (`label.check`) gets a top margin of (line height − box) / 2, about 2px, so that it is centred on the first line of its text; Style.md says so.
- **Why:** Marco: "Aggiungi i 2px di margine sopra la casella … in modo che il centro della sola prima riga sia allineata al centro della casella"; reason not stated.

## 2026-12-09 20:54

- **Files:** `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The checkbox of step 1 of the registration reads again "I accept the Terms of Use and the Privacy Notice" (the text before 2026-12-09 20:11), keeping the two names as links; SPEC-01 no longer says "on one line".
- **Why:** Marco: "Riporta il testo che avevamo prima e facciamo una prova", to try the new checkbox row with the earlier text; reason not stated.

## 2026-12-09 20:53

- **Files:** `05_Prototype/css/style.css`, `06_Design/Style.md`
- **Change:** The checkbox row (`label.check`, the terms of step 1 of the registration and the Getting around step) aligned to the top, no padding, 8px gap, at least 24px high instead of 44px, white background. Style.md, "Spacing and grid", says so.
- **Why:** Marco: "Correggi il codice della checkbox seguendo questo", with the CSS of the Terms row of the Figma frame; reason not stated.

## 2026-12-09 20:22

- **Files:** `.mcp.json`, `AGENTS.md`
- **Change:** File `.mcp.json` created: project-scoped MCP server `figma`, the remote Figma MCP server (`https://mcp.figma.com/mcp`, HTTP). `.mcp.json` added to the root row of the layout table in `AGENTS.md`.
- **Why:** Marco: "Collega il progetto ad un server mcp di figma"; reason not stated.

## 2026-12-09 20:11

- **Files:** `05_Prototype/components/legal-page.js`, `05_Prototype/data/legal.js`, `05_Prototype/components/account-entry.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/html/welcome.html`, `05_Prototype/components/README.md`, `05_Prototype/data/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Files `legal-page.js` and `legal.js` created. Step 1 of the registration: the checkbox reads "Accept Terms of Use and Privacy Notice" on one line, the two names are links opening `<legal-page>`, a full-screen dialog (over the phone frame in the mobile view) with placeholder text from `DATA.legal` and Close. The Back and Proceed row of every registration step is sticky at the bottom of the screen. SPEC-01 updated (step 3 of Log in or register, `<account-entry>`, new `<legal-page>` and `legal` rows).
- **Why:** Marco: shorter checkbox text without articles, on one line; Terms of Use and Privacy Notice as clickable links opening full-screen pages with realistic placeholder text; the Back and buttons group sticky at the bottom when the content is long. Reason not stated.

## 2026-12-09 19:51

- **Files:** `05_Prototype/components/flow-nav.js`, `05_Prototype/components/account-entry.js`, `05_Prototype/js/common.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/html/splash.html`, `05_Prototype/html/welcome.html`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** File `flow-nav.js` created: new component `<flow-nav>`, a testing bar under the configurator and outside the phone frame on the splash and welcome pages, with the list of the registration screens (splash, steps 1 to 9, PIN again, Log in) and Previous / Next. `<account-entry>` keeps the step shown in the address (`?step=`) and accepts `?step=confirm`. Row added to SPEC-01 and the components README.
- **Why:** Marco: "Fai in modo che ci sia una barra di navigazione delle pagine del flusso di registrazione in modo che io possa andare avanti e indietro senza dover compilare tutto. Falle all'esterno del prototipo"; reason: to move back and forth without filling everything in.

## 2026-12-02 01:56

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/js/common.js`, `05_Prototype/components/setup-flow.js`, `05_Prototype/components/profile-summary.js`, `05_Prototype/components/place-field.js`, `05_Prototype/components/way-results.js`, `05_Prototype/components/payment-method.js`, `05_Prototype/html/welcome.html`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`, `AGENTS.md`
- **Change:** Registration in nine steps: Preferences, Getting around and Favourite addresses added after the position. At the end everything entered is saved in the browser (`localStorage`, `commute.registration`) and Today opens with nothing set up. New `Proto.profile` in common.js (the mock commuter once set up, the registered data otherwise) read by Profile, the set-up, the favourites of `<place-field>`, the preferences of the ways found and the ways to pay held; choosing the scenario Registration clears it. The set-up no longer leaves steps out for `?from=account`. Shared `Proto.options` and `Proto.modeName`. SPEC-01 and AGENTS.md instruction 61.
- **Why:** Marco: add the set-up steps Preferences, Getting around and Favourite addresses to the registration after the position; keep all the registration data in the browser so the prototype works with it; end on Today, empty, as in the scenario Nothing set up.

## 2026-12-02 01:33

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/css/style.css`, `05_Prototype/Accessibility_report.md`, `06_Design/Style.md`, `04_Specifications/SPEC-01_foundation.md`, `AGENTS.md`
- **Change:** Doubts 28 and 29 decided as recommended: Proceed on Your details uses `aria-disabled` instead of `disabled` (same grey look, reachable, pressed it shows the errors); on leaving a field only a value typed wrong is flagged (the email), empty fields and the unchecked terms only on Proceed. A11Y-60 and 61 fixed. AGENTS.md instruction 60 (updates 59); Style.md and SPEC-01 updated.
- **Why:** Marco: "segui le raccomandazioni sui dubbi 28 e 29".
- **Do not:** flag empty fields on blur again, or take the Proceed button out of the Tab order with `disabled`.

## 2026-12-02 01:27

- **Files:** `05_Prototype/css/style.css`, `05_Prototype/components/account-entry.js`, `05_Prototype/Accessibility_report.md`
- **Change:** Eighth accessibility pass on registration and log in (A11Y-57 to 61): expiry and security code may go one under the other with large text (`.payment-row`); dialogs limited to the screen width, with smaller margins and padding under 390px; an error shown on leaving a field is announced (`role="alert"`). Doubts 28 (Proceed disabled on Your details) and 29 (errors on leaving an empty field) left to Marco.
- **Why:** Marco asked for a pass of the accessibility agent on the registration.

## 2026-12-02 01:10

- **Files:** `04_Specifications/01_Open_Questions/OQ-03_reaching-the-commuter-without-looking.md`, `04_Specifications/01_Open_Questions/00_Open_questions_index.md`, `04_Specifications/01_Open_Questions/README.md`
- **Change:** OQ-03 moved to "partly decided": no spoken or vibration channel, every message outside the product a notification (or an email); still open, how a driver takes in a notification safely (SPEC-15). Index and README rows updated.
- **Why:** Marco: "aggiorna OQ-03", after deciding that spoken messages do not go on the app.

## 2026-12-02 01:05

- **Files:** `05_Prototype/data/notifications.js`, `05_Prototype/data/stop.js`, `05_Prototype/data/alerts.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/components/alert-settings.js`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-03_alerts-on-the-usual-trip.md`, `04_Specifications/SPEC-14_stop-approaching.md`, `04_Specifications/SPEC-15_the-route-stays-with-the-driver.md`
- **Change:** No spoken or vibration channel anywhere: every message on the lock screen is a "Notification"; the driving question ends "Open to answer." instead of "Say yes or no."; the "spoken" line under an alert moment and the `heard` field removed; the stop warning's channel a notification. SPEC-01 Channels ("Heard rather than read" replaced by "No spoken messages"), PG-11, SPEC-03, SPEC-14, SPEC-15 updated.
- **Why:** Marco: align the messages too; spoken messages do not go on the app.
- **Do not:** reintroduce spoken or vibration channels.

## 2026-12-02 01:03

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/components/payment-method.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/profile.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Channels of the set-up and of the profile aligned with registration: "Notification" and "Email" only. Registration step 4: no "Welcome" title or introduction; "Select payment method" (was "Add a way to pay"); the card or PayPal details in a box, expiry and security code on one row; "Proceed" saves the card (the "Save the card" button gone there, `inline` on `<payment-method>`); "Skip, add it later" a full-width secondary button like "Not now". `?step=` opens the registration on any step, for review. SPEC-01 updated.
- **Why:** Marco: align set-up and profile; remove welcome and subtitle from step 4, "Select payment method", details in a box, expiry and CVV on the same row, Skip like Not now, Save the card becomes Proceed. Reason not stated.

## 2026-12-02 00:49

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Registration step 3 offers only "Notification" (was "Notification on the phone") and "Email"; spoken, vibration and watch removed there, and the closing line "With none, you are told only inside the app." removed. The channel list of the set-up is unchanged.
- **Why:** Marco: remove spoken, vibration and message on the watch from step 3, rename "Notification on the phone" to "Notification", and remove the last line; reason not stated.

## 2026-12-02 00:45

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/components/confirm-choice.js`, `05_Prototype/html/welcome.html`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "Not now" on the position step opens what is lost in a dialog (`<confirm-choice>`, now with custom button words, a note and an action for "no") instead of a second screen; "Allow" or "Continue without". Dialogs stay as wide as the phone in the mobile view. SPEC-01 updated.
- **Why:** Marco: clicking "Not now" in step 2 opens a modal, not a page; reason not stated.
- **Do not:** go back to a screen of its own for "Not now".

## 2026-12-02 00:40

- **Files:** `05_Prototype/data/ui_text.js`
- **Change:** The error of the terms checkbox shortened to "Accept terms of use and privacy notice."
- **Why:** Marco: shorten it, without the "the" and the closing "to go on".

## 2026-12-02 00:30

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/css/style.css`, `05_Prototype/components/page-head.js`, `06_Design/Style.md`
- **Change:** The terms checkbox shows its error when the focus leaves it unchecked. The way-back arrow redrawn from the NYCTA manual (page 55) with the weight of the other icons: shaft and 90-degree head, 2 on 24, square ends, 24px; replaces `arrow-left-bold`. Style.md Arrow and Icons updated.
- **Why:** Marco: the terms error also when the focus reaches the checkbox and leaves; the arrow as in the brand manual but with the thickness of the other icons. Reason not stated.

## 2026-12-02 00:23

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `06_Design/Style.md`, `04_Specifications/SPEC-01_foundation.md`, `AGENTS.md`
- **Change:** Registration keeps what is entered (details, position, channels, way to pay, PIN) while going back and forth. New step 5, Recap (first name, last name, email), before the PIN, now step 6. On Your details, Proceed is disabled until every field is filled and the terms accepted, and a field left empty shows its error on blur (also on log in). Red field edge kept. AGENTS.md instruction 59; Style.md and SPEC-01 updated.
- **Why:** Marco: find the data again when going back; a recap of name, surname and email before the PIN; Proceed disabled on Your details until the fields are filled; the error shown when a field is entered and left empty. Reason not stated.

## 2026-12-02 00:02

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `06_Design/Style.md`, `04_Specifications/SPEC-01_foundation.md`, `AGENTS.md`
- **Change:** Log in and registration: the single error message replaced by an error under each field at fault, small and red, the field edge red, tied by `aria-describedby`; all errors at once, focus on the first, each gone when its field changes. The email is checked for the form mail@domain, on Proceed and on leaving the field, with an error that gives the form and an example. Rule in Style.md and AGENTS.md instruction 58; SPEC-01 updated.
- **Why:** Marco: an empty field shows its error in small red type right under it, and the email is checked, with an error explaining the form mail@domain; reason not stated.
- **Do not:** go back to one general error message for the whole form.

## 2026-12-02 00:01

- **Files:** `05_Prototype/components/pin-field.js`, `05_Prototype/components/account-entry.js`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/Accessibility_report.md`, `05_Prototype/components/README.md`, `06_Design/Style.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Doubts 23–27 of the accessibility report decided as recommended: the field edge kept (23); 4px between the PIN boxes on a narrow column (24); `<pin-field>` rebuilt as one password field with autocomplete, invisible over six drawn boxes, so the focus no longer jumps (25, 27); errors emptied and written again, the field at fault marked `aria-invalid` and focused (26). A11Y-53 to A11Y-56 fixed.
- **Why:** Marco: "segui le raccomandazioni dell'agente sui dubbi 23-27" (follow the agent's recommendations on doubts 23–27).
- **Do not:** go back to six separate one-character inputs for the PIN.

## 2026-12-01 23:48

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "Back" on every registration step (position to the details, the second position screen to the first, notifications to position, the way to pay to notifications, the first PIN screen to the way to pay). The buttons of log in and registration moved to the bottom of the screen; "Not now" and "Continue without" become full-width secondary buttons above the row of Back and Allow. SPEC-01 updated.
- **Why:** Marco: add Back to steps 2–4 too, and move Back and Proceed to the bottom; reason not stated.

## 2026-12-01 23:47

- **Files:** `05_Prototype/css/style.css`, `05_Prototype/Accessibility_report.md`, `06_Design/Style.md`
- **Change:** Accessibility pass on the first opening (A11Y-49 to A11Y-56): a 1px edge on every field and PIN box (new token `--colour-field-border` `#86868b`, 3.6:1); Back and Proceed may wrap and the PIN boxes shrink at 320px with 200% text; the terms checkbox no longer squeezed; no focus ring on headings focused by script. Doubts 23–27 left to Marco in the report.
- **Why:** Marco asked for a pass of the accessibility agent after the PIN and button changes.

## 2026-12-01 23:40

- **Files:** `05_Prototype/components/pin-field.js` (created), `05_Prototype/components/account-entry.js`, `05_Prototype/html/welcome.html`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `06_Design/Style.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-00_overview.md`
- **Change:** "Back" is a tertiary button (arrow and word, no outline, same size); the button beside it fills the rest of the width. "Create account" becomes "Proceed". The title "Create an account" back above the stepper. The PIN leaves the details and becomes step 5 on two screens, choose and confirm, 6 characters of any kind in six boxes side by side (new `<pin-field>`), also used to log in. Fields with the corners of the buttons (0.25rem). Style.md (tertiary button, field corners, code boxes), SPEC-01 flow and components, SPEC-00 updated.
- **Why:** Marco: Back as a tertiary button with an arrow, Proceed filling the width aligned with the fields, the PIN as a fifth step on two screens with one box per character, less roundness on the fields as in the NYCTA guidelines, the title above the stepper, and "Proceed" since other steps follow. Reason not stated.
- **Do not:** put the PIN back among the details, or both PIN fields on the same screen.

## 2026-12-01 23:31

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `06_Design/Style.md`, `04_Specifications/SPEC-01_foundation.md`, `AGENTS.md`
- **Change:** Fields across the prototype: label above, 2px from the field, every field full width, 16px between fields (`.fields`) and between buttons (`.actions`); checkboxes on the left of their text. Log in and register: a PIN of 6 digits in place of the password, typed twice when registering, last among the fields; "Back" on the left of the button that goes on. Rule written into Style.md "Spacing and grid" and AGENTS.md instruction 57; SPEC-01 flow and `<account-entry>` updated.
- **Why:** Marco: use the rules of a usual design kit that meets WCAG, the parts of a component closer than components to each other; the fields were all different and Email was wrong; the password becomes a 6-digit PIN typed twice; the checkbox on the left of its text; space between Create account and Back, Back on the left. Reason not stated.
- **Do not:** go back to labels inline beside their fields, fields of different widths, or a password in place of the PIN.

## 2026-12-01 22:57

- **Files:** `05_Prototype/components/account-entry.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Log in and register lose the card around them (thick top line, thin sides). The registration has a stepper of four segments (Your details, Position, Notifications, A way to pay): done and current 3px, the rest 1px; "Step n / 4 · name" in small type replaces the "Create an account" title and its introduction. SPEC-01 flow and `<account-entry>` row updated.
- **Why:** Marco did not like the elements enclosed by the thick top line and thin side lines, and asked for a stepper in place of the subtitle; reason not stated.

## 2026-12-01 22:36

- **Files:** `05_Prototype/components/splash-screen.js`, `05_Prototype/components/account-entry.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/js/splash.js`, `05_Prototype/js/welcome.js`, `05_Prototype/html/splash.html`, `05_Prototype/html/README.md`, `05_Prototype/js/README.md`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-00_overview.md`
- **Change:** The splash and the welcome are one page: the logo where it was, the name, the payoff just below, and at the bottom, under a light line, "Create an account" and "Log in", which open those steps on PG-20 (`?step=`); "Back" returns to the splash. The "Welcome to Commute" title, the timer and "Continue" removed. SPEC-01 (splash, flow step 1, PG-19, PG-20, components) and SPEC-00 updated.
- **Why:** Marco: merge the splash and the welcome page, keep the logo where it is, the payoff under it, the two CTAs at the bottom under a light line, and delete "Welcome to Commute"; reason not stated.
- **Do not:** reintroduce the "Welcome to Commute" box or the timed jump from the splash to the welcome.

## 2026-12-01 01:34

- **Files:** `05_Prototype/data/scenarios.js`, `05_Prototype/js/common.js`, `05_Prototype/components/scenario-switch.js`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** New scenario Registration (`registration`): the state after a reset, with the data of `none` (new fields `start` and `data` in `scenarios.list`); choosing it in the configurator opens the splash, so the first opening runs splash, welcome, account, start page. SPEC-01 configurator row and `scenarios` dataset row updated.
- **Why:** Marco: "Crea un nuovo scenario che chiamerai Registration dove si parte dalla splash page", taking the state after a reset; reason not stated.

## 2026-12-01 00:12

- **Files:** `AGENTS.md`
- **Change:** Instruction 56 added to the log of section 1: commit messages follow the Conventional Commits types (`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`, optional scope).
- **Why:** Marco: "Inizia ad usare il conventional commit types system" (start using the Conventional Commits types); reason not stated.

## 2026-12-01 00:03

- **Files:** `05_Prototype/html/trip.html` (created), `05_Prototype/js/trip.js` (created), `05_Prototype/components/trip-edit.js` (created), `05_Prototype/components/trip-list.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/screens.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `05_Prototype/html/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-17_trips.md`
- **Change:** New page Edit trip (PG-22, `trip.html?trip=`), built from the new `<trip-edit>`: the name in a field, the way (`<way-chain>`, "Change the way" to Ways with the trip's doors), how often (`<trip-repeat>`), "Save", and "Delete this trip" at the bottom, asked first with `<confirm-choice>`; all shown, not kept. "Edit" on Trips now opens it. SPEC-17 rule 6, acceptance criteria, pages and components; PG-22 and `<trip-edit>` added to SPEC-01 and SPEC-00.
- **Why:** Marco: Rename and Delete go on a page behind Edit, where the name and the rest of the trip's settings can be changed, with deleting it at the bottom, asked first; reason not stated.

## 2026-11-30 23:46

- **Files:** `05_Prototype/components/trip-card.js`, `05_Prototype/components/trip-list.js`, `05_Prototype/data/profile.js`, `05_Prototype/data/leg_events.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/js/common.js`, `05_Prototype/css/style.css`, `05_Prototype/html/trips.html`, `05_Prototype/html/today.html`, `05_Prototype/components/README.md`, `05_Prototype/instructions/Prototype_Instructions.md`, `06_Design/Style.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-04_todays-trip-at-a-glance.md`, `04_Specifications/SPEC-17_trips.md`
- **Change:** Trip cards restructured: trip T1 renamed "Verona to Milan apartment"; the line of doors and legs replaced by the `<way-chain>` of the results (operator and line added to the profile's legs); Rename, Change and Delete removed and replaced by "Edit" (new extra-small secondary button `.button-xs`, pencil icon) beside the name, leading to Ways with the trip's doors; the "Follow today" radio replaced by a small "Follow today" button on every trip not followed. Unused texts removed; SPEC-17 rules 1, 2, 6, acceptance criteria and components, SPEC-01, SPEC-00 and Style.md (Buttons: Extra-small) updated.
- **Why:** Marco's request to change the structure of the cards in Trips (title, icons of the results, one Edit button, a button to activate a trip not scheduled); reason not stated.
- **Do not:** reintroduce Rename, Change and Delete as separate controls on the trip card.

## 2026-12-01 00:55

- **Files:** `05_Prototype/css/style.css`, `05_Prototype/components/app-bar.js`, `05_Prototype/components/README.md`, `06_Design/Style.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The header of the prototype is white: the band (`--colour-brand` `#ffffff`, dark text, a 1px grey line under it, the profile icon outlined) and the page title (dark on white across the width, closed by a 2px black line, no more station sign). Style.md (revision note, Principle 2, colour tokens, contrast, look table, open question 12 on the temperature of the white), SPEC-01 (`<app-bar>`, `<page-head>`) and the component descriptions updated.
- **Why:** "facciamolo bianco e poi ci metteremo un'altra volta a sperimentare con le temperature del bianco", after finding the black of the header too gloomy and comparing the alternatives in `06_Design/02_Style_Comparison/`.
- **Do not:** bring back the black band and the white-on-black station sign of the title.

## 2026-12-01 00:40

- **Files:** `06_Design/02_Style_Comparison/header-colours.html`, `06_Design/02_Style_Comparison/header-colours-today.png`, `06_Design/02_Style_Comparison/header-colours-trips.png`, `06_Design/02_Style_Comparison/README.md`
- **Change:** Two rows added to the header comparison: steps from warm black `#2d2926` to aubergine `#4a1942` (`#34252d`, `#3c2134`, `#431d3b`, white 14.2 to 14.5:1), and white bands with a black, warm black or aubergine sign, plus an all-white header; screenshots retaken, README updated.
- **Why:** "Aggiungi una riga in cui vediamo una serie di varianti tra Aubergine e Warm Black", then "e voglio vedere anche una versione bianca"; reason not stated.

## 2026-12-01 00:25

- **Files:** `06_Design/02_Style_Comparison/header-colours.html`, `06_Design/02_Style_Comparison/header-colours-competitors.html`, `06_Design/02_Style_Comparison/header-colours-today.png`, `06_Design/02_Style_Comparison/header-colours-trips.png`, `06_Design/02_Style_Comparison/README.md`
- **Change:** Three header variants outside the NYCTA palette added to both comparisons: aubergine `#4a1942` (white 13.9:1), aubergine-indigo `#3f2a5c` (12.4:1), indigo `#312e81` (11.4:1); screenshots retaken, README rows updated.
- **Why:** "Aggiungi una versione più melanzana/Indigo"; reason not stated.

## 2026-12-01 00:10

- **Files:** `06_Design/02_Style_Comparison/header-colours-competitors.html`, `06_Design/02_Style_Comparison/header-colours-apps.md`, `06_Design/02_Style_Comparison/README.md`, `.gitignore`
- **Change:** File created: a page with the prototype's Trips page in four candidate headers next to three App Store screenshots of each of nine official mobility apps (screenshots in `competitors/`, ignored by Git). `header-colours-apps.md` gets a column on what the screenshots show (most headers white; BVG and NS yellow, SBB red, DB dark) and a revised conclusion. README rows added.
- **Why:** "Famim vedere il comparison anche con le schermate dei competitor"; reason not stated. The screenshots are kept out of Git, like the other downloaded sources, on the agent's initiative: they are copyrighted.

## 2026-11-30 23:50

- **Files:** `06_Design/02_Style_Comparison/header-colours-apps.md`, `06_Design/02_Style_Comparison/README.md`
- **Change:** File created: the header and brand colours of nine official city mobility apps against the NYCTA colours of the header comparison, with sources and what is checked; README row added.
- **Why:** "Facciamo un check coi colori delle maggiori app ufficiali di mobilità delle varie città", then "yes do it" to adding it next to the comparison; reason not stated.

## 2026-11-30 23:36

- **Files:** `06_Design/02_Style_Comparison/header-colours.html`, `06_Design/02_Style_Comparison/header-colours-today.png`, `06_Design/02_Style_Comparison/header-colours-trips.png`, `06_Design/02_Style_Comparison/README.md`
- **Change:** Files created: a comparison of the header (band and title sign) in ten NYCTA manual colours, as a page that recolours the prototype in frames and as screenshots of Today and Trips; README rows added. The prototype is not changed.
- **Why:** "il nero dell'header è troppo cupo, ma vorrei vedere delle varianti che utilizzano gli altri colori" (the black of the header is too gloomy; Marco wants to see variants with the other colours of the NYCTA guide).

## 2026-11-30 23:27

- **Files:** `05_Prototype/css/style.css`, `05_Prototype/js/common.js`, `05_Prototype/components/page-head.js`, `05_Prototype/js/trips.js`, `05_Prototype/components/README.md`, `06_Design/Style.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-17_trips.md`
- **Change:** New small button variant `.button-small` (32px high, smaller text, icon at text size, touch area kept at 44px); `plus` icon added to `Proto.icon`; `<page-head>` takes an `action` shown as a small button beside the line under the title; "Add a trip" on Trips moved there, with a plus, out of its own row. Style.md (Buttons: Small), SPEC-01 (`<page-head>`) and SPEC-17 (rule 5 and the component list) updated.
- **Why:** "Crea una variante più piccola dei bottoni. Poi assegnala al bottone Add trip (aggiungi una icona + dentro al bottone). e poi Sposta il bottone Add trip di fianco alla scritta \"your trips door to ...\""; reason not stated.

## 2026-11-30 23:24

- **Files:** `05_Prototype/components/page-head.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`, `06_Design/Style.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The page title (the black sign) no longer scrolls away: it sticks under the green band and gets smaller (1.125rem, thinner padding, meeting the band) once the page scrolls; `<page-head>` is `display: contents` so the title sticks within the whole page. Style.md "Page title" row and the `<page-head>` row of SPEC-01 updated.
- **Why:** "fai in modo che quando la pagina scrolla il titolo non sparisca ma diventi più piccolo e di conseguenza la fascia che lo contiene diventi più piccola"; reason not stated.

## 2026-11-30 23:15

- **Files:** `05_Prototype/css/style.css`, `06_Design/Style.md`
- **Change:** On a page with no way back (Today, Trips, Tickets, Alerts and the others that open on their title), the black title sign now meets the black band: no white strip between them, only a 2px white line. Pages with a way back are unchanged. Style.md: the Page title row of the looks, and the Arrow section now says the arrow is drawn with Pictogrammers `arrow-left-bold`.
- **Why:** Marco: "Cambia la parte in alto come in new.png" (two screenshots of Trips, before and after).

## 2026-11-30 23:09

- **Files:** `05_Prototype/css/style.css`, `05_Prototype/Accessibility_report.md`
- **Change:** New rule `.share svg { flex: none; width: 1.25rem; height: 1.25rem; fill: currentColor }`: the share icon had no size after the switch to Pictogrammers and grew to 51px. Accessibility report: sixth pass on the new icons (contrast, targets, `aria-hidden`, names, focus), finding A11Y-48, Doubt 22.
- **Why:** The main agent asked for a WCAG 2.2 AA check of the icons changed in commit `262cae6`; Marco's standing rule 54 (accessibility after changes to the style or the components).

## 2026-11-30 23:07

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/components/app-bar.js`, `tab-bar.js`, `way-chain.js`, `way-strip.js`, `share-updates.js`, `mode-picker.js`, `05_Prototype/components/README.md`, `05_Prototype/css/style.css`, `06_Design/Style.md`
- **Change:** Every hand-drawn icon of the prototype replaced by Pictogrammers Material Design Icons: the means of the way chain (a lift now has the car icon instead of walking), the four tabs, profile, share, filter, the waiting clock, the phone's status bar, and the back arrow (`arrow-left-bold`, still a CSS mask). One helper, `Proto.icon(name)` in `common.js`, holds the paths; the icon rules of `style.css` go from stroked to filled. Style.md, Icons, rewritten with the list of icons in use.
- **Why:** Marco: "sostituisci le icone dappertutto", after choosing Pictogrammers.

## 2026-11-30 23:04

- **Files:** `05_Prototype/assets/icons/` (folders `aiga/`, `maki/`, `temaki/`, `material-symbols/`, `fontawesome/`, `phosphor/` and `compare.html` removed; `README.md` rewritten), `05_Prototype/assets/README.md`, `05_Prototype/README.md`, `AGENTS.md`
- **Change:** Pictogrammers Material Design Icons (`icons/mdi/`) kept as the icon set of the prototype. The other six sets and the comparison page moved out of the repository to Marco's `Documents/Icons` folder (with a copy of `mdi/` so the page still works there). AGENTS.md log entry 55.
- **Why:** Marco: "Scelgo pictogrammers, sposta gli altri set di icone da un'altra parte in una cartella Icons dentro Documenti, che occupano solo spazio".
- **Do not:** add the other icon sets back to the repository.

## 2026-11-30 22:59

- **Files:** `05_Prototype/assets/icons/compare.html`, `05_Prototype/assets/icons/README.md`
- **Change:** The comparison page shows the AIGA icons Marco added from the Noun Project (`aiga/noun-…`) in their types, and gets back the rows Waiting / stop, Arrows, Stairs / lift / exit, Food / coffee, Toilets, and Public transport in general. README: what the two copies in `aiga/` are.
- **Why:** Marco: "Ho aggiunto delle icone ad AIGA, aggiorna il file compare".

## 2026-11-30 22:56

- **Files:** `05_Prototype/assets/icons/` (folders `material-symbols/`, `mdi/`, `fontawesome/`, `phosphor/` with their SVGs and licences; more SVGs in `aiga/`; `compare.html`, `README.md`), `05_Prototype/assets/README.md`
- **Change:** Added four modern, free, solid icon sets in a style close to the Isotype ones (Material Symbols Sharp Fill, Material Design Icons, Font Awesome Free Solid, Phosphor Fill), only the filled variants. `compare.html` now compares the seven sets by type, with modern types (e-scooter, charging, QR code, contactless, smartphone, notifications, connections) and a search by name in place of the full galleries. The background download of the AIGA icons was stopped.
- **Why:** Marco: "te le scarico io le icone di Aiga, trovami dei set simili ma più moderni lo stile mi piace ma mancano delle icone che sono usate molto adesso".

## 2026-11-30 22:55

- **Files:** `05_Prototype/css/style.css`, `05_Prototype/css/nycta.css` (deleted), `05_Prototype/css/nycta-accents.css` (deleted), `05_Prototype/js/common.js`, `05_Prototype/components/scenario-switch.js`, `05_Prototype/components/page-head.js`, `05_Prototype/data/config.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/README.md`, `05_Prototype/components/README.md`, `06_Design/Style.md`, `06_Design/02_Style_Comparison/README.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** The NYCTA look merged into `style.css` (tokens at `:root` with its values, its rules in a block at the end); the two variant stylesheets and the configurator's "Look" removed. The pages look the same as with look B (checked pixel by pixel on four pages: only the configurator bar differs). Style.md principles, colours, shape and buttons rewritten for it.
- **Why:** Marco: "sì, fondi lo stile B nella base".
- **Do not:** bring back the choice of look or the Transit and "NYCTA on Transit" stylesheets; the comparison is over.

## 2026-11-30 22:50

- **Files:** `05_Prototype/data/config.js`, `06_Design/Style.md`, `05_Prototype/css/README.md`
- **Change:** Look B, the NYCTA look (`nycta.css`), becomes the default of the prototype; Style.md records the decision (open question 10 closed); A and Transit stay in the configurator.
- **Why:** Marco: "usiamo lo stile B come default".

## 2026-11-30 21:51

- **Files:** `05_Prototype/css/style.css`, `05_Prototype/css/nycta.css`, `05_Prototype/Accessibility_report.md`
- **Change:** Accessibility pass on the new font and the two looks (rule 54): long words and the tab bar wrap at 200% text instead of widening the page (A11Y-47); in the NYCTA look the tabs of Ways found lose the black box of the buttons (Doubt 21, closed by the agent who set the box).
- **Why:** AGENTS.md instruction 54, after changes to the style; the box on the tabs was a side effect of the agent's own button rule.

## 2026-11-30 21:44

- **Files:** `06_Design/Style.md`, `06_Design/02_Style_Comparison/` (created: README.md and seven screenshots), `05_Prototype/assets/fonts/SchibstedGrotesk[wght].ttf` and `OFL.txt` (created), `05_Prototype/css/style.css`, `05_Prototype/css/nycta-accents.css` (created), `05_Prototype/css/nycta.css` (created), `05_Prototype/css/README.md`, `05_Prototype/components/page-head.js`, `05_Prototype/components/scenario-switch.js`, `05_Prototype/components/way-chain.js`, `05_Prototype/components/README.md`, `05_Prototype/js/common.js`, `05_Prototype/data/config.js`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`, `.gitignore`
- **Change:** Style.md revised after the NYCTA Graphics Standards Manual: source row, two principles (point of decision, one typeface), Schibsted Grotesk as the typeface (the free face closest to Standard Medium, bundled, OFL), the NYCTA route colours for the means with a text colour each for 4.5:1, line badges as discs, the heavy arrow, and two looks to compare, A (NYCTA on Transit) and B (the NYCTA look), as stylesheets chosen in the configurator ("Look", `?theme=`). Tabular figures dropped (Schibsted widens the colon). Text copies of the two NYCTA PDFs made next to them, kept out of Git.
- **Why:** Marco: "Modifica il file Style.md prendendo ispirazione dai nuovi contenuti che ho preso da NYCTransit"; "crea dei file md, sono molto interessato ad usare quel font, trova il più simile gratuito su internet"; he wants to see the two alternatives compared, chose Schibsted Grotesk and the NYCTA palette with accessibility checks, and asked to apply it to the prototype.

## 2026-11-30 21:29

- **Files:** `05_Prototype/assets/icons/` (folders `aiga/`, `maki/`, `temaki/` with their SVGs and licences, `README.md`, `compare.html`), `05_Prototype/assets/README.md`, `05_Prototype/README.md`
- **Change:** Added three free icon sets close to the Isotype style of Otto Neurath, one SVG per icon: AIGA/DOT Symbol Signs (public domain), Mapbox Maki and Temaki (CC0). A page, `compare.html`, compares them by type. Not used in the pages yet.
- **Why:** Marco: "Trovami dei set di icone gratuiti il più possibile simili allo stile di otto neurath e poi caricali in una cartella icons con dentro i singoli SVG"; reason not stated.

## 2026-11-30 21:04

- **Files:** `05_Prototype/components/place-field.js`, `05_Prototype/css/style.css`, `05_Prototype/Accessibility_report.md`
- **Change:** Accessibility pass on today's additions (rule 54): the focused place field stops under the band (A11Y-40); Enter on a suggestion keeps the focus in the field (A11Y-41); the suggestion reached by keyboard is outlined (A11Y-42); the band, the tabs and the Profile cards wrap at 200% text (A11Y-43); the profile icon shows its focus ring on Profile (A11Y-44). Doubts 17–20 left to Marco in the report.
- **Why:** AGENTS.md instruction 54, after changes to the components and the style; the agent's own fixes.

## 2026-11-30 21:01

- **Files:** `05_Prototype/components/lock-phone.js`, `05_Prototype/components/scenario-switch.js`, `05_Prototype/components/README.md`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** "← Back to the app" removed from the lock screen, with the `?from=` of the configurator's link and the text `lock.back`. The way back to the app is "Open the app" or a tap on one of the messages. SPEC-01 rows of `<lock-phone>` and `<scenario-switch>` updated.
- **Why:** Marco: "Elimina … Back to app che effettivamente poteva bastare il tasto open app, oppure cliccare su uno dei banner".
- **Do not:** add a separate back link to the lock screen; "Open the app" and the messages are enough.

## 2026-11-30 20:57

- **Files:** `05_Prototype/components/way-results.js`, `05_Prototype/html/results.html`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `06_Design/Style.md`
- **Change:** The ways found are in three tabs, the groups of means (public transport by the main leg, cars by the main leg, bikes and scooters by any leg), each with the time of its fastest way not sold out; public transport opens first; in each tab the best first, then the ways matching the commuter's preferences, then the rest, sold out last. SPEC-08 rule 16 added.
- **Why:** Marco: "come google ho i risultati automatici in una categoria, ma poi posso cambiare di default metterei mezzi pubblici e per i tratti corti userei i mezzi di trasporto più comodi... secondo le configurazione prese nella registrazione"; the categories are the three groups of means defined the day before.

## 2026-11-30 20:56

- **Files:** `05_Prototype/components/setup-flow.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Favourite addresses step: one address is enough; with nothing set up, three suggested rows named Home, Office and School (dashed until an address is typed), each kept, renamed, or left with no address and then not saved; "Add a favourite address"; a row with no name takes its address as name. SPEC-01 Initial set-up step 3 updated.
- **Why:** Marco: "l'indirizzo preferito può anche essere uno solo, però inserire dei placeholder che sono Casa, Ufficio, Scuola… che possono essere confermati o modificati, ma devono ispirare gli utenti".

## 2026-11-30 20:55

- **Files:** `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** In the interface, "Doors" is now "Favourite addresses": the set-up step, its title and the intro of the trip step ("Between two of your favourite addresses"). SPEC-01 Initial set-up step 3 renamed accordingly; "doors" stays the specifications' term for the two ends of a trip, and the data keep `doors`. While making this change the agent's script emptied `ui_text.js` for a moment; it was restored from the last commit with only this change.
- **Why:** Marco: "invece di doors mettiamo gli indirizzi preferiti, che è più parlante".

## 2026-11-30 20:54

- **Files:** `05_Prototype/components/app-bar.js`, `05_Prototype/components/profile-summary.js` (created), `05_Prototype/html/profile.html` (created), `05_Prototype/js/profile.js` (created), `05_Prototype/components/trip-list.js`, `05_Prototype/js/trips.js`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/screens.js`, `05_Prototype/components/README.md`, `05_Prototype/html/README.md`, `05_Prototype/js/README.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-17_trips.md`
- **Change:** The band at the top gets a logo placeholder and the name on the left and a profile icon on the right, leading to a new Profile page (PG-21, `<profile-summary>`): account, preferences, getting around, doors, own rules, channels, position, payment, each with "Change" to its set-up step. On Trips, "Add a trip" moves to the top and "Doors, rules and channels" is removed.
- **Why:** Marco: "Spostiamo ADD trip in alto e togli Doors, rules and channels lo metteremo nella sezione profilo. Anzi inseriamo nell'header un placeholder per logo più nome e a destra l'icona per andare al profilo dove troveremo tutte le cose che inseriremo durante la registrazione."

## 2026-11-30 20:52

- **Files:** `05_Prototype/components/place-field.js` (created), `05_Prototype/components/phone-keyboard.js` (created), `05_Prototype/data/places.js`, `05_Prototype/components/way-search.js`, `05_Prototype/components/setup-flow.js`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/ways.html`, `05_Prototype/html/today.html`, `05_Prototype/html/setup.html`, `05_Prototype/components/README.md`, `05_Prototype/data/README.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `04_Specifications/SPEC-00_overview.md`
- **Change:** From and To as in Google Maps: new `<place-field>` (From starts at "Your position"; focused, the position and the favourite places first; typing, the real places that match), used in the search and in the set-up's Doors and Trip steps (the Trip step no longer picks between doors only). `places.js` now holds 9,944 real places of Milan, Verona, Brescia and Como from OpenStreetMap (ODbL, credited under the suggestions). New `<phone-keyboard>`, a drawn keyboard at the bottom of the phone frame while a field has the focus.
- **Why:** Marco: "quando facciamo setup facciamolo come google: con un campo From e uno To. Il campo From è di default la posizione corrente … le prime scelte sono le destinazioni preferite … digitando escono gli indirizzi veri … (scarica un database gratuito) … quando si digita esce la tastiera di sistema"; in the set-up and in the search; OpenStreetMap and a simulated keyboard chosen by Marco.

## 2026-11-30 20:49

- **Files:** `05_Prototype/components/way-strip.js`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/components/README.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `06_Design/Style.md`
- **Change:** The waits on the time axis of the ways found show a clock icon and their minutes ("10′").
- **Why:** Marco: "Suppongo che i rettangoli grigi siano le attese: inserisci la durata e metti una iconcina con una clessidra o un orologino".

## 2026-11-30 20:42

- **Files:** `05_Prototype/components/README.md`, `05_Prototype/components/lock-phone.js`, `05_Prototype/components/scenario-switch.js`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Lock screen: "← Back to the app" above the phone returns to the page the lock screen was opened from, kept in `?from=` by the configurator's link (so it survives a change of the configurator on the lock screen), or to Today. Text `lock.back`. SPEC-01 rows of `<lock-phone>` and `<scenario-switch>` updated.
- **Why:** Marco: "Inserisci un back per tornare all'app dal lock screen"; reason not stated.

## 2026-11-30 20:40

- **Files:** `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `05_Prototype/components/README.md`, `05_Prototype/components/lock-phone.js`, `05_Prototype/data/README.md`, `05_Prototype/data/ui_text.js`, `Prototype/components/account-entry.js`, `Prototype/components/setup-flow.js`, `Prototype/components/way-results.js`, `Prototype/data/profile.js`, `Prototype/data/ui_text.js`, `Specifications/SPEC-01_foundation.md`
- **Change:** Registration steps agreed with Marco: after the details, the position (what it is for; after "Not now", once, what is lost, with "Allow" or "Continue without"), then the channels for news, then a way to pay or skip, then the set-up (`?from=account`, without channels, position and payment). Set-up: two new first steps, Preferences (means preferred for long legs and for short legs, on one screen) and Getting around (needs, not conditions, for anyone, optional: step-free, no stairs, no escalators, more time to change, least walking), replacing Needs; own rules stay in the set-up. "Best for you" now prefers a way matching the preferences. `profile.needs` now holds `access[]`, and `profile.preferences` is new. SPEC-01 (Account and first opening steps 4-7, Initial set-up steps 1-9, the skip table, `<setup-flow>`), SPEC-08 rule 12, SPEC-00 dependency updated.
- **Why:** Marco: "va bene l'ordine, notifiche nella registrazione, configuriamo le regole nel setup … chiediamo anche se ha delle disabilità motorie, ma nella maniera più inclusiva possibile … nel setup chiediamo cosa preferiamo nei tratti lunghi e corti in una schermata in modo che poi i risultati siano correlati"; on the position: a message inviting to share it, explaining what cannot be done without it.

## 2026-11-30 20:17

- **Files:** `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `05_Prototype/README.md`, `05_Prototype/components/README.md`, `05_Prototype/components/store-listing.js`, `05_Prototype/css/style.css`, `05_Prototype/data/screens.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/README.md`, `05_Prototype/html/store.html`, `05_Prototype/js/README.md`, `05_Prototype/js/store.js`
- **Change:** The fake app store page removed: `store.html`, `store.js`, `<store-listing>`, its texts, styles, screen row and README rows; SPEC-01 and SPEC-00 no longer describe it. The first opening starts from the splash.
- **Why:** Marco: "elimina lo store, era un'idea di merda. Partiamo dalla splash page".
- **Do not:** bring back a fake app store page.

## 2026-11-30 20:03

- **Files:** `05_Prototype/components/way-results.js`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `06_Design/Style.md`, `05_Prototype/Accessibility_report.md`
- **Change:** The time axis of the ways found is long, at a fixed scale (0.3125rem, 5 px, a minute), wider than the screen and scrolled sideways: the axis with its times every half hour and every row's strip scroll together; each strip runs across the whole row with a dotted lead-in to its departure; the road and "Searched in" notes move under the strip. SPEC-08 rule 10, component and criterion, and Style.md updated. Accessibility rerun (rule 54): the strips are not tab stops (A11Y-39); Doubt 16 in the report.
- **Why:** Marco: "Non vanno bene i risultati, hai fatto la timeline troppo corta, facciamola più lunga e l'utente può scorrere come nella prima schermata a sinistra" (transit-itinerary).

## 2026-11-30 20:01

- **Files:** `04_Specifications/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-10_tickets-that-work-when-needed.md`, `05_Prototype/README.md`, `05_Prototype/components/README.md`, `05_Prototype/components/setup-flow.js`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/data/profile.js`, `05_Prototype/data/screens.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/README.md`, `05_Prototype/html/setup.html`, `05_Prototype/js/README.md`, `05_Prototype/components/account-entry.js`, `05_Prototype/components/payment-method.js`, `05_Prototype/components/splash-screen.js`, `05_Prototype/components/store-listing.js`, `05_Prototype/data/payments.js`, `05_Prototype/html/splash.html`, `05_Prototype/html/store.html`, `05_Prototype/html/welcome.html`, `05_Prototype/js/splash.js`, `05_Prototype/js/store.js`, `05_Prototype/js/welcome.js`
- **Change:** The first-opening flow built and specified. A fake app store page (`store.html`, `<store-listing>`, prototype only); the splash with a placeholder logo (PG-19, `<splash-screen>`); log in or register (PG-20, `<account-entry>`): logging in opens Today, registering (first name, last name, email, password of 8 characters, terms) leads to a way to pay (`<payment-method>`: a fake card or a fake PayPal login) saved or skipped, then to the set-up from its first step. A Payment step in `<setup-flow>` to add one later. New dataset `payments`, `profile.account`. SPEC-01: section "Account and first opening", components, datasets, pages PG-19 and PG-20, the start page and set-up step 8; SPEC-00 and SPEC-10 rule 6 updated.
- **Why:** Marco: "manca tutto il flusso di iscrizione … clicco su App Store, la scarico, la installo e al primo caricamento si vede la splash page con il logo … poi login o registra … posso caricare un metodo di pagamento oppure saltarlo … dati fake di una carta di credito, la login di PayPal … senza troppe complicazioni".

## 2026-11-30 19:53

- **Files:** `06_Design/Style.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `04_Specifications/SPEC-09_times-that-can-be-kept.md`, `05_Prototype/components/way-chain.js` (created), `05_Prototype/data/operators.js` (created), `05_Prototype/components/way-results.js`, `05_Prototype/components/way-summary.js`, `05_Prototype/components/way-strip.js`, `05_Prototype/components/README.md`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/ways.js`, `05_Prototype/html/results.html`, `05_Prototype/html/setup.html`, `05_Prototype/html/way.html`, `05_Prototype/js/way.js`, `05_Prototype/Accessibility_report.md`
- **Change:** The rows of the ways found follow Google Maps: total time large on the left with the price under it; on the right departure – arrival, then `<way-chain>` (means icon, operator mark, line badge in the line's colour, "›" between legs, minutes for legs with no line), then the strip on the shared time axis, kept. `<way-chain>` also replaces `<way-strip>` in the card of Way detail. Legs of `ways.js` get `operator`, `line`, `colour`; new dataset `operators.js` with marks drawn in the operators' colours in place of real logos. SPEC-08 rule 12, components, datasets and acceptance criteria; SPEC-09, SPEC-01, SPEC-00 and Style.md updated. Accessibility pass (rule 54): rows fall to one column at 200% text (A11Y-36), the row's content read as its description (A11Y-37), doubts 13–15 in `05_Prototype/Accessibility_report.md`.
- **Why:** Marco: "ispirarti alla pagina dei risultati che ti ho allegato … metti la durata in grande, le diverse tratte con le iconcine e i tratti a piedi … inserendo i loghini delle diverse compagnie … sotto la durata però metti anche il costo"; the time axis stays under the chain so results can be compared; the same chain on Way detail; logos drawn, not real files.

## 2026-11-30 19:34

- **Files:** `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-04_todays-trip-at-a-glance.md`, `04_Specifications/SPEC-07_the-connection-ahead.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `04_Specifications/SPEC-09_times-that-can-be-kept.md`, `04_Specifications/SPEC-10_tickets-that-work-when-needed.md`, `04_Specifications/SPEC-15_the-route-stays-with-the-driver.md`, `05_Prototype/components/README.md`, `05_Prototype/components/connection-state.js`, `05_Prototype/components/lock-phone.js`, `05_Prototype/components/route-map.js`, `05_Prototype/components/way-facts.js`, `05_Prototype/components/way-results.js`, `05_Prototype/components/way-strip.js`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/ways.js`, `05_Prototype/html/README.md`, `05_Prototype/html/lockscreen.html`, `05_Prototype/html/way.html`, `05_Prototype/js/common.js`, `05_Prototype/js/way.js`, `05_Prototype/components/lock-trip-card.js`, `05_Prototype/components/way-summary.js`
- **Change:** Four rules specified on 2026-11-23 from Marco's moodboard notes, now built. SPEC-04 rule 12: `<lock-trip-card>` on the lock screen for the leg under way (means and line, the stops left to get off or to the change, a progress bar, arrival and minutes left; tapping opens the leg on Run). SPEC-07 rule 6: the stops left before the change on the Connection page and on that card. SPEC-08 rule 10: the ways found on one time axis, each strip starting at its departure and as long as it takes, segments as long as their legs, waits in grey, the ends of the axis above the rows. SPEC-09 rule 6: Way detail opens on the map of the way (`<route-map>`, now also taking a route set directly) with `<way-summary>` floating over it, pulled up with its handle to show the legs one by one. A shared helper `Proto.legRide`; ways get `legs[].minutes`, `wait_before` and `route` points, and the road text of a driven way is renamed `road`. SPEC-10 rule 6 (ways to pay), `<payment-methods>` and `payments` set aside and removed. SPEC-04, 07, 08, 09, 10, 15 and SPEC-00 updated.
- **Why:** Marco, on the rules specified but not built: "fai tutte tranne la 5. Al momento l'acquisto non ci interessa".
- **Do not:** build the ways to pay before Marco takes buying up again.

## 2026-11-30 18:46

- **Files:** `05_Prototype/js/common.js`, `05_Prototype/data/config.js`, `04_Specifications/SPEC-01_foundation.md`, `05_Prototype/instructions/Prototype_Instructions.md`
- **Change:** New view `?view=app`: the pages alone, with no configurator and no phone frame, kept from page to page. The prototype was published as a private artifact that opens Today in this view, to test on a phone.
- **Why:** Marco: "crea un link che posso mandarmi per testarlo su mobile, in cui non vedo la parte di configurazione ma vedo direttamente la schermata".

## 2026-11-30 18:45

- **Files:** `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`
- **Change:** Final completeness check of the specifications (Spec_instructions section 2, step 5, and AGENTS 53). Fixed: SPEC-01 and SPEC-00 no longer list a `<start-page>` component (the start page is made of `<today-trip>`, `<trip-list>`, `<way-search>`, `<first-trip-cta>`, now said in the Start page); SPEC-00 drops the stale `<ways-out>` row, marks the components and datasets of SPEC-13 and SPEC-16 as paused, adds `<screen-index>`, `config`, `screens`, `places`, `map_features`, and SPEC-15 as a user of "Ways between two places"; SPEC-01 adds `<screen-index>` and `screens`; Way detail is reached from a way on Ways found. SPEC-00 records the result of the check, with the rules specified but not built and the shared components defined outside the foundation.
- **Why:** Marco: "fai il controllo finale di completezza delle spec".

## 2026-11-30 10:44

- **Files:** `04_Specifications/SPEC-14_stop-approaching.md`, `05_Prototype/Accessibility_report.md`, `05_Prototype/components/stop-track.js`
- **Change:** Marco's answers to the two doubts of the second accessibility pass. Doubt 11 (A11Y-34): with reduced motion asked, the cursor and the countdowns of `<stop-track>` stay still at the hour of the scenario instead of jumping. Doubt 12 (A11Y-35): the cut names in the compact rows are left as they are, until icons for the means exist. SPEC-14 simulated event and the accessibility report updated.
- **Why:** Marco: "b per il cursore, a per i nomi tagliati".

## 2026-11-30 01:20

- **Files:** `05_Prototype/components/app-bar.js`, `05_Prototype/components/tab-bar.js` (created), `05_Prototype/components/trip-list.js`, `05_Prototype/js/common.js`, `05_Prototype/js/ways.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, the 12 product screens in `05_Prototype/html/`, `05_Prototype/README.md`, `05_Prototype/components/README.md`, `05_Prototype/js/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `04_Specifications/SPEC-17_trips.md`, `06_Design/Style.md`
- **Change:** The navigation pills at the top replaced by `<tab-bar>`, always at the bottom: Today (Next trip), Trips, Tickets, Alerts, with icons. Ways and Set-up are no longer in the navigation: Trips gets "Change" on each trip (Ways with its two doors) and "Doors, rules and channels" (Set-up) beside "Add a trip"; Ways gets a way back to Trips. "Commute prototype" removed; `<app-bar>` is the sticky green band with the day, in dark text, and in the mobile view the phone's status bar (iPhone 12–14: 47pt safe area, notch, time, icons) above it and the home indicator (134 × 5pt in 34pt) under the tab bar. SPEC-01 Navigation, components and pages, SPEC-00, SPEC-08 and SPEC-17 updated to match.
- **Why:** Marco: a bottom bar always sticky in place of the buttons; "Ways e setup sono troppe", so both are reached from Trips; a realistic phone header with the official measures, the date always shown, and the system bar at the bottom. Reason for the bottom bar not stated.
- **Do not:** put Ways or Set-up back in the navigation, or the product name in the band.

## 2026-11-30 01:18

- **Files:** `05_Prototype/Accessibility_report.md`, `05_Prototype/css/style.css`, `05_Prototype/components/way-search.js`, `05_Prototype/components/setup-flow.js`, `05_Prototype/components/trip-list.js`, `05_Prototype/components/confirm-choice.js`, `05_Prototype/components/claim-conditions.js`, `05_Prototype/components/sources-dialog.js`, `05_Prototype/components/ticket-show.js`, `05_Prototype/components/fare-advice.js`
- **Change:** Second WCAG 2.2 AA pass on what changed since the first (A11Y-24 to A11Y-35): the compact rows with radios of the set-up no longer scroll sideways (`label.way-row` grid `auto minmax(0, 1fr)`); a link in `.actions` is 44px tall; chip focus ring 3px; the countdown of the stops wraps at 200% text; the time field of Ways has a name; focus kept on the new step of the set-up and on the message after deleting a trip; Follow, Rename and Delete described by the trip title; the modal dialogs named by their title; the count of fare advice announced. Report updated with two new doubts (the moving cursor of the stops, cut segment names at 320px). No text, flow or visible behaviour changed, so no specification was touched.
- **Why:** The main agent asked for an accessibility check of the pages and components added or changed since the last pass; changes made by the accessibility agent.

## 2026-11-30 01:13

- **Files:** `05_Prototype/components/mode-picker.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `05_Prototype/components/README.md`
- **Change:** `<mode-picker>` redesigned: the three groups of means are checkboxes (partly on, "2 of 3", when some means are left out); beside each name a filter button with a sliders icon opens a modal with the group's means as checkboxes and "Done"; the "details" dropdowns and "Include all" removed. On the search of Ways, of Today when nothing is set up, and in the trip step of the set-up. SPEC-08 rule 9, `<mode-picker>` and an acceptance criterion updated.
- **Why:** Marco, on "Plan a trip": "nascondi i dropdown dei 3 tag, trasforma i 3 bottoni in 3 checkbox e i singoli elementi delle 3 categorie facciamoli diventare accessibili cliccando una i informativa o … icona filtri che aprono una modale e fanno selezionare o deselezionare i singoli elementi".
- **Do not:** bring back the "details" dropdowns under the groups.

## 2026-11-30 00:47

- **Files:** `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-17_trips.md`, `05_Prototype/README.md`, `05_Prototype/components/trip-card.js`, `05_Prototype/components/trip-list.js`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/README.md`, `05_Prototype/html/trips.html`, `05_Prototype/js/common.js`
- **Change:** SPEC-17 carried out on the Trips page, which existed from the first draft: each `<trip-card>` now says how often the trip is made; `<trip-list>` marks the trip followed today and moves the mark when another is chosen; "Rename" opens the name in a field with Save and Cancel; "Delete" asks first with `<confirm-choice>`, removes the trip from the page and, if it was followed, says none is. A global `[hidden]` rule in `style.css` so that hidden elements stay hidden; "1 day a month" in the singular. SPEC-17 (rules 1, 2, 6, components, acceptance criteria with the four current trips) and SPEC-01 (`<trip-card>`, `<trip-list>`) updated.
- **Why:** Marco: "esegui la SPEC-17".

## 2026-11-30 00:41

- **Files:** `04_Specifications/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-16_sessions-still-running.md`, `05_Prototype/README.md`
- **Change:** SPEC-16, sessions still running, paused as SPEC-13: a note at its top (stories F-18, F-21 left without a behaviour), page PG-12 and its line on Today marked paused in SPEC-01 and SPEC-00, the specifications README and the prototype README. Nothing was built for it in the prototype; the specification text is kept.
- **Why:** Marco: "ignoriamo SPEC-16 come fatto per la 13".
- **Do not:** build SPEC-16 or the Sessions page until Marco takes it up again.

## 2026-11-30 00:28

- **Files:** `04_Specifications/SPEC-01_foundation.md`, `05_Prototype/data/README.md`, `05_Prototype/data/profile.js`, `05_Prototype/data/runs.js`, `05_Prototype/instructions/Prototype_Instructions.md`
- **Change:** A fourth trip in the mock profile, T4 "Home to Munich", made 1 day a month: car to Verona Porta Nuova, EuroCity 84 across the Brenner to München Hbf (mock times 09:34 – 15:00, stops Rovereto, Trento, Bolzano, Brennero, Innsbruck, Kufstein, Rosenheim), S-Bahn S3 to Marienplatz, 4 minutes on foot; a new door "Munich, near Marienplatz"; runs `EC84` and `S3-1512` in `runs.js`. The mock profile in SPEC-01 and the persona in the prototype instructions updated.
- **Why:** Marco: "crea uno dei Trips che parte da Verona e va a Monaco di Baviera".

## 2026-11-30 00:18

- **Files:** `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `04_Specifications/SPEC-15_the-route-stays-with-the-driver.md`, `05_Prototype/README.md`, `05_Prototype/components/README.md`, `05_Prototype/components/way-facts.js`, `05_Prototype/components/way-results.js`, `05_Prototype/data/README.md`, `05_Prototype/data/drive.js`, `05_Prototype/data/notifications.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/ways.js`
- **Change:** SPEC-15 built without a page of its own: for a way the commuter drives, its road and the tolls or stickers it needs are shown under the price in the rows of Ways found (`<way-results>`) and on Way detail (`<way-facts>`): "By A4 motorway, Verona – Milan · A4 Verona Sud – Milano Est: toll, paid at the exit, € 13", "No tolls" for the car to the station, "Tolls unknown" when not known. Ways get `route` and `tolls`; `data/drive.js` deleted. The spoken question of a faster route stays a lock-screen message, now leading to Today. SPEC-15 rewritten (rules, pages, components, datasets, acceptance criteria); SPEC-01 and SPEC-00: PG-11 no longer a page, `<route-proposal>`, `<toll-warning>` and `drive` removed; SPEC-08 dataset fields.
- **Why:** Marco: "esegui la SPEC-15 ma facciamo in modo che le informazioni siano inserite nei risultati di una certa tratta, nei pressi del prezzo".

## 2026-11-30 00:09

- **Files:** `04_Specifications/SPEC-14_stop-approaching.md`, `05_Prototype/components/README.md`, `05_Prototype/components/stop-track.js`, `05_Prototype/css/style.css`, `05_Prototype/data/ui_text.js`
- **Change:** `<stop-track>`: "2 stops to Milano Centrale" is now a summary with a chevron, closed until opened; the dots of the stops and the cursor sit on the line of the leg itself, not on a line beside it; each stop ahead shows the minutes to it ("in 5 mins", "now") beside its time, counting down; the warning on the page removed, as it is only a lock-screen message. SPEC-14 rules 1–3, states, `<stop-track>`, simulated event and acceptance criteria updated.
- **Why:** Marco: "fai in modo che la scritta '2 stops to Milano Centrale' sia espandibile con un chevron e i puntini delle fermate siano sulla linea della leg, non un'altra linea a fianco. Il messaggio '… Get ready to get off.' compare solo sul lock screen … vicino all'orario c'è anche un countdown di minuti con scritto 'in 5 mins'".

## 2026-11-30 00:01

- **Files:** `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-14_stop-approaching.md`, `05_Prototype/README.md`, `05_Prototype/components/README.md`, `05_Prototype/components/stop-line.js`, `05_Prototype/components/stop-watch.js`, `05_Prototype/components/today-trip.js`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/data/notifications.js`, `05_Prototype/data/screens.js`, `05_Prototype/data/stop.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/README.md`, `05_Prototype/html/stop.html`, `05_Prototype/html/today.html`, `05_Prototype/js/README.md`, `05_Prototype/js/stop.js`, `05_Prototype/components/stop-track.js`
- **Change:** The Stop page of SPEC-14 dropped (`stop.html`, `stop.js`, `<stop-watch>`, `<stop-line>` deleted). In its place `<stop-track>` on the leg in progress of Today: the stops still to come to the commuter's stop, one under the other on the line of the leg, a small cursor that moves along them by simulated minutes, a delay marked on each stop name ("+18 min", planned time struck through), and the warning when the cursor is 5 minutes from the stop. The stop message now leads to Today. SPEC-14 rewritten to match (rules, pages, components, simulated events, acceptance criteria; setting the stop when boarding dropped); SPEC-01 and SPEC-00: PG-10 no longer a page.
- **Why:** Marco: "facciamolo come Google Maps con le fermate mancanti alla destinazione e un piccolo cursore si muove lungo le fermate, così ci risparmiamo una schermata apposita. Segniamo eventuali ritardi sul nome della fermata".
- **Do not:** bring back a page of its own for the stop approaching.

## 2026-11-29 23:44

- **Files:** `05_Prototype/css/style.css`, `05_Prototype/components/leg-map.js`, `05_Prototype/components/route-map.js`, `05_Prototype/Accessibility_report.md`, `06_Design/Style.md`
- **Change:** Accessibility doubts decided. Dark text on the green band (`--colour-brand-text` `#ffffff` → `#1c1c1e`; the focus ring on the lock screen keeps white). Tram and scooter colours darkened (`#d9730d` → `#b35f0b`, `#2a9d8f` → `#238277`). Station labels on the maps 9 → 13 units with a white halo; `<leg-map>` and `<route-map>` keep labels inside the map and off the stops, events, vehicle and commuter. Text links left as they are. Report A11Y-18 to A11Y-21 and its doubts 1, 2, 9, 10 closed; Style.md colours and its open question 1 updated.
- **Why:** Marco: "1b, 2a, sistema le etichette delle mappe, lascia i link".

## 2026-11-29 23:39

- **Files:** `05_Prototype/html/today.html`, `04_Specifications/SPEC-04_todays-trip-at-a-glance.md`, `06_Design/Style.md`
- **Change:** The dark blue override of Today (entry of 2026-11-29 17:39) removed: the band and the accent of Today are green again, as on the other screens. The "Style" bullet of SPEC-04 and the note in Style.md removed.
- **Why:** Marco: "Riporta i colori di Today al colore verde delle altre schermate"; reason not stated.
- **Do not:** give Today its own colours; it uses the green of Style.md like every other screen.

## 2026-11-29 23:33

- **Files:** `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-14_stop-approaching.md`, `05_Prototype/README.md`, `05_Prototype/components/README.md`, `05_Prototype/components/today-trip.js`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/data/notifications.js`, `05_Prototype/data/screens.js`, `05_Prototype/data/stop.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/README.md`, `05_Prototype/html/today.html`, `05_Prototype/js/README.md`, `05_Prototype/components/stop-line.js`, `05_Prototype/components/stop-watch.js`, `05_Prototype/html/stop.html`, `05_Prototype/js/stop.js`
- **Change:** SPEC-14 built: page Stop (`stop.html`, `<stop-watch>`) for the leg in progress of today's trip, or the next leg with a run: the run, the state of the watch, the stop to get off from the trip (changeable when boarding), when the commuter is told (5 minutes before, repeated every 2 minutes up to 3 times, provisional OQ-29) and on which channels, the stops to come with expected times; a "Simulate" box for the warning, its repeats and the arrival. On Today, `<stop-line>` on the leg in progress with a run. Dataset `stop` reduced to the timing and the channels that need no looking; the lock-screen stop message now names Milano Centrale and opens the Stop page. SPEC-14 (start, pages, components, dataset, simulated events, things going wrong, acceptance criteria) and SPEC-00 updated.
- **Why:** Marco: "esegui la SPEC-14".

## 2026-11-29 23:30

- **Files:** `04_Specifications/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-13_the-station-ahead.md`, `05_Prototype/README.md`, `05_Prototype/components/README.md`, `05_Prototype/components/station-alert.js`, `05_Prototype/components/station-lines.js`, `05_Prototype/components/station-state.js`, `05_Prototype/components/today-trip.js`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/data/notifications.js`, `05_Prototype/data/screens.js`, `05_Prototype/data/stations.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/README.md`, `05_Prototype/html/station.html`, `05_Prototype/html/today.html`, `05_Prototype/html/way.html`, `05_Prototype/js/README.md`, `05_Prototype/js/common.js`, `05_Prototype/js/station.js`, `05_Prototype/js/way.js`
- **Change:** The build of SPEC-13 of the previous change undone: the Station page, `<station-state>`, `<station-lines>`, `<station-alert>`, `station.js`, the lines on Today and Way detail, the lock-screen message, the scenario changes of `stations.js`, `Proto.stationFact`, and the rows of the READMEs. SPEC-13 marked paused at its top; SPEC-01 and SPEC-00 mark page PG-09 and the holdings of SPEC-13 on Today and Way detail as paused; the specifications README too. The specification text is kept.
- **Why:** Marco: "metti questa spec in pausa, non inseriamola, perché sono cose che a me non interessano, sono cose secondarie".
- **Do not:** build SPEC-13 or the Station page until Marco takes it up again.

## 2026-11-29 23:08

- **Files:** `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-13_the-station-ahead.md`, `05_Prototype/README.md`, `05_Prototype/components/README.md`, `05_Prototype/components/today-trip.js`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/data/notifications.js`, `05_Prototype/data/screens.js`, `05_Prototype/data/stations.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/README.md`, `05_Prototype/html/today.html`, `05_Prototype/html/way.html`, `05_Prototype/js/README.md`, `05_Prototype/js/common.js`, `05_Prototype/js/way.js`, `05_Prototype/components/station-alert.js`, `05_Prototype/components/station-lines.js`, `05_Prototype/components/station-state.js`, `05_Prototype/html/station.html`, `05_Prototype/js/station.js`
- **Change:** SPEC-13 built: page Station (`station.html`, `<station-state>`): parking, bike places, staff, light, lifts at the hour of the trip, each fact with source and age, a failing one marked, the lifts under "Show anyway" when step-free access is not a need; the other stations under it (`<station-lines>`, also on Way detail). On Today, `<station-alert>` on the leg that reaches a station: in the scenarios late and cancelled the station car park of Verona is full, shown on the car leg and as a lock-screen message, with another car park 6 minutes away. Dataset `stations` with `fails` and `by_scenario`; helper `Proto.stationFact`. SPEC-13 (pages, components, dataset, simulated event, acceptance criteria) and SPEC-00 updated.
- **Why:** Marco: "esegui la SPEC-13".

## 2026-11-29 23:05

- **Files:** `04_Specifications/SPEC-12_compensation-from-the-trip.md`, `05_Prototype/components/README.md`, `05_Prototype/components/claim-conditions.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/README.md`
- **Change:** In the modal of Claims, the message that the commuter will be taken to the operator's website to file the claim is shown at once, above the button, now called "File claim", which does nothing in the prototype. SPEC-12 rules 3 and 4, `<claim-conditions>`, simulated events and acceptance criteria corrected.
- **Why:** Marco, correcting the build: the modal warns the user that they will be sent to the operator's website, and clicking "File claim" does nothing.

## 2026-11-29 22:56

- **Files:** `04_Specifications/01_Open_Questions/00_Open_questions_index.md`, `04_Specifications/01_Open_Questions/OQ-27_claims-on-tickets-from-a-seller.md`, `04_Specifications/01_Open_Questions/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-12_compensation-from-the-trip.md`, `05_Prototype/README.md`, `05_Prototype/components/README.md`, `05_Prototype/components/ticket-list.js`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/data/claims.js`, `05_Prototype/data/notifications.js`, `05_Prototype/data/screens.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/html/README.md`, `05_Prototype/js/README.md`, `05_Prototype/components/claim-conditions.js`, `05_Prototype/components/claim-list.js`, `05_Prototype/html/claims.html`, `05_Prototype/js/claims.js`
- **Change:** SPEC-12 built: page Claims (`claims.html`), reached from a link under the tickets and from a lock-screen message. `<claim-list>` shows the past trips with a delay; "Ask for compensation" only where the delay meets the operator's conditions (dataset `claims` rewritten with two operators, their shares, conditions and website, four trips). `<claim-conditions>` is a modal with the conditions, the ticket and "Request on the operator's website", which only says the request is made there. SPEC-12 rewritten to match (rules 1–4, states, architecture, acceptance criteria, F-16 covered in part); `<claim-prepared>`, claim states and the simulated answer removed. SPEC-01 and SPEC-00: page PG-08 and components. OQ-27 decided.
- **Why:** Marco: "esegui la SPEC-12, però fai in modo che compaia una CTA (ask for compensation) solo per le tratte che hanno un ritardo o corrispondono alle condizioni delle singole compagnie … si apre una modale che spiega le condizioni e c'è una CTA ulteriore per fare una request direttamente sul sito della compagnia, inserisci un messaggio che dica questo e poi non sviluppiamo nulla di più".
- **Do not:** fill, send or follow the claim inside the product.

## 2026-11-29 23:31

- **Files:** `.claude/agents/accessibility.md`, `05_Prototype/Accessibility_report.md`, `05_Prototype/css/style.css`, `05_Prototype/README.md`, `06_Design/Style.md`, `AGENTS.md`
- **Change:** File created: the accessibility agent (WCAG 2.2 AA, mobile 390 × 844 reference: font sizes, 44px targets, contrast, reflow at 320px, focus), which writes its report in a file created: `Accessibility_report.md` (A11Y-01 to A11Y-23, doubts for Marco). Applied in `style.css`: type larger (body 17px, smallest text 14px, titles up), `--target` 44px on pills, buttons, fields, chips, steps, disclosures and checkbox rows, a visible focus ring, completed legs grey instead of faded, the phone frame dropped below 440px wide. Style.md typography and tokens updated to match. Open, waiting for Marco: white on the green band (2.4:1), tram and scooter segments (3.3:1), map labels, text links. AGENTS.md instruction 54; 42 noted as updated.
- **Why:** Marco: "mi sembra che gli elementi sono troppo piccoli per quella dimensione. Crea un agente dedicato all'accessibilità … almeno ad un livello AA"; "fagli creare un report delle irregolarità e delle azioni per risolverle, se ci sono dei dubbi fammi sapere".

## 2026-11-29 22:42

- **Files:** `04_Specifications/SPEC-01_foundation.md`, `05_Prototype/components/README.md`, `05_Prototype/components/scenario-switch.js`, `05_Prototype/css/style.css`, `05_Prototype/data/config.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/instructions/Prototype_Instructions.md`, `05_Prototype/js/common.js`
- **Change:** The configurator gains a View choice (`?view=`, default `mobile` in `config.js`). Mobile: the bar at the top and the page under it in a phone frame of 390 × 844 CSS px with a thick border. Desktop: the page at full width and the configurator behind a gear top right, invisible until hovered or focused, that drops the bar down. The view is kept from screen to screen. SPEC-01 (`<scenario-switch>`, `config`) and the prototype instructions updated; "where it goes on a phone is to be designed" removed.
- **Why:** Marco: "farei uno switch anche per mobile e desktop … se è mobile si vedono i controlli e subito sotto la schermata dentro una specie di mock-up … desktop … un'iconcina di un ingranaggio traslucida in alto a destra … scende giù il menu con il configuratore … e poi scompare".

## 2026-11-29 22:41

- **Files:** `04_Specifications/SPEC-08_every-way-door-to-door.md`, `05_Prototype/components/way-results.js`
- **Change:** The car the whole way stays among the ways found when cars are included, but is never marked "Best for you": `<way-results>` leaves it out of the best; SPEC-08 rule 12 and a new acceptance criterion.
- **Why:** Marco, choosing between removing it (and leaving story F-10 unanswered) and keeping it: "la 2, tienila ma mai come best for you"; earlier: nobody would use the app to be told to make the whole trip by car.

## 2026-11-29 22:36

- **Files:** `02_Analysis/01_Touchpoints/TP-046_choosing-bike-car-station.md`, `04_Specifications/01_Open_Questions/00_Open_questions_index.md`, `04_Specifications/01_Open_Questions/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `05_Prototype/components/README.md`, `05_Prototype/components/mode-picker.js`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/data/modes.js`, `05_Prototype/data/ui_text.js`, `Index.md`, `04_Specifications/01_Open_Questions/OQ-39_own-or-shared-bike-and-scooter.md`
- **Change:** The means regrouped as Citymapper has them: public transport; cars (car, car sharing, ride sharing, taxi); bikes and scooters (bike, e-scooter, moped), with own and shared no longer told apart. `<mode-picker>` shows only the three groups as chips, each with "Details" to leave out one means; a group partly on is marked "2 of 3". File created: OQ-39, own or shared bike and scooter (research: partly, through TP-046), linked from SPEC-08, SPEC-01, SPEC-00, the open questions index (39) and README, TP-046, `Index.md`. SPEC-08: rule 9, `<mode-picker>`, `modes`, an acceptance criterion; Out of scope: offering a ride on BlaBlaCar, for a second release.
- **Why:** Marco: "facciamo come fa Citymapper … deve poter specificare, magari nelle impostazioni, se usa una bici di proprietà o qualcosa di floating … teniamo aperto"; on the ride offered on BlaBlaCar: "non mettiamolo, perché non è emersa dalla ricerca … facciamo in un secondo release".
- **Do not:** split the means into own and shared vehicles, or build the ride offered on BlaBlaCar, before Marco decides OQ-39 and the second release.

## 2026-11-29 21:36

- **Files:** `02_Analysis/01_Touchpoints/TP-079_sitting-traffic-nothing-else.md`, `04_Specifications/01_Open_Questions/00_Open_questions_index.md`, `04_Specifications/01_Open_Questions/OQ-34_days-of-travel-with-a-list-of-trips.md`, `04_Specifications/01_Open_Questions/OQ-35_problems-on-car-and-walking-legs.md`, `04_Specifications/01_Open_Questions/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-02_real-state-of-the-run.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `Index.md`, `04_Specifications/01_Open_Questions/OQ-38_city-traffic-on-the-legs-in-a-city.md`
- **Change:** File created: OQ-38, city traffic on the legs inside a city, partly decided (the options available in the city are shown as the alternatives elsewhere, SPEC-02 rule 20); open: the source of the traffic, how much slower counts, whether the commuter is told before leaving. Chain to the research through TP-079, the interview notes it quotes, GR-035 and AP-027; research: partly. Linked from SPEC-08 and SPEC-02 (Open questions, Connections, related), SPEC-00, the open questions index (count now 38: 2 supported, 11 partly, 25 not supported) and README, OQ-35, TP-079, `Index.md`. OQ-34 state set to partly decided, matching its decision of the previous change.
- **Why:** Marco: "apri la domanda aperta sul traffico cittadino: … il traffico cittadino avrà le opzioni disponibili in città, quindi verranno visualizzate le opzioni come fatto nelle altre occasioni".

## 2026-11-29 21:28

- **Files:** `04_Specifications/SPEC-08_every-way-door-to-door.md`, `05_Prototype/components/README.md`, `05_Prototype/components/mode-picker.js`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/data/modes.js`, `05_Prototype/data/ways.js`
- **Change:** The means of transport of the search and of the set-up split into three groups, each with its own checkbox: public transport (high-speed, regional, underground, tram, local bus, coach), cars and scooters (own car, ride sharing, car sharing, scooter own or shared, taxi), bikes and e-scooters (own bike, shared bike, e-scooter), the last only for legs inside a city. "Shared scooter or bike" split into shared bike and e-scooter; way W7 uses an e-scooter. SPEC-08: rule 9 rewritten, rule 15 added (walking the whole way only when sensible, provisional 30 minutes), `<mode-picker>` and `modes` described with the groups, three acceptance criteria.
- **Why:** Marco: "non mettiamo tutti i means of transport insieme, ma dividiamo in mezzi pubblici, automobili e biciclette"; the bike as a substitute for the legs that are not main, because of city traffic; walking shown for long trips, as Google does, "è una minchiata".

## 2026-11-29 21:26

- **Files:** `04_Specifications/01_Open_Questions/OQ-34_days-of-travel-with-a-list-of-trips.md`, `04_Specifications/README.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-08_every-way-door-to-door.md`, `04_Specifications/SPEC-11_the-fare-that-fits-the-days.md`, `04_Specifications/SPEC-17_trips.md`, `05_Prototype/README.md`, `05_Prototype/components/README.md`, `05_Prototype/components/alert-log.js`, `05_Prototype/components/fare-advice.js`, `05_Prototype/components/first-trip-cta.js`, `05_Prototype/components/trip-list.js`, `05_Prototype/components/way-card.js`, `05_Prototype/components/way-results.js`, `05_Prototype/components/way-search.js`, `05_Prototype/css/style.css`, `05_Prototype/data/README.md`, `05_Prototype/data/fares.js`, `05_Prototype/data/profile.js`, `05_Prototype/data/screens.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/ways.js`, `05_Prototype/html/README.md`, `05_Prototype/html/today.html`, `05_Prototype/html/way.html`, `05_Prototype/html/ways.html`, `05_Prototype/js/README.md`, `05_Prototype/js/alerts.js`, `05_Prototype/js/common.js`, `05_Prototype/js/today.js`, `05_Prototype/js/trips.js`, `05_Prototype/js/way.js`, `05_Prototype/js/ways.js`, `06_Design/Style.md`, `05_Prototype/components/mode-picker.js`, `05_Prototype/components/setup-flow.js`, `05_Prototype/components/trip-repeat.js`, `05_Prototype/components/way-actions.js`, `05_Prototype/components/way-facts.js`, `05_Prototype/data/modes.js`, `05_Prototype/html/results.html`, `05_Prototype/html/setup.html`, `05_Prototype/js/results.js`, `05_Prototype/js/setup.js`
- **Change:** Set-up page built (`setup.html`, `<setup-flow>`): doors; trip, with the means of transport (`<mode-picker>`, all included, BlaBlaCar, Lime and the others among them), "Find the ways" and one way picked; how often (`<trip-repeat>`: once, set weekdays, some days a week, some days a month); own rules; needs; channels; position; what was set. The search results moved off Ways to a new page, Ways found (PG-18, `results.html`), as compact rows (legs with means and distance, times, length, price), the best for the commuter first with why, and what the search found inside BlaBlaCar or Lime; Ways keeps only the search. "Take this way today" and "Save to your trips" moved to Way detail (`<way-actions>`, with `<way-facts>` for what the row leaves out); saving opens the set-up at How often. `<way-card>` deleted. Each trip has `repeat` in place of `expected_days`, and `profile.days` is gone: the days of travel are the weekdays of the trip followed. Dataset `modes`, ways W1–W7 with `modes`, `fare`, `searched`. Two colour tokens (tram, scooter). Specifications carried along: SPEC-01 (IA with PG-18, start page, set-up steps 2 and 3, components, profile), SPEC-08 (rules 2, 6, 9, 11–14, architecture, acceptance criteria), SPEC-11, SPEC-17 (rules 5, 7), SPEC-00, OQ-34 decided.
- **Why:** Marco: "costruisci la pagina Set-up … i risultati me li devi far vedere non dentro Ways ma in una pagina apposita … molto più piccoli … car 165 km, bus 25 km, regional, M2 … selezionare quali tipi di trasporto … come fa Google Maps … inclusi tutti i mezzi di trasporto, anche Lime, BlaBlaCar … il risultato migliore che corrisponde ai miei dati impostati … impostare se un viaggio one shot oppure … tutti i giorni della settimana, un giorno alla settimana, quali giorni".
- **Do not:** show the ways found on the Ways page, or the long cards of `<way-card>` in the list of ways found.

## 2026-11-29 21:07

- **Files:** `05_Prototype/components/fare-advice.js` (created), `05_Prototype/html/tickets.html`, `05_Prototype/js/tickets.js`, `05_Prototype/data/fares.js`, `05_Prototype/data/profile.js`, `05_Prototype/data/notifications.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/data/screens.js`, `05_Prototype/README.md`, `05_Prototype/components/README.md`, `05_Prototype/data/README.md`, `04_Specifications/SPEC-11_the-fare-that-fits-the-days.md`, `04_Specifications/SPEC-01_foundation.md`, `04_Specifications/SPEC-17_trips.md`, `04_Specifications/SPEC-00_overview.md`, `04_Specifications/01_Open_Questions/OQ-34_days-of-travel-with-a-list-of-trips.md`
- **Change:** SPEC-11 built on Tickets, below the tickets: `<fare-advice>` shows the trip followed, the days the commuter said they expect, the days travelled in 4 weeks with one day less or more, the cost of single tickets, carnet and pass for those days, the cheapest and the saving against the fare held; with nothing set up, `<missing-setup>`. Each trip gets `expected_days{n, per}` (days a week or a month), asked when the trip is entered: SPEC-01 Initial set-up step 2, the profile dataset, the set-up table and Provides; SPEC-17 rule 7; SPEC-11 rules 1 and 5, components, datasets, acceptance criteria; SPEC-00 a dependency row; OQ-34 decided in part. A lock-screen message that the fare no longer fits (provisional, OQ-26).
- **Why:** Marco: "esegui la SPEC-11 … che venga chiesto … quanti giorni pensi di fare questo viaggio, perché in base a quello si può capire se prendere un carnet, un abbonamento mensile … questo dovrebbe andare nella spec della creazione del viaggio da zero".

## 2026-11-29 17:39

- **Files:** `05_Prototype/html/today.html`, `04_Specifications/SPEC-04_todays-trip-at-a-glance.md`, `06_Design/Style.md`
- **Change:** On Today only, the green of the band (`--colour-brand`, `--colour-brand-field`) and of the accent (`--colour-accent`) swapped for a dark blue (`#1b3a6b`, `#16305a`) by an override in the page's head; "on time" (`--colour-ok`) and the underground line keep their green. SPEC-04 Architecture gets a "Style" bullet; Style.md a note under the colour tokens.
- **Why:** Marco: "Cambia il verde con un blu scuro all'interno del file 05_Prototype/html/today.html"; reason not stated.

## 2026-11-23 21:46

- **Files:** `AGENTS.md`
- **Change:** Log entry 53 added: every instruction given while refining the prototype is carried into the specifications in the same change, so that the specifications end up matching the pages and features of the prototype exactly.
- **Why:** Marco: "da oggi in poi fai in modo di modificare e aggiornare le spec in base alle istruzioni che ti darò rifinendo il prototipo, in modo che poi alla fine le specifiche corrispondano esattamente alle pagine e alle feature del prototipo".

## 2026-11-23 21:42

- **Files:** `04_Specifications/SPEC-04_todays-trip-at-a-glance.md`, `SPEC-07_the-connection-ahead.md`, `SPEC-08_every-way-door-to-door.md`, `SPEC-09_times-that-can-be-kept.md`, `SPEC-10_tickets-that-work-when-needed.md`, `SPEC-00_overview.md`
- **Change:** SPEC-03 to SPEC-10 checked against Marco's changes in the commits since the build of SPEC-02. Two kinds of gap filled. First, changes made by hand on the prototype that had not reached SPEC-04: the line after an alternative is chosen, with the way back to the planned trip (rule 5); the box of the arrival after the last leg with "Share updates" and "How long each leg really takes" (rule 10); "Plan a trip" when nothing is set up; components `<share-updates>`, `<way-search>`, `<first-trip-cta>`. Second, Marco's moodboard notes: legs of Today on a vertical line and the card of the leg under way on the lock screen (SPEC-04 rules 11 and 12, `<lock-trip-card>`); the stops left before the change (SPEC-07 rule 6); choosing the means and the ways on one time axis (SPEC-08 rules 9 and 10); the map with the floating card of the way, pulled up for the legs (SPEC-09 rule 6, `<way-summary>`, `<route-map>` reused); more than one way to pay (SPEC-10 rule 6, `<payment-methods>`, dataset `payments`). New acceptance criteria for each. SPEC-00: rows for the new components and dataset, users of `<way-search>` and `<route-map>`. SPEC-03, SPEC-05 and SPEC-06 already matched the commits.
- **Why:** Marco: "vedi di aggiornare anche le spec dalla 03 alla 10 con le modifiche che ti ho dato, dando un'occhiata ai commit vecchi dal commit 'Prototype: build SPEC 02...' in avanti".

## 2026-11-23 21:36

- **Files:** `04_Specifications/SPEC-01_foundation.md`, `SPEC-00_overview.md`, `SPEC-02_real-state-of-the-run.md`, `SPEC-04_todays-trip-at-a-glance.md`, `SPEC-08_every-way-door-to-door.md`, `SPEC-09_times-that-can-be-kept.md`, `SPEC-10_tickets-that-work-when-needed.md`, `SPEC-17_trips.md`
- **Change:** The specifications brought in line with the last commits on the prototype. SPEC-01, Architecture: every part of a page is a component, the head included (log 52); five shared components added to the table (`<app-bar>`, `<page-head>`, `<lock-phone>`, `<trip-list>`, `<way-strip>`); a "Style" bullet pointing to `06_Design/Style.md`, with the map first and the card over it; PG-04 no longer names the message prepared for a contact (SPEC-06 changed on 2026-11-22). SPEC-02: rule 6 puts the map first with the card floating over it; `<leg-card>`, `<sources-dialog>`, `<alternative-detail>` added. SPEC-04 and SPEC-17 use `<trip-list>`; SPEC-08 adds `<way-results>` and `<way-strip>`; SPEC-09 `<way-strip>`; SPEC-10 `<ticket-list>`. SPEC-00: ten rows added to the table of components.
- **Why:** Marco: "Aggiorna le specifiche secondo le modifiche che ti ho dato negli ultimi commit".

## 2026-11-23 21:18

- **Files:** `05_Prototype/css/style.css`, `05_Prototype/css/README.md`, `06_Design/Style.md`
- **Change:** The style of the prototype set on the three transit-itinerary screens: white page, white cards with a soft shadow and 1rem corners, a green band at the top with the navigation as pills, white pill buttons, a green primary, rounded type at weight 500, ways as tall segments in the colour of their line, the legs of Today as cards with a coloured line and hollow rings and walking on a dotted line, the map edge to edge with the card over it and its notes above, the map sketches in the warm tones of the reference. `Style.md` revised to match: sources, principles, colour and contrast, type, shape, buttons, tokens, open questions (white on the green band is 2.4).
- **Why:** Marco: "Ho visto il prototipo, non va bene: usa questa schermata per impostare lo stile di tutto" (with the transit-itinerary image).
- **Do not:** go back to the look of Traderepublic (grey page, flat cards, blue accent, bold black titles); it was dropped.

## 2026-11-23 21:06

- **Files:** `05_Prototype/components/` (new: `app-bar.js`, `page-head.js`, `trip-list.js`, `leg-card.js`, `sources-dialog.js`, `alternative-detail.js`, `way-strip.js`, `way-results.js`, `ticket-list.js`, `screen-index.js`, `lock-phone.js`; changed: `way-card.js`, `today-trip.js`, `way-search.js`, `leg-alternatives.js`, `README.md`), `05_Prototype/js/` (every screen script, `common.js`, `README.md`), `05_Prototype/html/` (every screen loads its new components), `05_Prototype/css/style.css`, `05_Prototype/css/README.md`, `05_Prototype/README.md`, `05_Prototype/instructions/Prototype_Instructions.md`, `AGENTS.md`, `06_Design/Style.md`, `06_Design/Style_instructions.md`
- **Change:** Everything the screen scripts built by hand (app bar, page heads, lists of trips, ways and tickets, leg cards, the sources dialog, the alternative's page, the start page, the phone of the lock screen) moved into eleven new web components; the scripts now only place components. The text of every screen is unchanged. Then `06_Design/Style.md` applied: its tokens in `:root`, type, flat cards, chips in the app bar, buttons and fields, legs of Today on a line in the colour of each means, ways as rows of coloured segments, on Run the map first with the card floating over it. Instructions sections 3 and 4 and `AGENTS.md` log 52 record the rule. The dates of `Style.md` and `Style_instructions.md` and of their two log entries below corrected to the commit times (20:47, 20:42): they had been estimated, not taken from the clock.
- **Why:** Marco: "Verifica che ogni pagina del prototipo utilizzi i web components, se trovi degli elementi hardcoded nelle pagine sostituiscili con un web component, se non esiste il web component crea un nuovo web component. Dopo averlo fatto, applica 06_Design/Style.md ai web component e alle pagine."

## 2026-11-23 20:47

- **Files:** `06_Design/Style.md`
- **Change:** File created: the style of the prototype (principles, colour with contrast ratios, typography, spacing, shape, icons, motion, eleven components placed on the pages of SPEC-01, the `:root` tokens, open questions), from the nine selected moodboard images and Marco's notes, following `06_Design/Style_instructions.md`.
- **Why:** Marco: "Ok esegui 06_Design/Style_instructions.md".

## 2026-11-23 20:42

- **Files:** `06_Design/Style_instructions.md`
- **Change:** File created: instructions for an agent to write `06_Design/Style.md`, the base of the design library, from the images in `01_Moodboard/Selected_Style/` and Marco's note on each.
- **Why:** Marco asked for an instructions file that creates `Style.md` from the style of the selected images, analysed as a senior UX/UI designer setting up a design library, and from the notes on each image; reason not stated.

## 2026-11-23 20:37

- **Files:** `06_Design/01_Moodboard/Selected_Style/` (9 image folders), `06_Design/01_Moodboard/Not_Selected/` (3 image folders)
- **Change:** The moodboard folders whose note Marco filled in moved to `Selected_Style/`, the ones with an empty note to `Not_Selected/`. The commit also carries Marco's own notes and his deletion of the duplicate `(1)` and `(2)` folders.
- **Why:** Marco: "Prendi le sottocartelle di moodboard a cui ho inserito una nota nel file md all'interno e spostale in una cartella "selected style", le altre mettile in "Not Selected"".

## 2026-11-23 20:26

- **Files:** `06_Design/01_Moodboard/Traderepublic_1/`, `06_Design/01_Moodboard/Traderepublic_2/`, each with its image and an empty `.md` of the same name
- **Change:** The two new moodboard images moved into a subfolder each, next to an empty Markdown file, as for the others.
- **Why:** Marco: "Ti ho aggiunto due file nella cartella moodboard fai come per gli altri le sottocartelle".

## 2026-11-23 19:59

- **Files:** `06_Design/01_Moodboard/<image name>/` (13 folders, one per moodboard image), each with its image and an empty `<image name>.md`
- **Change:** Every image of the moodboard moved into a subfolder with its own name, next to an empty Markdown file with the same name.
- **Why:** Marco: "Una per ogni file immagine dentro a moodboard con lo stesso nome in cui salverai l'immagine e un file md vuoto per ogni sottocartella, dopo ci scriverò delle cose entro".

## 2026-11-23 18:54

- **Files:** `AGENTS.md`
- **Change:** Log entry 51 added: the rule that the user writes the message, never prescribed, holds only for sharing updates (SPEC-06); for any other prefilled or prescribed message, ask Marco each time.
- **Why:** Marco: "per ora lasciamolo solo per lo share, ma non credo servirà, chiedimelo ogni volta che serve".

## 2026-11-22 18:32

- **Files:** created `05_Prototype/html/way.html`, `tickets.html`, `05_Prototype/js/way.js`, `tickets.js`, `05_Prototype/components/works-note.js`, `leg-timing.js`, `change-tightness.js`, `way-booking.js`, `ticket-card.js`, `ticket-show.js`, `ticket-move.js`, `ticket-entry.js`; changed `05_Prototype/data/timing.js`, `tickets.js`, `ways.js`, `config.js`, `screens.js`, `ui_text.js`, `connections.js`, `runs.js`, `05_Prototype/js/common.js`, `05_Prototype/components/scenario-switch.js`, `way-card.js`, `today-trip.js`, `05_Prototype/html/today.html`, `05_Prototype/css/style.css`, `05_Prototype/instructions/Prototype_Instructions.md`, the READMEs of `05_Prototype/`, `html/`, `js/`, `components/`, `data/`; `04_Specifications/SPEC-09_times-that-can-be-kept.md`, `SPEC-10_tickets-that-work-when-needed.md`, `SPEC-01_foundation.md`, `SPEC-00_overview.md`
- **Change:** SPEC-09 built on page PG-06, Way detail: today's trip (car, 9707, M2, on foot) at the length each part really takes, with sources; the arrival planned 09:20, expected 09:27, 09:37 with the works from 30 Nov; how tight the change at Milano Centrale is (4 minutes to spare on paper, 2 short of the commuter's 10 with the usual +6, so the planner counts on the next M2). Reached from "Real times and booking" on each way and from "How long each leg really takes" in the arrival box on Today. SPEC-10 built: booking a way as one journey on Way detail (one price, asked first, nothing paid; the car way has nothing to book), and page PG-07, Tickets: show in one step, move with the cost before yes, a seller that does not allow moving said so, adding a ticket bought elsewhere (not kept). No signal is a choice of the configurator, not a control on the page. `<tightness>` renamed `<change-tightness>`, since a web component needs a hyphen. Mock timing and tickets made consistent with today's trip.
- **Why:** Marco: "Fatto questo procedi anche con Spec 09 e 10 e poi committa" (following the foundation, AGENTS.md log 50). No signal moved to the configurator by the agent, after Marco's direction of 2026-11-21 against simulating controls on the pages.

## 2026-11-22 18:27

- **Files:** created `05_Prototype/data/places.js`; changed `05_Prototype/components/way-search.js`, `05_Prototype/js/ways.js`, `today.js`, `05_Prototype/html/ways.html`, `today.html`, `05_Prototype/data/ui_text.js`, the READMEs of `05_Prototype/data/` and `components/`; `04_Specifications/SPEC-08_every-way-door-to-door.md`, `SPEC-01_foundation.md`, `SPEC-00_overview.md`
- **Change:** From and To of the search are typed with suggestions, as in an address search: the favourite addresses (the doors of the set-up, marked ★) first, then the addresses and stations of `places.js`; no favourites before the set-up. The doors of SPEC-01 become the favourite addresses, as many as the commuter wants. On Today with nothing set up, the same search under "Plan a trip" replaces "Find a way now" and opens the Ways page with the search.
- **Why:** Marco: use the search like Google's, with address autocomplete; the user can enter favourite addresses in their settings, offered in the autocomplete list; use the same features of SPEC-08 to start planning the trip when there is no trip on Today.
- **Do not:** go back to choosing From and To from a fixed list of doors.

## 2026-11-22 18:07

- **Files:** created `05_Prototype/html/ways.html`, `05_Prototype/js/ways.js`, `05_Prototype/components/way-card.js`, `way-search.js`; changed `05_Prototype/data/ways.js`, `ui_text.js`, `screens.js`, `05_Prototype/css/style.css`, the READMEs of `05_Prototype/`, `html/`, `js/`, `components/`, `data/`; `04_Specifications/SPEC-08_every-way-door-to-door.md`, `SPEC-05_ways-out-when-the-trip-breaks.md`, `SPEC-17_trips.md`, `SPEC-01_foundation.md`, `SPEC-00_overview.md`
- **Change:** SPEC-08 built on page PG-05, Ways, following SPEC-01: a search with the two doors, the day, and leave after or arrive by; six mock ways from the Verona home to the Milan apartment side by side (car and the 9707, bus and a regional, Italo sold out, bus and coach, a shared car, the car the whole way), each with legs, times, price (unknown parts said so), who runs it, how full, the way back home leaving at 18:00, and its source; arrive by puts the closest arrival first and marks late ones, leave after the earliest departure; a sold-out way goes last. "Take this way today" (asked first) and "Save to your trips" say so and are not kept. Three changes to the spec agreed with Marco: leave after or arrive by in the search; a way is saved to the trips (SPEC-17), not as the usual trip in the set-up (`<save-usual>` dropped); SPEC-05 no longer takes ways from SPEC-08, since its ways out are the alternatives on Run.
- **Why:** Marco asked where the planning of SPEC-08 starts; the agent pointed out the three gaps and Marco answered "vai": carry out SPEC-08 with them (AGENTS.md log 50).

## 2026-11-22 17:32

- **Files:** created `05_Prototype/html/connection.html`, `05_Prototype/js/connection.js`, `05_Prototype/components/connection-state.js`; changed `05_Prototype/data/connections.js`, `notifications.js`, `screens.js`, `ui_text.js`, the READMEs of `05_Prototype/`, `html/`, `js/`, `components/`, `data/`; `04_Specifications/SPEC-07_the-connection-ahead.md`, `SPEC-01_foundation.md`, `SPEC-00_overview.md`, `04_Specifications/01_Open_Questions/OQ-18_asking-a-connection-to-wait.md`, `00_Open_questions_index.md`, `README.md`
- **Change:** SPEC-07 built on page PG-03, Connection, following SPEC-01: the change at Milano Centrale with its state, the incoming run with expected arrival and source, the M2, the way between them, the commuter's minimum change time, what is left over, the next connection that holds with the new arrival at the door, and when the commuter is told on the lock screen; "behind you" once past the change; with the 9707 cancelled, a link to the ways out. Asking the connection to wait (`<wait-request>`, rules 4 and 5, part of F-22) set aside and recorded in SPEC-07 and OQ-18 (decided). The lock-screen message "holds" now only in the on-time scenario, with the 4 minutes of the data.
- **Why:** Marco: carry out SPEC-07 (following the foundation, AGENTS.md log 50). On the request to wait: "Il fatto che un treno aspetti i passeggeri non è realistico, se l'app fosse delle ferrovie potrebbe avere anche senso, ma al momento non lo includerei, segna che lo abbiamo messo in disparte, teniamo solo le info sulla prossima connessione".
- **Do not:** add the request to wait, or an answer from the connecting service, unless Marco brings it back.

## 2026-11-22 17:06

- **Files:** `05_Prototype/components/today-trip.js`, `05_Prototype/js/today.js`, `04_Specifications/SPEC-06_those-waiting-are-told.md`, `SPEC-01_foundation.md`
- **Change:** On Today, "Share updates" moved from under the trip into the box after leg 4 that gives the expected arrival at the door.
- **Why:** Marco: "metti share update nel box sotto la leg 4 con la stima dell'arrivo"; reason not stated.

## 2026-11-22 17:02

- **Files:** created `05_Prototype/components/share-updates.js`, `05_Prototype/data/share.js`; deleted `05_Prototype/html/contacts.html`, `05_Prototype/js/contacts.js`, `05_Prototype/components/contact-list.js`, `contact-messages.js`, `prepared-message.js`, `05_Prototype/data/contacts.js`; changed `05_Prototype/data/ui_text.js`, `screens.js`, `notifications.js`, `05_Prototype/js/today.js`, `run.js`, `05_Prototype/html/today.html`, `run.html`, `05_Prototype/css/style.css`, `05_Prototype/instructions/Prototype_Instructions.md`, the READMEs of `05_Prototype/`, `html/`, `js/`, `components/`, `data/`; `04_Specifications/SPEC-06_those-waiting-are-told.md`, `SPEC-01_foundation.md`, `SPEC-05_ways-out-when-the-trip-breaks.md`, `SPEC-00_overview.md`
- **Change:** SPEC-06 rewritten: a "Share updates" button with the share icon, under the trip on Today and on every leg of Run, opens the phone's share sheet (`navigator.share`) with the trip's title and link; where the browser has none, the prototype draws a sheet of its own (WhatsApp, Messages, Mail, Telegram, Copy link) that sends nothing. Not offered after the trip, on a day with no travel or with nothing set up. The Contacts page (PG-14), the contact list, the messages to contacts and the ready message on the leg that broke are removed; contacts and their consent are taken out of the foundation.
- **Why:** Marco: replace "Tell who waits for you" with something like "Share updates" or a share icon that opens the system share (WhatsApp, mail and so on), so that no contacts have to be entered; on Today and in the legs. The message is written by the user and must not be prescribed, so the "Your trip is broken" box with "Send to Flatmate in Milan" is not needed.
- **Do not:** reintroduce a list of contacts kept in the product, a message written for the commuter, or the Contacts page.

## 2026-11-21 19:38

- **Files:** created `05_Prototype/html/contacts.html`, `05_Prototype/js/contacts.js`, `05_Prototype/components/contact-list.js`, `contact-messages.js`, `prepared-message.js`; changed `05_Prototype/data/contacts.js`, `notifications.js`, `screens.js`, `ui_text.js`, `05_Prototype/js/today.js`, `run.js`, `05_Prototype/html/run.html`, `05_Prototype/css/style.css`, `05_Prototype/instructions/Prototype_Instructions.md`, the READMEs of `05_Prototype/`, `html/`, `js/`, `components/`, `data/`; `04_Specifications/SPEC-06_those-waiting-are-told.md`, `SPEC-01_foundation.md`, `SPEC-05_ways-out-when-the-trip-breaks.md`
- **Change:** SPEC-06 built on page PG-14, Contacts, following SPEC-01 and on what was built: the message ready to send when the trip breaks (with the way chosen once there is one), the contacts with the trip each shares and whether they accepted, adding one (shown, not kept), and what was sent today as the contacts see it, by where the configurator puts the commuter (nothing before the trip, sharing stopped after it). The ready message also sits under the alternatives on the Run page of the leg that broke; Today has "Tell who waits for you". Mock contacts made consistent with today's trip (a flatmate in Milan shares it, the father the return trip, a colleague invited); the message to a contact taken off the commuter's lock screen. No control on the page for a contact accepting.
- **Why:** Marco: carry out SPEC-06 (following the foundation, AGENTS.md log 50), for him to check when he is back; then push, so that everything is recorded.

## 2026-11-21 19:35

- **Files:** created `05_Prototype/html/lockscreen.html`, `05_Prototype/js/lockscreen.js`; deleted `05_Prototype/html/ways_out.html`, `05_Prototype/js/ways_out.js`, `05_Prototype/components/ways-out.js`, `way-card.js`; changed `05_Prototype/components/message-preview.js`, `scenario-switch.js`, `leg-alternatives.js`, `today-trip.js`, `05_Prototype/js/common.js`, `alerts.js`, `run.js`, `today.js`, `05_Prototype/html/alerts.html`, `05_Prototype/data/notifications.js`, `screens.js`, `ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/instructions/Prototype_Instructions.md`, the READMEs of `05_Prototype/`, `html/`, `js/`, `components/`; `04_Specifications/SPEC-05_ways-out-when-the-trip-breaks.md`, `SPEC-01_foundation.md`, `SPEC-02_real-state-of-the-run.md`, `SPEC-04_todays-trip-at-a-glance.md`, and the "Simulate a message" line of `SPEC-03`, `SPEC-06`, `SPEC-07`, `SPEC-11`, `SPEC-14`, `SPEC-15`, `SPEC-16`
- **Change:** "Simulate a message" removed from the pages: the messages are notifications on a fake phone lock screen (`lockscreen.html`), reached from a link in the configurator, each opening its page (`<message-preview>` now draws them). The Ways out page removed: the ways out are the alternatives on the Run page of the leg that broke, with its map, now showing how full each is expected to be and, when the run is cancelled, the last way; the choice "What comes first" (a seat or arriving earlier) removed (SPEC-05 rule 4 removed, rules 6, 8, 9 rewritten). On Today the line "Arrived while closed" above the trip removed: the news sits on the leg that is late or cancelled and leads to that leg on Run; the line at the end of a broken trip leads there too. PG-04 in SPEC-01 is no longer a page of its own.
- **Why:** Marco: no simulated message on the pages, but a lock screen among the visitable pages, reached from the configuration; in Italy a booked train, a coach or BlaBlaCar guarantees a seat and regionals cannot be booked, so "getting a seat" makes no sense; the ways out page should be the same as the detail of the leg at risk; the message belongs on the leg at risk or cancelled, not above the whole trip ("I did not understand why 'arrived while closed'").
- **Do not:** reintroduce "Simulate a message" on the pages, a separate Ways out page, the seat or earlier-arrival choice, or a message line above the trip on Today.

## 2026-11-21 19:18

- **Files:** `05_Prototype/data/ui_text.js`, `05_Prototype/js/common.js`, `today.js`, `run.js`; `04_Specifications/SPEC-04_todays-trip-at-a-glance.md`, `SPEC-01_foundation.md`
- **Change:** On a day with no travel the start page is called "Next trip" instead of "Today's trip" (heading and browser tab), the navigation item Today becomes Next trip, and Run's link back reads "Back to Next trip"; the line under the heading says only the day, date and how far it is. SPEC-04 (When things go wrong, a criterion) and the navigation in SPEC-01.
- **Why:** Marco: when it is not the day of the trip, change Today's trip to Next trip; Today should change accordingly.

## 2026-11-21 19:17

- **Files:** created `05_Prototype/html/ways_out.html`, `05_Prototype/js/ways_out.js`, `05_Prototype/components/way-card.js`, `ways-out.js`; changed `05_Prototype/data/scenarios.js`, `runs.js`, `ways.js`, `notifications.js`, `screens.js`, `ui_text.js`, `05_Prototype/js/common.js`, `run.js`, `today.js`, `alternative.js`, `05_Prototype/components/leg-alternatives.js`, `05_Prototype/html/run.html`, `05_Prototype/css/style.css`, the READMEs of `05_Prototype/`, `html/`, `js/`, `components/`, `data/`; `04_Specifications/SPEC-05_ways-out-when-the-trip-breaks.md`, `SPEC-01_foundation.md`, `SPEC-02_real-state-of-the-run.md`, `SPEC-04_todays-trip-at-a-glance.md`
- **Change:** The mock clock follows where the configurator puts the commuter (an hour per place in each scenario, `times` in `scenarios.js`). SPEC-05 built on page PG-04, Ways out, following SPEC-01 and on what was built: the ways out are the alternatives of the cancelled run, the same as on Run, now with how full each is expected to be and its source, plus a car way from the station car park (SPEC-02 rule 20); where the commuter is comes from the configurator; preference arriving earlier or a seat reorders them; the last way; choosing asks first and continues the trip through `?choice=`, as on Run. Reached from Today, from the message line on Today (messages now carry the page they lead to) and from Run when the run is cancelled. The old `ways.ways_out` list, which no longer matched the trip, replaced by the run and the last way. Ticket validity has a third value, no ticket needed. SPEC-05 rules 6–9 and criteria; SPEC-01, SPEC-02 rule 21, SPEC-04 rule 5 updated.
- **Why:** Marco: fix the clock, which stayed at the scenario's hour wherever the commuter was, then carry out SPEC-05 integrating what was already built (following the foundation, AGENTS.md log 50).

## 2026-11-21 19:07

- **Files:** created `05_Prototype/data/config.js`; changed `05_Prototype/components/scenario-switch.js`, `today-trip.js`, `run-card.js`, `message-preview.js`, `leg-problem.js`, `05_Prototype/js/common.js`, `today.js`, `run.js`, `alternative.js`, `05_Prototype/data/scenarios.js`, `clock.js`, `profile.js`, `ui_text.js`, `05_Prototype/css/style.css`, every page in `05_Prototype/html/` (loads `config.js`), `05_Prototype/instructions/Prototype_Instructions.md`, the READMEs of `html/`, `js/`, `components/`, `data/`; `04_Specifications/SPEC-01_foundation.md`, `SPEC-02_real-state-of-the-run.md`, `SPEC-03_alerts-on-the-usual-trip.md`, `SPEC-04_todays-trip-at-a-glance.md`, `SPEC-08_every-way-door-to-door.md`
- **Change:** A configurator in a bar of its own at the top of every page (`<scenario-switch>`): the scenario, where the commuter is (before the trip at home, leg 1 to 4, after the trip) and travel day or not, kept from page to page in the address; what a page opens on is set by hand in `data/config.js`. Leg and trip states follow where the commuter is (the commuter drawn at the start of the leg in progress); `passenger` and `default` removed from `scenarios.js`. On a day with no travel (Saturday 21 Nov) Today shows "Your next trip: Tuesday 24 Nov, in 3 days" with planned runs. The run choice on Today removed; SPEC-04 rule 4 rewritten: the trip is chosen beforehand and its planned run is taken as the one taken. Recorded in the specifications: strike alerts say whether the run is guaranteed and which alternatives are (SPEC-03 rule 7, SPEC-02 rule 19); alternatives by kind of leg, in a city and between cities, the car between cities as one leg door to door, the matrix still to be made by Marco (SPEC-02 rule 20, SPEC-08 rule 1).
- **Why:** Marco asked for a configurator with scenario, leg and travel day, at the top for desktop (the phone to be seen later), together with a hand-edited file as the course teacher suggested; on a day with no travel he wants to see the next trip. He did not like choosing the run on Today: the commuter chooses the trip beforehand, ticket or not, and the planned run is assumed until it is late or cancelled. He gave the strike example and the alternatives per kind of leg to be recorded in the specifications.
- **Do not:** reintroduce a step on Today to confirm or change the run taken today ("The run you take today", "Take this run instead").

## 2026-11-21 18:51

- **Files:** `05_Prototype/components/today-trip.js`, `05_Prototype/js/today.js`, `05_Prototype/data/ui_text.js`, the READMEs of `05_Prototype/html/` and `components/`
- **Change:** SPEC-04 completed on Today, following SPEC-01, without changing what was built by hand: a leg still to do with other runs of the same means gets "The run you take today", to confirm it or take another, which becomes the trip of the day through the same `?choice=` as an alternative on Run (rule 4); a message that arrived while the product was closed is a line above the trip (SPEC-01, Start page); on a day that is not a travel day, a line says the trip shown is the next travel day's.
- **Why:** Marco: carry out SPEC-04 (following the foundation, AGENTS.md log 50).

## 2026-11-21 18:47

- **Files:** created `05_Prototype/html/alerts.html`, `05_Prototype/js/alerts.js`, `05_Prototype/components/alert-settings.js`, `alert-log.js`, `announced-list.js`; changed `05_Prototype/data/alerts.js`, `screens.js`, `ui_text.js`, `05_Prototype/css/style.css`, the READMEs of `05_Prototype/`, `html/`, `js/`, `components/`, `data/`; `AGENTS.md`
- **Change:** SPEC-03 built on page PG-13, Alerts, following SPEC-01: for the trip followed today and its days, the kinds of event and moments of a travel day as switches (shown, not kept), the alerts sent today in each scenario with time, text and source ("nothing has changed" when none; nothing outside the days of travel), the works and strikes announced and when they are told, the simulated alert from `notifications.alerts`; with nothing set up, the missing usual trip and days; with no channel, a notice. `alerts.js` header now names SPEC-03. AGENTS.md log entry 50.
- **Why:** Marco: carry out SPEC-03 following the foundation; from now on every SPEC he asks to carry out follows the foundation, and a conflict with the changes he asked for by hand is asked first (reason not stated).

## 2026-11-21 18:24

- **Files:** `05_Prototype/components/leg-alternatives.js`, `05_Prototype/js/run.js`, `05_Prototype/data/runs.js`, `ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-02_real-state-of-the-run.md`
- **Change:** On the leg detail: title and subtitle, the state, then the card of the leg and under it the map (order swapped). The alternatives became small slots under the map, in a row that scrolls, at most 8, each with only its kind, arrival time and the time it takes (new field `short` in the alternatives); tapping one draws its route in colour on the map and opens its details under the row, with where it arrives (saying when it is not where the leg was planned to arrive), arrival at the door, ticket and cost, "Choose" and the link to its page. SPEC-02 rules 6 and 13, the component, two acceptance criteria, and a note that the phone layout (fixed map, alternatives on a sheet that scrolls) is to be designed.
- **Why:** Marco asked for the card before the map, and for much smaller alternatives under the map, which switch the route shown on the map when tapped, expand to show a few facts and are confirmed with "Choose"; a wireframe, with the phone layout to be designed later.

## 2026-11-21 18:19

- **Files:** `05_Prototype/data/scenarios.js`, `profile.js`, `ui_text.js`, `05_Prototype/js/common.js`, `run.js`, `05_Prototype/components/today-trip.js`, `leg-map.js`, `05_Prototype/css/style.css`; `04_Specifications/SPEC-01_foundation.md`, `SPEC-04_todays-trip-at-a-glance.md`, `SPEC-02_real-state-of-the-run.md`, `SPEC-00_overview.md`, `01_Open_Questions/OQ-37_legs-moving-on-without-position.md` (new), the index and README of `01_Open_Questions/`; `Index.md`
- **Change:** Legs have three states, to do, in progress, completed: the leg that starts where the commuter's position is is in progress, the legs before it completed, the legs after it to do; before the trip begins, all to do (SPEC-01, States). Today shows the state of each leg next to its name, the leg in progress standing out and the completed ones quieter, without their problems; Run shows the state under the title and, for the leg in progress, the commuter on the map. Mock: where the commuter is in each scenario (at home at 07:20, at Verona Porta Nuova at 07:40), and consent to use the position given in the mock profile. OQ-37 opened: how legs move on without that consent ([not traced]). SPEC-04 rules 7–9 and two criteria, SPEC-02 rule 1 and datasets, SPEC-00 updated.
- **Why:** Marco: when the passenger's position reaches the intermediate destinations, one leg completes and the next becomes active; states to do, in progress, completed.

## 2026-11-21 18:11

- **Files:** created `05_Prototype/data/map_features.js`, `05_Prototype/components/map-base.js`; changed `05_Prototype/components/leg-map.js`, `route-map.js`, `05_Prototype/html/run.html`, `alternative.html`, `05_Prototype/css/style.css`; `04_Specifications/SPEC-02_real-state-of-the-run.md`, `01_Open_Questions/OQ-36_the-map-of-a-route.md`
- **Change:** The map sketches get a grey placeholder background drawn from approximate shapes of real places: Lake Garda and Lake Iseo, the Adige, Adda and Oglio, the Martesana canal, the towns from Milan to Vicenza (with a street grid on city maps), the A4 and the Milan east ring road, the railway lines, and the streets around Loreto and Centrale in Milan and around Porta Nuova in Verona, with their names. Maps now keep the real proportions (a degree of latitude about 1.4 times a degree of longitude), are centred and have a margin, so the land around the route shows; names of the background never cover a stop or the vehicle. OQ-36 records what is known about the cost of maps (Google Maps Platform, Mapbox, OpenStreetMap), with sources.
- **Why:** Marco asked whether maps can be used for free in the real app, and asked for grey placeholder maps that look realistic.

## 2026-11-21 17:53

- **Files:** created `05_Prototype/components/leg-map.js`; changed `05_Prototype/components/leg-alternatives.js`, `05_Prototype/js/run.js`, `05_Prototype/html/run.html`, `05_Prototype/data/runs.js`, `profile.js`, `leg_events.js`, `ui_text.js`, `05_Prototype/css/style.css`, `05_Prototype/components/README.md`; `04_Specifications/SPEC-02_real-state-of-the-run.md`, `SPEC-01_foundation.md`, `SPEC-00_overview.md`, `SPEC-04_todays-trip-at-a-glance.md`, `01_Open_Questions/OQ-35_problems-on-car-and-walking-legs.md`, `OQ-36_the-map-of-a-route.md`
- **Change:** Every leg detail opens with a map (`<leg-map>`): the route in the colour of its means, the stops, the vehicle at its live position (simulated: it starts where the data put it and moves every 3 seconds, with the time of the update), the way the train comes from, and on car or walking legs the blocked point and the way round. When the run is late or cancelled, the alternatives are drawn in grey on the same map and their cards are grey; tapping a card highlights it and draws its route in colour, and shows "Choose", which asks and then updates the trip of today. Mock data: coordinates of stops, legs and events, live positions, the way round Via Padova. SPEC-02: new rule 6 (map), rule 18 (choose from the card), rules renumbered, component, datasets, simulated events, three acceptance criteria; rule numbers cited in SPEC-04, OQ-35 and OQ-36 updated; OQ-36 now covers the live map; SPEC-01 and SPEC-00 updated.
- **Why:** Marco asked for maps with the route in real time on the leg details, with the alternatives in grey, highlighted when tapped, and confirmed with "Choose", so that the trip updates.

## 2026-11-21 17:22

- **Files:** `05_Prototype/js/run.js`, `05_Prototype/components/run-card.js`, `05_Prototype/components/leg-alternatives.js`, `04_Specifications/SPEC-02_real-state-of-the-run.md`
- **Change:** The Run page is headed by the leg ("Leg 1 of 4 · first mile · Car", and under it "Home → Verona Porta Nuova") in place of "State of the run" and the name of the trip; the blue side line, which marks the legs on Today, is no longer drawn inside the detail. Headings shifted to keep their order (run and alternatives as second level). "State of the run" stays only as the title when nothing is set up. SPEC-02 rule 1 says the same.
- **Why:** Marco asked to replace "State of the run / Home to Milan apartment" with the leg and its ends, and to remove the blue line inside the detail, where it makes no sense.

## 2026-11-21 17:17

- **Files:** `05_Prototype/js/run.js`, `05_Prototype/css/style.css`
- **Change:** On the Run page, "Back to Today" moved from the bottom to the top, on the left, above the title, with an arrow (← Back to Today).
- **Why:** Marco asked to put "Back to Today" at the top, with a small arrow on the left.

## 2026-11-21 16:57

- **Files:** `05_Prototype/components/today-trip.js`, `run-stops.js` (new), `trip-card.js`; `05_Prototype/js/run.js`, `today.js`, `alternative.js`; `05_Prototype/html/run.html`, `today.html`; `05_Prototype/data/runs.js`, `ui_text.js`; `05_Prototype/css/style.css`; the READMEs of `05_Prototype/html/` and `components/`; `04_Specifications/SPEC-02_real-state-of-the-run.md`, `SPEC-04_todays-trip-at-a-glance.md`, `SPEC-17_trips.md`, `SPEC-01_foundation.md`, `SPEC-00_overview.md`
- **Change:** Today shows the trip of the day divided into legs, each a section titled "Leg n of 4 · stage · means" with its two ends, its run and state or its means and time, and the problems on it; the name of each leg opens Run on that leg alone. Run now shows one leg: its run card with the stops (planned and expected time of each; new component `<run-stops>`, new field `stops` in the runs), and the alternatives when it is late or cancelled; or the means and time of a leg made on one's own, or the times of a leg chosen from an alternative; with a link back to Today. The other trips moved from Run to Today. After choosing an alternative the commuter lands on Today. SPEC-02 (description, rules renumbered 1–17, pages, components, datasets, acceptance criteria), SPEC-04 (rules 6–7, components, a criterion), SPEC-17, SPEC-01 and SPEC-00 (pages PG-01 and PG-02) updated.
- **Why:** Marco: restore the division into legs on Today; tapping the name of a leg should show only that leg, with its details, such as the planned and actual times of its stops, and the alternatives when it is late or cancelled.

## 2026-11-19 00:13

- **Files:** created `05_Prototype/html/alternative.html`, `05_Prototype/js/alternative.js`, `05_Prototype/components/route-map.js`, `05_Prototype/components/confirm-choice.js`, `04_Specifications/01_Open_Questions/OQ-36_the-map-of-a-route.md`; changed `05_Prototype/js/common.js`, `run.js`, `05_Prototype/components/leg-alternatives.js`, `today-trip.js`, `05_Prototype/html/run.html`, `05_Prototype/data/runs.js`, `ui_text.js`, `screens.js`, `05_Prototype/css/style.css`, the READMEs of `05_Prototype/html/`, `js/`, `components/`; `04_Specifications/SPEC-02_real-state-of-the-run.md`, `SPEC-04_todays-trip-at-a-glance.md`, `SPEC-01_foundation.md`, `SPEC-00_overview.md`, the index and README of `01_Open_Questions/`; `Index.md`
- **Change:** Each alternative for a late or cancelled leg opens a page of its own (PG-17 Alternative): details, a sketch of its route drawn from approximate points (one colour per means, labels that never overlap), the trip as it would become, and the arrival at the door compared with the current one. "Choose this way" asks yes or no (`<confirm-choice>`); after yes, Run and Today follow the alternative, with a line saying what was chosen and a way back to the planned trip; the choice passes in the address (`?choice=HS9707:A4`). Mock data: for each of the four alternatives, the legs to the door (`legs_after`) and the points of the route; with the FlixBus, on foot to Viale Palladio, the coach to Milano Lampugnano, the underground M1 from Lampugnano to Loreto (not the M2: Lampugnano is on the M1), on foot to the apartment, at 11:09 instead of 09:39. SPEC-02 rules 15 and 16, pages, components, datasets, simulated events and three acceptance criteria; SPEC-04 rule 5; SPEC-01 page PG-17 and the choice in the address; OQ-36 opened on the map service ([technology choice open]).
- **Why:** Marco asked to open the details of an alternative, with a map of the route, and to choose it in place of the late or cancelled run, so that the whole trip updates (with the FlixBus to Lampugnano, the underground from Lampugnano instead of Centrale, still to Loreto), to see the difference.

## 2026-11-19 00:02

- **Files:** `AGENTS.md`, `01_Research/02_Plan/02_desk_research_instructions.md`
- **Change:** New instruction 49: after every change, commit but do not push; Marco pushes at the end of the session. Instructions 34 and 47 marked as replaced by 49; the desk research instructions point to 49.
- **Why:** Marco: "Dopo ogni cambiamento fai un commit ma non fare push. I push li faccio io a fine sessione quando spengo il computer o vado a letto."

## 2026-11-18 23:55

- **Files:** created `05_Prototype/data/leg_events.js`, `05_Prototype/components/leg-problem.js`, `04_Specifications/01_Open_Questions/OQ-35_problems-on-car-and-walking-legs.md`; changed `05_Prototype/js/run.js`, `05_Prototype/components/today-trip.js`, `05_Prototype/html/run.html`, `today.html`, `05_Prototype/data/ui_text.js`, `connections.js`, `notifications.js`, `05_Prototype/css/style.css`; `04_Specifications/SPEC-02_real-state-of-the-run.md`, `SPEC-04_todays-trip-at-a-glance.md`, `SPEC-01_foundation.md`, `SPEC-00_overview.md`, the index and README of `01_Open_Questions/`; back-links in the files OQ-35 cites (F-05, F-14b, TP-045, TP-079, TP-108, survey results, GR-035, OR-001); `Index.md`
- **Change:** New use case on car and walking legs: what changes them (traffic or an accident on a car leg, works or a closed street on a walking leg) is shown with the extra minutes, the way round and its source, age and status, never applied (SPEC-02 rule 14, two acceptance criteria; SPEC-04 shows the same on Today). Foundation: component `<leg-problem>`, dataset `leg_events`, traffic and road works among the third-party sources. Mock data: an accident on the ring road in scenario `late` (+10 min, traffic service, reported) and Via Padova closed for works on the walk from Loreto (+3 min, city notice, confirmed); the arrival at the Milan apartment now includes the way round (09:23 on time, 09:39 late). OQ-35 opened: whether commuters want this ([not traced]: F-14b was sent back) and which services would provide the data ([technology choice open]: a traffic service such as Google Maps Platform, TomTom or HERE, the city's open data on road works).
- **Why:** Marco asked that problems on car legs (traffic, accidents) and on walking legs (a street closed for works) be signalled too, as use cases, and asked whether a traffic service could be used.

## 2026-11-18 23:47

- **Files:** `05_Prototype/data/profile.js`, `runs.js`, `connections.js`, `notifications.js`, `ui_text.js`; `05_Prototype/js/run.js`, `05_Prototype/components/today-trip.js`; `05_Prototype/instructions/Prototype_Instructions.md`; `04_Specifications/SPEC-02_real-state-of-the-run.md`, `SPEC-01_foundation.md`
- **Change:** Trip 1 is now Home to Milan apartment, with Marco's legs: 1 car Home → Verona Porta Nuova, 2 train Verona Porta Nuova → Milano Centrale (high-speed 9707), 3 underground M2 Milano Centrale FS → Loreto (new mock run, every 4 minutes; 09:12 on time, 09:28 when the train is late), 4 on foot Loreto → Milan apartment. New door "Milan apartment"; the places of Home and the apartment stay mock until the set-up. The connection, the arrival at the door (09:20 on time, 09:36 late) and the messages follow the new legs. The Run page shows all four legs, each titled with its means of transport ("Leg 1 of 4 · first mile · Car", "Leg 4 of 4 · last mile · On foot"); a leg made on one's own shows its means and time. Today names the destination door. SPEC-02 rule 1 and an acceptance criterion, SPEC-01 mock profile and the prototype instructions updated. Not changed: the datasets of screens not built yet (timing, ways, stations, sessions, contacts) still name the office, the M3 and Repubblica.
- **Why:** Marco asked to add legs 1 and 4 marked with their usual means (car, on foot), and gave the legs of Trip 1, from Home to Milan apartment, with the addresses to be set in the set-up.

## 2026-11-18 23:28

- **Files:** `05_Prototype/js/run.js`, `05_Prototype/components/run-card.js`, `05_Prototype/components/leg-alternatives.js`, `05_Prototype/data/ui_text.js`, `05_Prototype/css/style.css`, `04_Specifications/SPEC-02_real-state-of-the-run.md`
- **Change:** On the Run page each leg with a run is a section of its own, titled "Leg 2 of 4 · main leg" with its two ends and marked by a line on its side; the run card and, when it is late or cancelled, its alternatives sit inside that section, and the next leg starts a new section. Headings shifted one level down inside the sections. SPEC-02 rules 1 and 11 and two acceptance criteria say the same.
- **Why:** Marco: the underground looked like one of the alternatives of the train; the train is one leg, with its alternatives, and the underground another.

## 2026-11-18 23:25

- **Files:** `05_Prototype/data/runs.js`
- **Change:** In scenario `late` the underground leg of Home to office follows the late train: the 9707 reaches Milano Centrale at 09:16, after the 09:10 has left, so the M3 is expected at 09:28 → 09:30, with a fact "Run you can reach: 09:28" (schedule, estimated); Today and Run now agree with the lost connection and the arrival at the office at 09:36.
- **Why:** Marco asked to align the mock data after the agent pointed out that the M3 still showed 09:10 while the connection was lost.

## 2026-11-18 23:23

- **Files:** created `05_Prototype/html/today.html`, `05_Prototype/js/today.js`, `05_Prototype/components/today-trip.js`; changed `05_Prototype/data/screens.js`, `05_Prototype/css/style.css`, the `README.md` of `05_Prototype/html/`, `js/`, `components/`
- **Change:** Page Today (PG-01, SPEC-04) built: the trip followed today, leg by leg, with the state and platforms of each run (a platform other than the usual one marked, "May still change"), the change at Milano Centrale with its state, and the arrival at the door; a broken trip says the arrival is unknown and leads to the ways out; with nothing set up, the invitation to set up the first trip and to search a way. Since the page exists, "Today" in the navigation is now a link from every screen, Trips included. Not built: confirming or changing the run taken today (SPEC-04, rule 4).
- **Why:** Marco asked to make "Today" clickable from Trips, and chose to build the Today page for it.

## 2026-11-18 23:19

- **Files:** prototype: `05_Prototype/js/run.js`, `trips.js` (new), `index.js`, `common.js`; `05_Prototype/components/run-card.js`, `source-gap.js`, `first-trip-cta.js` (new), `trip-card.js` (new), `leg-alternatives.js` (new); `05_Prototype/html/run.html`, `trips.html` (new), `index.html`; `05_Prototype/css/style.css`; `05_Prototype/data/profile.js`, `runs.js`, `ui_text.js`, `screens.js`; `05_Prototype/instructions/Prototype_Instructions.md`; the READMEs of `05_Prototype/data/`, `html/`, `js/`, `components/`. Specifications: `SPEC-00_overview.md`, `SPEC-01_foundation.md`, `SPEC-02_real-state-of-the-run.md`, `SPEC-17_trips.md` (new), `SPEC-03`, `SPEC-04`, `SPEC-13` (the trip list in their datasets), `01_Open_Questions/OQ-05_more-than-one-usual-trip.md` (decided), `OQ-34_days-of-travel-with-a-list-of-trips.md` (new), the index and README of `01_Open_Questions/`, `04_Specifications/README.md`. Back-links in the story, feature and question files of F-02, F-11, HMW-03, HMW-14, F-03, F-12. `Index.md`.
- **Change:** Run page reworked: with nothing set up, only an invitation to set up the first trip; title "State of the run" with no intro; "Why" only for a late or cancelled run; facts and usual delay inside the card under "Details"; the sources that disagree in a dialog opened from an information button next to the state; a cancelled run shows only its state and why; the runs of the same trip as cards one under the other; the other trips in a section of their own; under a late or cancelled run, alternatives for the leg (next Frecciarossa, Italo, regional RE6, FlixBus coach), mock but taken from public timetables. The prototype starts from a notification of the app (`index.html`) that lands on the Run page. New page Trips (PG-16, SPEC-17): a free list of trips door to door, with no days of their own, and the one followed today. SPEC-02 rewritten to match (rules, pages, components, datasets, failures, acceptance criteria; story F-02 served in part); SPEC-01: components, datasets, navigation, pages PG-02 and PG-16, first trip in the set-up, vocabulary; OQ-05 decided; OQ-34 opened (which days count as days of travel with a list of trips).
- **Why:** Marco's review of the Run page in each scenario, and his decisions on several trips: "Lista libera" and "Nuova pagina 'Trips'".

## 2026-11-18 21:28

- **Files:** `04_Specifications/SPEC-02_real-state-of-the-run.md`
- **Change:** SPEC-02 also sends a message on the commuter's channel when the delay of a run of their trip changes, not only when it is cancelled: with the new expected time, platform and source (F-01), one message per change, within the kinds of event and moments set in SPEC-03. "The user receives", the dataset and simulated event lines, "Out of scope" (what stays in SPEC-03) and two acceptance criteria updated. The prototype already shows this message in scenario `late`.
- **Why:** Marco, on the delay message shown in scenario Late, which SPEC-02 did not ask for: "Tieni anche il ritardo" (keep the delay too).

## 2026-11-18 21:05

- **Files:** `05_Prototype/css/style.css`
- **Change:** The web components are displayed as blocks, so that the frame of `<run-card>` wraps the whole card instead of showing as an empty box above it. New components are added to the same rule.
- **Why:** Marco asked what the empty box between "Missing" and "High-speed 9707" was, and agreed to the fix ("si").

## 2026-11-18 20:46

- **Files:** created `05_Prototype/components/` with `README.md`, `scenario-switch.js`, `fact-line.js`, `run-card.js`, `usual-delay.js`, `message-preview.js`, `missing-setup.js`, `source-gap.js`; changed `05_Prototype/js/common.js`, `05_Prototype/js/run.js`, `05_Prototype/html/run.html`, `05_Prototype/html/index.html`, `05_Prototype/instructions/Prototype_Instructions.md`, the `README.md` of `05_Prototype/` and `js/`, `AGENTS.md`
- **Change:** The web components moved out of `common.js` and `run.js` into `components/`, one file per component named after its tag, each with a header comment (definition, users, data, events). `common.js` keeps the app bar and the helpers (`Proto`) the components use; the screens load the components after `common.js`. Prototype instructions: folder structure, load order and a rule for web components. `AGENTS.md`: log entry 48, layout row of `05_Prototype/`. Checked in headless Chrome: the screens render in every scenario with no console error.
- **Why:** Marco asked to create a components folder with the web components.

## 2026-11-18 20:15

- **Files:** `AGENTS.md`, `01_Research/02_Plan/02_desk_research_instructions.md`
- **Change:** New instruction 47: in this phase no automatic commit or push; changes stay in the working tree until Marco asks. Instruction 34 marked as suspended by 47; the desk research instructions point to 47.
- **Why:** Marco: "Non fare più commit e push automatici in questa fase" (no more automatic commits and pushes in this phase); reason not stated.

## 2026-11-18 20:04

- **Files:** created: `05_Prototype/css/style.css`, `05_Prototype/js/common.js`, `05_Prototype/js/run.js`, `05_Prototype/js/index.js`, `05_Prototype/html/run.html`, `05_Prototype/html/index.html`; changed: `05_Prototype/data/screens.js`, `05_Prototype/data/ui_text.js`, the `README.md` of `05_Prototype/` and of its `html/`, `js/`, `css/`, `data/` folders, `04_Specifications/SPEC-01_foundation.md`
- **Change:** SPEC-02 built in the prototype following SPEC-01: page PG-02 Run, with the app bar (mock clock, navigation, scenario selector) and the shared components `<scenario-switch>`, `<fact-line>`, `<run-card>`, `<usual-delay>`, `<message-preview>`, `<missing-setup>` in `common.js`, and `<source-gap>` in `run.js`; an index of the screens built so far. `screens.js` now lists only the screens built (links to the others show as plain text); `ui_text.js` gains the text of the gap between two sources. In SPEC-01, the empty "Pages" line of the Architecture section, left by the earlier change, now points to the information architecture.
- **Why:** Marco asked to run SPEC-02 following SPEC-01.

## 2026-11-18 19:55

- **Files:** created again in `04_Specifications/`: `SPEC-00_overview.md`, `SPEC-01_foundation.md`, `SPEC-02_real-state-of-the-run.md` to `SPEC-16_sessions-still-running.md`, and `01_Open_Questions/` (`README.md`, index, `OQ-01` to `OQ-33`). Changed again: `04_Specifications/README.md`, the 24 story files, the feature, question, touchpoint, source and interview files the specifications and open questions cite, `05_Prototype/instructions/Prototype_Instructions.md`, `Index.md`, `AGENTS.md` (layout row).
- **Change:** The specifications undone earlier today are restored from Git and completed with the new rule on the information architecture: the foundation proposes 15 pages (PG-01 Today, the start page, to PG-15 Set-up), with the navigation (Today, Ways, Tickets, Alerts, Set-up), where each page is reached from and what it holds in order; every specification gains a "Pages" line in its Architecture section; the overview gains a "Pages" table. The pages are a proposal: the project had no information architecture.
- **Why:** Marco asked to run `04_Specifications/Spec_instructions.md`, after adding the information architecture to it.

## 2026-11-18 19:51

- **Files:** `04_Specifications/Spec_instructions.md`, `AGENTS.md`
- **Change:** New subsection "Information architecture" in section 3: the foundation defines the pages of the product, or uses the project's own, with what each is for, where it is reached from and the navigation; every function of a specification is placed on a page; pages are named by purpose, not layout. Step 1 adds the information architecture to the foundation; step 5 checks that every specification names its pages; "Logic, not screens" points to it. Templates: a "Pages" line in the specification's Architecture, an "Information architecture" section in the foundation, a "Pages" table in the overview. `AGENTS.md`: log entry 46.
- **Why:** Marco asked that the specifications take into account an information architecture, stating on which pages they place the functions they describe; reason not stated.

## 2026-11-18 19:44

- **Files:** every file of the previous entry: `04_Specifications/SPEC-00` to `SPEC-16` and `01_Open_Questions/` deleted again; `04_Specifications/README.md`, the story, feature, question, touchpoint, source and interview files, `05_Prototype/instructions/Prototype_Instructions.md`, `Index.md`, `AGENTS.md` back to how they were before it.
- **Change:** The specifications written at 2026-11-18 19:41 undone with a revert commit; the repository is as it was before them. This log keeps the entry of the undone change.
- **Why:** Marco: "undo".

## 2026-11-18 19:41

- **Files:** created in `04_Specifications/`: `SPEC-00_overview.md`, `SPEC-01_foundation.md`, `SPEC-02_real-state-of-the-run.md` to `SPEC-16_sessions-still-running.md`, and `01_Open_Questions/` (`README.md`, `00_Open_questions_index.md`, `OQ-01` to `OQ-33`). Changed: `04_Specifications/README.md`, the 24 story files in `02_Analysis/03_User_Stories/`, the feature, question, touchpoint, source and interview files the specifications and open questions cite (back-links in `related` and "Connections"), `05_Prototype/instructions/Prototype_Instructions.md`, `Index.md`, `AGENTS.md`.
- **Change:** Specifications written with the revised `Spec_instructions.md`, starting from the round of 2026-11-16 recovered from Git and adapted: every specification gains an "Architecture" section (web components, datasets in `data/` with their fields, simulated events), and the prompt line names the architecture. The foundation gains "Architecture" (shared components and datasets, simulated events, how a choice passes from page to page), "Start page" and "Initial set-up"; the set-up, which was SPEC-02, is now the initial set-up of the foundation, so the behaviours are SPEC-02 to SPEC-16. The overview gains "Components and datasets". The open questions are the 33 of that round, renumbered to the new specifications; OQ-09 is now raised by the start page too. Stories now name their specifications; the files the specifications and open questions cite list them back. The prototype instructions use the new numbers.
- **Why:** Marco asked to run `04_Specifications/Spec_instructions.md`.

## 2026-11-18 19:28

- **Files:** deleted `04_Specifications/01_Open_Questions/` (index, README, `OQ-01` to `OQ-33`), `05_Prototype/html/` (17 screens), `05_Prototype/js/` (18 scripts), `05_Prototype/css/style.css`; changed `05_Prototype/instructions/Prototype_Instructions.md`, the `README.md` of `05_Prototype/` and of its `html/`, `js/`, `css/`, `assets/`, `data/` folders, `04_Specifications/README.md`, `Index.md`, `AGENTS.md`
- **Change:** The open questions and the prototype draft deleted. Kept: the prototype folders with their READMEs, the mock datasets in `data/`, `Prototype_Instructions.md` and `Spec_instructions.md`. Links and `related` entries to the open questions removed; READMEs, Index and AGENTS layout rows updated. The rule on open questions stays in `Spec_instructions.md` for the next round.
- **Why:** Marco: "Delete also Open questions and the prototype, just leave the scaffolding folders and data and Prototype_Instructions.md".

## 2026-11-18 19:25

- **Files:** deleted `04_Specifications/SPEC-00_overview.md` to `SPEC-17_sessions-still-running.md`; changed `02_Analysis/03_User_Stories/US-F-*.md` (24), `02_Analysis/03_User_Stories/00_User_Stories_index.md`, `02_Analysis/03_User_Stories/README.md`, `04_Specifications/01_Open_Questions/` (index, README, `OQ-01` to `OQ-33`), `04_Specifications/README.md`, `05_Prototype/instructions/Prototype_Instructions.md`, `Index.md`, `AGENTS.md`
- **Change:** The 18 specification files deleted; `Spec_instructions.md` kept. Every link, `related` entry and "Connections" line that named them removed: the stories' "Specifications" row now says none, to be rewritten; the open questions are kept and name the deleted specifications by number as plain text; the prototype instructions point to `Spec_instructions.md`. Index lines, READMEs and the AGENTS layout rows updated.
- **Why:** Marco: "Cancella le SPEC esistenti che poi rimandiamo il file Spec_instructions.md da non cancellare": the specifications will be rewritten with the revised instructions.

## 2026-11-18 19:22

- **Files:** `04_Specifications/Spec_instructions.md`, `04_Specifications/README.md`, `AGENTS.md`
- **Change:** New section 3 "Architecture" in the spec instructions: frontend-only prototype to test UX, UI and flows, no backend and no API, interface made of web components, all data from mock datasets in `data/`, outside events simulated from the data. The "Technology-agnostic" rule becomes "Within the architecture, and nothing else"; "Logic, not screens" and the acceptance criteria adapted. The foundation now designs the start page and the initial set-up of the profile and usual trips; templates gain an "Architecture" section (specification and foundation), "Start page" and "Initial set-up" (foundation) and a "Components and datasets" table (overview); two checks added; later sections renumbered. AGENTS log entry 45; pointer of entry 43 updated to the new section number.
- **Why:** Marco asked to add to `Spec_instructions.md` web components for the UI, the `data/` folder and mock data for all data, frontend only with no backend and no API to test UX, UI and flows; that specifications take the architecture into account; and that the foundation include the design of the start page and of the initial configuration of the profile and the usual trips. Reason not stated.
- **Do not:** the specifications are no longer technology-agnostic; do not reintroduce the rule that forbids naming web components, datasets or the architecture.

## 2026-11-16 23:34

- **Files:** `05_Prototype/instructions/Prototype_Instructions.md`, `05_Prototype/instructions/README.md`, `05_Prototype/README.md`, `AGENTS.md`; created: `05_Prototype/html/` (17 screens), `05_Prototype/js/` (18 scripts), `05_Prototype/data/` (18 datasets), `05_Prototype/css/style.css`, and a `README.md` in `html/`, `js/`, `data/`, `css/`, `assets/`
- **Change:** Section 9 "Choices for the first draft" added to the prototype instructions, with links in `related` and "Connections". First draft of the prototype built: one screen per specification SPEC-02 to SPEC-17 plus an index, a scenario selector (nothing set up, on time, late, cancelled), simulated messages, one mock clock, all content from mock datasets for the Verona–Milan commuter. AGENTS log entry 44, layout row of `05_Prototype/` updated.
- **Why:** Marco answered the blocking questions: "le facciamo tutte", "Facciamo in modo che i dati inseriti siano presenti nei dati mock per generare coerenza", provisional values "Si", and accepted the agent's defaults for the other points.

## 2026-11-16 23:04

- **Files:** `04_Specifications/01_Open_Questions/` (created: `README.md`, `00_Open_questions_index.md`, `OQ-01` to `OQ-33`), `04_Specifications/SPEC-00_overview.md` to `SPEC-17_sessions-still-running.md`, `04_Specifications/Spec_instructions.md`, `04_Specifications/README.md`, `Index.md`, `AGENTS.md`
- **Change:** The open questions of the specifications moved into a folder of their own, one file per question (33, duplicates merged, plus four [not traced] markers that had no entry), each with the chain specification → story → feature → touchpoint → quote, research support (2 supported, 9 partly, 22 not supported, marked ⚠) and state. The "Open questions" sections of the specifications and the overview now link to them. Spec_instructions section 4 and the check in step 5 describe the folder; AGENTS log entry 43 and layout row added.
- **Why:** Marco: "Fai una cartella separata invece del file che stai proponendo, dentro a 04_Specifications: fai un file per ogni open point e per ognuno di loro traccia la filiera che lo collega alla ricerca, se non sono supportati dalla ricerca mantienili, ma segnalalo", so that the open points can be checked later.

## 2026-11-16 18:41

- **Files:** created in `04_Specifications/`: `SPEC-00_overview.md`, `SPEC-01_foundation.md`, `SPEC-02_the-commuters-set-up.md` to `SPEC-17_sessions-still-running.md` (18 files); changed: `04_Specifications/README.md`, the 24 story files `02_Analysis/03_User_Stories/US-F-*.md` ("Specifications" row, `related`, "Connections"), `00_User_Stories_index.md` and the folder `README.md`, `Index.md`, `AGENTS.md` (layout row of `04_Specifications/`).
- **Change:** New specifications written with the revised `Spec_instructions.md`: every story with the same weight, the chosen concept not used, concepts and families cited as references only (every concept of each story's questions), each specification with "Depends on" and "Provides", and a dependencies table in the overview. New compared with the specifications deleted earlier the same day: SPEC-02, where the commuter enters doors, usual trip, days, own rules, needs, channels and consent to use position, written because the other specifications depend on them; the trip of the day held in SPEC-05; no specification for travellers reporting, since no story asks for it ("other travellers" is a source in the foundation).
- **Why:** Marco asked to create the specifications following `Spec_instructions.md`, and to ask questions where needed. This is a new round, not the reintroduction of the deleted specifications.

## 2026-11-16 18:29

- **Files:** `04_Specifications/Spec_instructions.md`, `AGENTS.md`
- **Change:** From the agent's review, points 1–7: "Depends on" and "Provides" in the template's operating logic, a "Dependencies" table in the overview and a dependency check in step 3; "nothing set up yet" in "Failure is a normal case" and in the template's "When things go wrong"; new rule "Stories that conflict"; step 2 judges a story against the purpose in the foundation, and asks when in doubt; "Stories first": concepts are references only, and a choice between them goes to "Open questions"; section 4: "Specifications already written" (edit in place, stable numbers, dropped specifications listed); new step 5 "Check before finishing". `AGENTS.md`: log entry 42.
- **Why:** Marco accepted the suggestions except accessibility and data retention: "this is a prototype and we'll define this kind of details in the future".

## 2026-11-16 18:23

- **Files:** `04_Specifications/Spec_instructions.md`, `AGENTS.md`
- **Change:** Rule "Logic, not screens" (section 3) extended: an element a specification needs (information, setting, object, choice of the user) must itself be specified, in the same or another named specification, with how it is included, entered, configured or obtained; nothing is assumed to exist; when no story asks for it, it is traced to the specification that needs it. `AGENTS.md`: log entry 41.
- **Why:** Marco asked for it, explaining it with an example he did not want in the file: an app that monitors a commuter's route must let the user set the route to monitor.

## 2026-11-16 18:17

- **Files:** `04_Specifications/Spec_instructions.md`
- **Change:** Every priority tied to the chosen concept removed. Section 1: the "No chosen concept" bullet merged into "Do not follow the chosen concept for now"; "The choices are made" (which concept was chosen) became "The inputs are settled". Section 2: step 1 "Give every story a priority" (concept / outside) and step 4 "Take the outside stories" deleted, keeping only "not fitting the product → Not specified" inside the specifications step; "concept stories first" and "concept specifications" removed; steps renumbered 1–4. Section 3: "with its priority" and "only outside stories" removed. Templates: the Priority column of the stories tables, the Priority row of Traceability, "priority" in the foundation's note, the concept/outside counts and "outside stories added to a concept specification" in the overview removed. Concepts and families stay as references.
- **Why:** Marco: "we just decided to ignore the chosen concept, check all the file for the chosen concept or prioritization connected to the chosen concept".
- **Do not:** reintroduce the concept / outside priority of the stories while the chosen concept is ignored.

## 2026-11-16 18:08

- **Files:** `04_Specifications/Spec_instructions.md`, `AGENTS.md`
- **Change:** Section 1 "Before you start": the input row "Chosen concept or concepts" deleted, and a new first rule added: "Do not follow the chosen concept for now", which says to ignore it, give every story the same priority and skip the priority rules. `AGENTS.md`: log entry 40 records the instruction.
- **Why:** Marco: "I don't want to follow the chosen concept right now, write it explicitly".

## 2026-11-16 17:46

- **Files:** restored `05_Prototype/instructions/Prototype_Instructions.md` and `05_Prototype/instructions/README.md` from commit `9740110` (the version with Marco's edit); created `05_Prototype/README.md`; `AGENTS.md` updated (the `05_Prototype/` row back, log entry 39 marked restored).
- **Change:** The prototype instructions are back unchanged. The prototype itself (screens, scripts, data, stylesheet) stays deleted. The instructions still name `SPEC-00_overview.md`, which does not exist now.
- **Why:** Marco: "recupera prototype instructions" (recover the prototype instructions). This reverses the deletion of the instructions only; the "Do not" of the previous entry no longer applies to them.

## 2026-11-16 17:35

- **Files:** deleted: the whole `05_Prototype/` folder (instructions, screens, scripts, datasets, stylesheet, READMEs) and `04_Specifications/SPEC-00_overview.md` to `SPEC-17_sessions-still-running.md` (18 files). Changed: the 24 story files `02_Analysis/03_User_Stories/US-F-*.md`, `00_User_Stories_index.md` and the folder `README.md`; `02_Analysis/02_Features/00_Features_index.md`; `03_Ideation/01_How_Might_We/00_How_might_we_index.md`, `03_Ideation/02_Ideas/01_Human_Ideas_index.md`, `03_Families_index.md`, `04_Ideas_prioritization.md`, `05_Chosen_concept.md`, `03_Ideation/README.md`; `04_Specifications/README.md`; `Index.md`; `AGENTS.md`.
- **Change:** Only `04_Specifications/Spec_instructions.md` remains in the specifications folder. The specification files were taken out of every `related` field and "Connections" section. The "Specifications" row of each story now reads "none: the specifications were deleted on 2026-11-16". The SPEC lines were removed from `Index.md`, and the changed files moved last in their groups. `AGENTS.md`: the `05_Prototype/` row removed, the `04_Specifications/` row rewritten, and log entry 39 (prototype rules) marked withdrawn.
- **Why:** Marco: "cancella il prototipo e le specifiche lascia solo Spec Instructions che poi modificheremo insieme" (delete the prototype and the specifications, leave only Spec Instructions, which we will revise together).
- **Do not:** reintroduce the deleted specifications or the prototype. New specifications come only after the instructions have been revised with Marco.

## 2026-11-16 17:26

- **Files:** `04_Specifications/SPEC-00_overview.md`, `Index.md`
- **Change:** Every relation to `05_Chosen_concept.md` removed from the overview: the link in the intro, the "main, background" row of the map, the "Background" note, the Priority column of both tables (all stories now have the same priority, as `Spec_instructions.md` says when there is no chosen concept), the "background:" labels in the Concepts and Families cells, "the 18 main families" for SPEC-01, the "Outside stories" and "Background concepts used" bullets, "(background)"/"(main)" after families, the chosen concept in `related` and "Connections". Concepts and families stay as traceability. `Index.md`: SPEC-00 moved last in its group, following its new date.
- **Why:** Marco: "abbiamo detto che vogliamo ignorarlo per ora" (we said we want to ignore it for now).

## 2026-11-09 21:36

- **Files:** `05_Prototype/instructions/Prototype_Instructions.md`
- **Change:** Marco removed the chosen concept from what the prototype shows: only the specifications in `04_Specifications/` remain. The agent then took `05_Chosen_concept.md` out of `related` and "Connections", and updated `date`. The prototype itself needed no change: every screen and dataset already traces to the specifications.
- **Why:** Marco's own edit; reason not stated. He asked to follow all the instructions again.

## 2026-11-09 21:01

- **Files:** created in `05_Prototype/`: `html/` index, trip, ways_out, contacts, plan, alerts (`.html`); `js/` common and one script per screen; `data/` ui_text, scenarios, commuter, usual_trip, ways_out, contacts, plan_ways (`.js`). Changed: `05_Prototype/css/style.css` and the READMEs of `05_Prototype/`, `html/`, `css/`, `js/`, `data/`.
- **Change:** First prototype: six screens on the Como–Lugano usual trip showing SPEC-02 to SPEC-09 (trip at a glance, facts with source and age, travellers' reports, connection ahead, ways out with consent, contacts told, every way side by side, alert settings). Every content comes from commented mock datasets; a scenario switcher (on time, late 8, late 25, cancelled, no news) drives every screen. Placeholder CSS extended with the classes the screens use.
- **Why:** Marco asked to create the prototype following `05_Prototype/instructions/Prototype_Instructions.md`.

## 2026-11-09 20:50

- **Files:** created `05_Prototype/instructions/Prototype_Instructions.md`, `05_Prototype/css/style.css` and a `README.md` in `05_Prototype/` and in each of its folders (`html/`, `css/`, `js/`, `data/`, `assets/`, `instructions/`); `AGENTS.md` updated (layout row for `05_Prototype/`, log entry 39).
- **Change:** Instructions for a frontend-only prototype: no backend, API or server; plain HTML, CSS, JS; folder structure; placeholder style with values in `:root`; every content from commented datasets in `data/` (JS files on the global `DATA`, so the prototype opens from `file://`), mock now and client data later with the same fields.
- **Why:** Marco asked for an instructions file to lay the foundations of a prototype that represents the UI, flows and interactions, not a working app; he asked for the name `Prototype_Instructions.md` in a folder called `05_Prototype`.

## 2026-11-03 00:42

- **Files:** `02_Analysis/01_Touchpoints/999_Human_Touchpoints(not_complete).md` renamed `TP-999_Human_Touchpoints(not_complete).md`; `02_Analysis/README.md`, `02_Analysis/01_Touchpoints/README.md`, `Index.md` updated.
- **Change:** The number takes the form of the touchpoint IDs, TP-999, so that the file sorts after TP-109.
- **Why:** Marco: "intendevo TP-999" (I meant TP-999).

## 2026-11-03 00:42

- **Files:** `02_Analysis/05_Human_Touchpoints(not_complete).md` moved to `02_Analysis/01_Touchpoints/999_Human_Touchpoints(not_complete).md`; `02_Analysis/README.md`, `02_Analysis/01_Touchpoints/README.md`, `Index.md` updated.
- **Change:** Marco's own touchpoints sit with the other touchpoints, numbered 999 so that they come last; the file itself is unchanged.
- **Why:** Marco asked to move the file into Touchpoints with a number such as 999; reason not stated.

## 2026-11-03 00:40

- **Files:** `03_Ideation/02_Ideas/05_Chosen_concept.md`
- **Change:** The decision "File and folder numbers" tells the history of the file and folder names as it happened; the link rewrites of the moves had turned the old names into the current ones.
- **Why:** Found while verifying all the links of the repository, as Marco asked.

## 2026-11-03 00:35

- **Files:** moved and turned into indexes: `03_Ideation/01_How_might_we.md` → `03_Ideation/01_How_Might_We/00_How_might_we_index.md`, `02_Human_Ideas.md` → `02_Ideas/01_Human_Ideas_index.md`, `03_AI_Ideas.md` → `02_Ideas/02_AI_Ideas_index.md`, `04_Human+AI_Ideas.md` → `02_Ideas/03_Families_index.md`; moved with their content kept: `05_Ideas_prioritization.md` → `02_Ideas/04_Ideas_prioritization.md`, `06_Chosen_concept.md` → `02_Ideas/05_Chosen_concept.md`. Created in `01_How_Might_We/`: HMW-01 to HMW-27, CL-01 to CL-09, SC-01, SC-02 and SC-00; in `02_Ideas/`: S01 to S06, C01-01 to C27-12 (324) and FAM-01 to FAM-27; a `README.md` in each folder. Changed: the 17 specifications, the 24 story files in `02_Analysis/03_User_Stories/`, `03_Ideation/README.md`, `Index.md`, `AGENTS.md`, and the files that linked the six originals by name.
- **Change:** One file per question, cluster, supercluster, concept and family, with the content moved out of the originals: each question with its quote, width, cluster and concepts; each concept with what it does, direction, [risky] reason and family; Marco's concepts with his text verbatim and the questions he confirmed; each family with its direction, authors, concepts and place in the chosen concept. The indexes keep one short row per item and the sections about the whole (clusters' notes, directions, dropped concepts, unclassified, counts, decisions). The marks and the chosen concept keep their content, with IDs linked. New: SC-00 "Clusters not assigned to a supercluster", holding CL-06 to CL-09. `related` and "Connections" two-sided: question ↔ story, question ↔ cluster ↔ supercluster, question ↔ concept, concept ↔ family. Links of IDs elsewhere now point to the item files. The stray "| none fully; it is marked against HMW-05" inside the FAM-07 cell of the families table was not carried into the files.
- **Why:** Marco asked to split the ideation files as was done for touchpoints, features and stories, keeping the originals as indexes, with the knowledge in the files of questions and ideas; the prioritization and the chosen concept inside the ideas folder; and, in place of superfamilies, which do not exist, files for the superclusters of the questions, with the clusters outside them in a supercluster of their own.

## 2026-11-03 00:15

- **Files:** `03_Ideation/Prompts/` renamed `03_Ideation/00_Ideation_Prompts/`; paths updated in `03_Ideation/README.md`, `02_Analysis/00_Analysis_Prompts/README.md`, `AGENTS.md` and `Index.md`.
- **Change:** The course prompts folder takes the same form as the analysis one and comes first in `03_Ideation/`, in its README and in the index. The prompts inside keep their names and content.
- **Why:** Marco agreed to give the Ideation prompts folder the same form as `00_Analysis_Prompts` ("si").

## 2026-11-03 00:12

- **Files:** `02_Analysis/Prompts/` renamed `02_Analysis/00_Analysis_Prompts/`; paths updated in `02_Analysis/README.md`, `02_Analysis/01_Touchpoints/00_Touchpoints_index.md`, `02_Analysis/04_research.html` and `Index.md`.
- **Change:** The folder of the analysis prompts comes first in `02_Analysis/`, in the README and in the index. The prompts inside keep their names and content.
- **Why:** Marco asked to rename the prompts folder `00_Analysis_Prompts`; reason not stated.

## 2026-11-03 00:09

- **Files:** `02_Analysis/02_Generated_Touchpoints.md` moved to `02_Analysis/01_Touchpoints/00_Touchpoints_index.md`, `03_Generated_Features.md` to `02_Features/00_Features_index.md`, `04_Generated_User_Stories.md` to `03_User_Stories/00_User_Stories_index.md`; `01_research.html` renamed `04_research.html`; the prompts in `02_Analysis/Prompts/` renumbered to match (`01_Generated_Touchpoint_Prompt.md`, `02_Generated_Features_Prompt.md`, `03_Generated_User_Stories_Prompt.md`, `04_Generated_Research_Report_Prompt.md`). Links and `related` names updated in every file that names them, including the 159 item files, the specifications, `03_Ideation/`, the research notes, `Index.md`, `AGENTS.md` and the READMEs of `02_Analysis/` and its folders.
- **Change:** Each index sits at the top of the folder of its items, so that no number in `02_Analysis/` means two things. `Index.md` lists each index first in its folder's group. The READMEs point to the index first.
- **Why:** Marco chose option 2 of three: put each index inside its folder; the numbers 01–03 in `02_Analysis/` were used both by the tables and by the folders.

## 2026-11-03 00:06

- **Files:** `02_Analysis/README.md`
- **Change:** The row of `01_research.html` marks it as a snapshot of 2026-11-01, not kept up to date: it still shows the full tables and the old folder names; only its links were updated.
- **Why:** Marco chose to leave the page as it is, because he will rebuild it later with another structure.

## 2026-11-03 00:04

- **Files:** `02_Analysis/02_Generated_Touchpoints.md`, `02_Analysis/03_Generated_Features.md`, `02_Analysis/04_Generated_User_Stories.md`, `02_Analysis/README.md`, the READMEs of `02_Analysis/01_Touchpoints/`, `02_Features/` and `03_User_Stories/`
- **Change:** The three tables became indexes. Touchpoints: one row each with ID, type, phase, mode, touchpoint and the features that answer it; the column "when exactly it happens" and the notes and quotes now live only in the touchpoint files. Features: ID, feature, what it does, touchpoints, impact and user story; the evidence column lives only in the feature files. Stories: a table with story, persona, evidence and impact, and feature; the story text and source line live only in the story files. Intro notes, the personas, contradictions, gaps, dropped features, counts and decisions stay in the tables. The folder READMEs now say that the single files hold the content.
- **Why:** Marco chose option 1 of three: make the single files the only source of the content and the tables their index, so that the same row does not live in two places.
- **Do not:** copy quotes, evidence or story text back into the three tables; they belong in the single files.

## 2026-11-02 23:59

- **Files:** created `02_Analysis/01_Touchpoints/` (109 files, TP-001 to TP-109), `02_Analysis/02_Features/` (26 files, F-01 to F-24 with F-14a, F-14b, F-17a, F-17b) and `02_Analysis/03_User_Stories/` (24 files, US-F-01 to US-F-24), each with a `README.md`. Changed: `02_Analysis/02_Generated_Touchpoints.md`, `03_Generated_Features.md`, `04_Generated_User_Stories.md`, `02_Analysis/README.md`, the 17 specifications SPEC-00 and SPEC-02 to SPEC-17, `Index.md`, `AGENTS.md`.
- **Change:** One file per touchpoint, feature and user story, split from the three tables, each with its row, its notes and quotes, and links to the items it connects to (touchpoint ↔ feature ↔ story ↔ specification), in `related` and "Connections" on both sides. In the three tables the IDs now link to the single files, and so do the IDs mentioned in their other sections. In the specifications, the links of story, feature and touchpoint IDs point to the single files, and each specification lists its story files in `related` and "Connections". The tables keep their content and stay the reference for the rules and counts. Not changed: `01_research.html`, the archive in `03_Ideation/_old/`, and the ideation files, which link to the tables by file name only.
- **Why:** Marco asked to split the touchpoints, features and user stories into single files, in three numbered folders inside Analysis (01 Touchpoints, 02 Features, 03 User Stories), and to link these files in place of the items in the files with the source tables.

## 2026-11-02 23:51

- **Files:** the 18 specifications in `04_Specifications/`; `02_Analysis/03_Generated_Features.md`, `04_Generated_User_Stories.md`; `03_Ideation/01_How_might_we.md`, `03_AI_Ideas.md`, `04_Human+AI_Ideas.md`, `05_Ideas_prioritization.md`, `06_Chosen_concept.md`; `01_Research/02_Plan/04_open_issues.md`; `01_Research/05_Survey/01_survey_en.md`, `03_posting_venues.md`, `04_permission_requests.md`; `01_Research/04_Interviews/Marco_Palermo_notes.md`, `Valentina_Di_Floriano_notes.md`; the source notes AR-006, GR-004, GR-047, OF-001 and OF-002.
- **Change:** The `related` network made two-sided: 112 one-sided links completed on the other side, each with a sentence in "Connections". The specifications get a "Connections" section that names each related file and what is shared. Left one-sided on purpose: the 15 links from `03_Ideation/_old/` and the course prompts, which are archive and external material.
- **Why:** Marco asked to verify the network and then to fix the one-sided links and the missing "Connections" ("vai").

## 2026-11-02 23:45

- **Files:** `AGENTS.md`, `01_Research/02_Plan/01_plan.md`
- **Change:** `AGENTS.md`: new "Network" section under the folder guides, and instruction 38 in the log: keep links, `related`, "Connections", `Index.md` and README rows working whenever a file or folder changes, and check them before committing. `01_plan.md`: the four candidate lists still to write now point to `../03_Desk_Research/Doc_Notes/`.
- **Why:** Marco asked whether all links and `related` entries were still working, and to add to `AGENTS.md` the instruction to keep the whole network.

## 2026-11-02 23:42

- **Files:** `01_Research/06_Analysis/` moved to the root as `02_Analysis/` (with `Prompts/`); `02_Ideation/` renamed `03_Ideation/`; `03_Specifications/` renamed `04_Specifications/`. Paths and links updated in every file that names them, including `AGENTS.md`, `Index.md`, `01_Research/README.md`, the source notes, the interview notes, the survey results, the ideation files, the specifications and `01_research.html`.
- **Change:** Top-level folders now `00_Intro`, `01_Research`, `02_Analysis`, `03_Ideation`, `04_Specifications`. `AGENTS.md`: repository layout and the scope of the index include `02_Analysis/`; instruction 37 says Analysis was moved out. `Index.md`: groups renamed and ordered, and `02_Analysis/` added to its scope. The README of `01_Research/` points to `../02_Analysis/`. Not changed: the old log lines of `03_progress.md`, the transcripts and the prompts.
- **Why:** Marco asked to move Analysis out of Research with the number 02, and to raise Ideation and Specifications by one; reason not stated.

## 2026-11-02 23:38

- **Files:** `02_Ideation/07_Specifications/` moved to `03_Specifications/` (all 20 files); paths and links updated in the specifications, `Spec_instructions.md`, `02_Ideation/README.md`, `02_Ideation/06_Chosen_concept.md`, `Index.md` and `AGENTS.md`.
- **Change:** The specifications are a top-level folder numbered `03_`, after `01_Research/` and `02_Ideation/`. `AGENTS.md` lists it in the repository layout, and `Index.md` now covers `03_Specifications/` as well, as its last group. `Spec_instructions.md` names `03_Specifications/` as the output folder. The note in `06_Chosen_concept.md` keeps the earlier name and records the move.
- **Why:** Marco asked to move Specifications out of Ideation and give it the progressive number 03; reason not stated.

## 2026-11-02 23:32

- **Files:** in `01_Research/`: `Questions/` renamed `01_Questions/` (`01_prompt.md`, `02_initial_questions.md`); new `02_Plan/` with `01_plan.md`, `02_desk_research_instructions.md`, `03_progress.md`, `04_open_issues.md` (moved from `01_Research/`) and a `README.md`; `Desk_Research/` renamed `03_Desk_Research/` (contents unchanged); `Interviews/` renamed `04_Interviews/`, with `deepdive_interview_script.md` moved in and the empty `Human_notes/` removed; `Survey/` renamed `05_Survey/` (`01_survey_<language>.md`, `02_build_google_forms.gs`, `03_posting_venues.md`, `04_permission_requests.md`, `05_direct_posts.md`, `06_Responses/`, `07_survey_results.md`); `Analysis/` renamed `06_Analysis/` (`01_research.html`, `02_Generated_Touchpoints.md`, `03_Generated_Features.md`, `04_Generated_User_Stories.md`, `05_Human_Touchpoints(not_complete).md`, `Prompts/01_…` to `04_…`, with the typo "Reaearch" corrected). The five course prompts `prompt-0…` moved to the new `02_Ideation/Prompts/`, with a `README.md`. Paths and links updated in every file that names them, including `CLAUDE.md`, `AGENTS.md`, `.gitignore`, `Index.md`, `00_Intro/Metadata/`, the folder READMEs, the source notes, `02_Ideation/` and `research.html`; `date` updated in 191 files. The `.DS_Store` files removed from Git and ignored.
- **Change:** Research folders numbered in the order they were created, and the files inside numbered when they had no number; files with a number or ID keep it, interview files keep their names. `AGENTS.md`: repository layout and instruction 37. The plan's file table and the desk research instructions now say that the activity outputs go in `01_Research/`; the README of `01_Research/` no longer lists `desk_research_partial_analysis.md`, which is not in the repository. Not changed: the old log lines of `03_progress.md`, the transcripts, Marco's prompts and the course prompts, which keep the paths of their time.
- **Why:** Marco asked to put order in the research folder: number the folders by when they were created, put the plan and the instructions for running it in a folder of their own, number the files inside that have no number, leave the interviews without numbers, and move the course prompts to Ideation (option 1).

## 2026-11-02 21:32

- **Files:** `02_Ideation/07_Specifications/SPEC-00_overview.md` to `SPEC-17_sessions-still-running.md` (18 files), `02_Ideation/07_Specifications/README.md`, `02_Ideation/README.md`, `Index.md`
- **Change:** Files created: the specifications written with `Spec_instructions.md` from the 24 user stories, all with priority concept: the overview, the foundation and 16 behaviour specifications, each with its stories, traceability to features, touchpoints, HMW, concepts, families and marks, operating logic, failures, out of scope, acceptance criteria and open questions. Background concepts used only where a story asks for them, and named as such.
- **Why:** Marco asked to create the specifications following the instructions in `02_Ideation/07_Specifications/Spec_instructions.md`.

## 2026-11-02 21:18

- **Files:** `02_Ideation/07_Specifications/Spec_instructions.md`
- **Change:** The specifications are created in `02_Ideation/07_Specifications/`: stated in "Output folder" (section 1), unless the request names another folder, and as a new "Folder" line in section 4.
- **Why:** Marco asked to add the instruction to create the specifications inside `02_Ideation/07_Specifications`.

## 2026-11-02 21:16

- **Files:** `02_Ideation/06_Chosen_concept.md`, `02_Ideation/07_Specifications/` (was `02_Ideation/06_Specifications/`), `02_Ideation/README.md`, `Index.md`
- **Change:** File created: the chosen concept, with all 27 families; FAM-05, FAM-10, FAM-12, FAM-14, FAM-20, FAM-21, FAM-22, FAM-23 and FAM-24 in the background, the other 18 main. Tables of the main and background families with concepts, questions, features and marks; the 27 questions with main and background counts and lead families; thin material; decisions. The specification folder renamed from `06_` to `07_` to follow the order of the process.
- **Why:** Marco asked for the concept file covering all the families, with those he listed in the background, named `06_Chosen_concept` inside `02_Ideation`.

## 2026-11-02 21:12

- **Files:** `02_Ideation/06_Specifications/Spec_instructions.md`
- **Change:** Back the detail of the references, in a form valid for any project: new "Map of the references" in section 1 (ID, what it is, file, with the ID patterns F-, TP-, HMW-, S0/C, FAM- as examples), the same map at the top of the overview template, and the traceability rows of a specification with their ID patterns and a new "Marks" row.
- **Why:** Marco liked the specification structure with all its details and traceability, which the project-independent version had made generic.

## 2026-11-02 21:11

- **Files:** `02_Ideation/06_Specifications/Spec_instructions.md`, `02_Ideation/06_Specifications/README.md`, `02_Ideation/README.md`
- **Change:** `Spec_instructions.md` rewritten as a set of instructions independent of this project: the prompt block is removed, its content is now the steps and rules of the file itself; references to commuting, door to door legs, trains, Marco and the project's files and IDs are replaced by generic inputs (user stories, chosen concepts, problem questions, features, touchpoints, families, marks); `related` removed. Folder READMEs updated.
- **Why:** Marco wants to reuse the file in any project by saying "use the file spec_instructions.md to create the specifications".
- **Do not:** put a prompt block or project-specific references back in the file.

## 2026-11-02 20:58

- **Files:** `02_Ideation/06_Specifications/Spec_instructions.md`, `02_Ideation/06_Specifications/README.md`
- **Change:** The first specification is always `SPEC-01_foundation.md`, the ground of the project: purpose, principles, the traveller, the trip and its legs, states of a trip, sources of information, channels, rules that hold everywhere, vocabulary. It holds only what two or more specifications need, each element traced to its stories. Added its template; the other specifications start from SPEC-02 and name the foundation sections they rely on.
- **Why:** Marco asked that the first specification be a foundation specification that lays the basis of the project.

## 2026-11-02 20:44

- **Files:** `02_Ideation/06_Specifications/Spec_instructions.md`, `02_Ideation/06_Specifications/README.md`, `02_Ideation/README.md`
- **Change:** The specifications are built from the user stories, not from the concept. Each story gets a priority, concept (its feature is behind an HMW the chosen concept answers) or outside; concept stories are specified first, outside stories are added to an existing specification, get their own after the concept ones, or are listed as not specified with the reason. Templates now put the stories served first, with their priority; the overview lists every story.
- **Why:** Marco asked to rely more on the user stories and not focus on the concept, giving precedence to the stories related to the concept while also taking into account those outside it.

## 2026-11-02 20:41

- **Files:** `02_Ideation/06_Specifications/Spec_instructions.md`
- **Change:** One specification per behaviour, not per feature: several user stories (and features) may feed the same specification, and one story may feed several. The template has a "User stories served" table; the overview has a column of stories per specification, a table of each story with its specifications, and "Splits and groupings".
- **Why:** Marco asked to make sure that several user stories can contribute to the same specification.

## 2026-11-02 20:37

- **Files:** `02_Ideation/06_Specifications/Spec_instructions.md`, `02_Ideation/06_Specifications/README.md`, `02_Ideation/README.md`, `Index.md`
- **Change:** File created: the supplementary prompt for generating the specifications, one file per specification in `02_Ideation/06_Specifications/`, technology-agnostic, with operating logic and references to concepts, families, HMW, features, user stories and touchpoints. New folder with its README; row in the ideation README and line in the index.
- **Why:** Marco asked for an instruction file to generate specifications that keep the references to features, user stories and HMW, describe the operating logic, serve as integration prompts, are split into separate files in their own folder and are technology-agnostic.

## 2026-11-02 19:49

- **Files:** `02_Ideation/04_Human+AI_Ideas.md`
- **Change:** In the families table, the concepts cell is now a bulleted list: each concept with its ID, its [risky] mark, its name and what it does, taken from `03_AI_Ideas.md` and, for Marco's concepts, from the section "Questions for Marco's concepts".
- **Why:** Marco asked for a bulleted list with a description of each concept, in place of the comma-separated IDs, so that it is clear what each concept is.

## 2026-11-02 19:22

- **Files:** `02_Ideation/04_Human+AI_Ideas.md`, `02_Ideation/05_Ideas_prioritization.md`
- **Change:** Questions of S04 to S06 set as Marco chose: S04 answers HMW-12 only (HMW-04, HMW-09, HMW-20 removed); S05 confirmed as proposed; S06 answers HMW-07, partly HMW-22 and HMW-16, and HMW-03 is removed. S06 re-marked against HMW-07: relevant from 3 to 2, so 3/1/2; counts, disagreement list and FAM-18 spread updated. Family marks unchanged.
- **Why:** Marco chose the questions of his new concepts from the options offered.
- **Do not:** assign HMW-03 to S06, or HMW-04, HMW-09, HMW-20 to S04.

## 2026-11-02 19:07

- **Files:** `02_Ideation/02_Human_Ideas.md`
- **Change:** Spelling, punctuation and grammar corrected in S01 to S06 ("alertd", "seren", "ot", "wheter", "alterantives", capitals of WhatsApp, SMS and Google Maps, sentence endings). The meaning of each concept is unchanged.
- **Why:** Marco: "Correggi pure" (go ahead and correct it), reason not stated.

## 2026-11-02 19:02

- **Files:** `02_Ideation/02_Human_Ideas.md`, `02_Ideation/04_Human+AI_Ideas.md`, `02_Ideation/05_Ideas_prioritization.md`, `02_Ideation/README.md`
- **Change:** `02_Human_Ideas.md` saved with Marco's text from his editor (S03 extended, S05 and S06 new) and S04 as he corrected it. S05 joins FAM-07 and S06 joins FAM-18, both now Marco and AI; proposed questions (S05 marked against HMW-05, S06 answers HMW-03) and S06's assumptions added; S05 marked 2/1/2, S06 3/1/3; counts, disagreements, spreads and authors updated. Family marks unchanged.
- **Why:** Marco asked to update the rest to his ideas file; his S03 to S06 were in his editor and not yet saved to disk.

## 2026-11-02 18:59

- **Files:** `02_Ideation/02_Human_Ideas.md`, `02_Ideation/04_Human+AI_Ideas.md`, `02_Ideation/05_Ideas_prioritization.md`, `02_Ideation/README.md`
- **Change:** Added Marco's S04 in its corrected form: the user sends a trip update to relatives or friends, or sets a trip so that they are alerted directly, on a chosen channel or through the service's WhatsApp or SMS in the user's name. S04 joins FAM-13 (now Marco and AI), with proposed questions (answers HMW-12; partly HMW-04, HMW-09, HMW-20) and its assumptions; marked 3/2/3; counts, FAM-13 spread and author updated. Family marks unchanged.
- **Why:** Marco: relatives and friends are not alerted by connecting to the app; the user sends the update easily or sets the alert for that trip.
- **Do not:** describe S04 as relatives connecting to the app to be alerted or to check where the train is.

## 2026-11-02 18:52

- **Files:** `02_Ideation/04_Human+AI_Ideas.md`, `02_Ideation/05_Ideas_prioritization.md`
- **Change:** FAM-02 renamed from "Real position, not the timetable" to "Delay measured from the real position", with a new direction line and main concept: the real position is compared with where the train should be, so the timetable is the reference, not something left out.
- **Why:** Marco doubted the name; S02 compares the phones' position with the supposed position of the train, so "not the timetable" misread his concept.
- **Do not:** describe FAM-02 as leaving out the timetable.

## 2026-11-02 18:41

- **Files:** `02_Ideation/05_Ideas_prioritization.md`
- **Change:** Table "Families in order of their marks": new column "ideas by" (Human, AI or Human+AI), taken from the authors column of `02_Ideation/04_Human+AI_Ideas.md`.
- **Why:** Marco asked to add whether each family is made of human, AI or Human+AI ideas.

## 2026-11-02 18:41

- **Files:** `02_Ideation/05_Ideas_prioritization.md`
- **Change:** Table "Families in order of their marks": new column "main concept", one plain line per family taken from its direction in `02_Ideation/04_Human+AI_Ideas.md`.
- **Why:** Marco asked to add the main concept of each family to the table, explained clearly and briefly.

## 2026-11-02 18:37

- **Files:** `02_Ideation/05_Ideas_prioritization.md`, `02_Ideation/README.md`
- **Change:** New table "Families in order of their marks" after "Count by family": the 27 families ordered by the sum of their three marks, then by their lowest mark, then by ID; a line under "Decisions taken".
- **Why:** Marco asked for another table under the last one with the families ordered by the marks of the three axes.

## 2026-11-01 18:01

- **Files:** `02_Ideation/05_Ideas_prioritization.md`
- **Change:** Section "Marks by family" moved to the end of the file, just before "Connections", which the schema keeps last. The content did not change.
- **Why:** Marco asked to add it at the bottom of the prioritization file.

## 2026-11-01 18:01

- **Files:** `02_Ideation/05_Ideas_prioritization.md`, `02_Ideation/04_Human+AI_Ideas.md`, `02_Ideation/README.md`
- **Change:** New section "Marks by family": the 27 families marked on valuable, feasible and relevant, each with the most common mark of its concepts, the spread and the reasons, then the families whose axes disagree, those out and the count.
- **Why:** Marco asked to make the prioritization also on the families in `02_Ideation/04_Human+AI_Ideas.md`.

## 2026-11-01 17:53

- **Files:** `02_Ideation/05_Ideas_prioritization.md` (file created), `02_Ideation/04_Human+AI_Ideas.md`, `02_Ideation/README.md`, `Index.md`
- **Change:** New file with proposed marks 0–3 on valuable, feasible and relevant for all 327 concepts, with reasons, the concepts whose axes disagree, those out and the count per axis. Link added on both sides.
- **Why:** Marco asked to mark the concepts on the three axes, following his instructions; the marks are proposals and the build decision stays with him.

## 2026-11-01 17:44

- **Files:** `02_Ideation/04_Human+AI_Ideas.md`, `02_Ideation/01_How_might_we.md`, `02_Ideation/README.md`
- **Change:** The questions for Marco's concepts S01 to S03 are now described as confirmed, not proposed. The assignments themselves did not change.
- **Why:** Marco confirmed the assignment after reading the details for each idea.

## 2026-11-01 17:41

- **Files:** `02_Ideation/04_Human+AI_Ideas.md`, `02_Ideation/01_How_might_we.md`, `02_Ideation/README.md`
- **Change:** New section "Questions for Marco's concepts": S01 to S03 assigned to the questions they answer or partly answer, with the part missing and the close question not assigned. Link added on both sides. `02_Human_Ideas.md` was not changed.
- **Why:** Marco asked to try to assign a question or a set of questions to his ideas.

## 2026-11-01 17:38

- **Files:** `02_Ideation/04_Human+AI_Ideas.md` (file created), `02_Ideation/_old/Human_Ideas.md` moved by Marco to `02_Ideation/02_Human_Ideas.md`; `02_Ideation/03_AI_Ideas.md`, `02_Ideation/README.md`, `02_Ideation/_old/README.md`, `02_Ideation/_old/Human+AI_Ideas.md`, `02_Ideation/_old/Ideas_prioritization.md`, `02_Ideation/_old/Chosen_concept.md`, `Index.md`
- **Change:** 327 concepts grouped into 27 families with 2 unclassified, with the author marks, the families held by one hand and the count. Links in `_old/` follow the moved file. `Index.md` lists the new files.
- **Why:** Marco asked to merge his ideas and the AI ideas and cluster them by direction, following his instructions.

## 2026-11-01 17:31

- **Files:** `02_Ideation/03_AI_Ideas.md` (file created), `02_Ideation/01_How_might_we.md`, `02_Ideation/README.md`, `Index.md`
- **Change:** New file with 324 AI concepts, twelve for each of the 27 How-Might-We questions, in one table per supercluster or remaining cluster, with 43 marked [risky], the directions found and the concepts dropped. Link added to `related` and "Connections" of the questions file.
- **Why:** Marco asked to create `03_AI_Ideas` following his instructions, to expand the range of concepts for each question.

## 2026-11-01 17:24

- **Files:** `02_Ideation/01_How_might_we.md`, `02_Ideation/README.md`
- **Change:** New "Superclusters" section: SC-01 groups CL-01 and CL-02, SC-02 groups CL-03, CL-04 and CL-05. CL-06 to CL-09 stay as they are. The theme names are the agent's proposals.
- **Why:** Marco asked for a further series of superclusters with these groupings; reason not stated.

## 2026-11-01 17:09

- **Files:** `02_Ideation/How_might_we.md` renamed `02_Ideation/01_How_might_we.md`; `02_Ideation/README.md`, `Index.md`, `01_Research/Analysis/Generated_User_Stories.md`, `01_Research/Analysis/research.html`, `AGENTS.md`
- **Change:** File renamed and its references updated. Instruction 36 added to the log of `AGENTS.md`: files of `02_Ideation/` start with a progressive number.
- **Why:** Marco asked to name the How-Might-We file with `01_` at the start and the files added later to the folder in a similar way; reason not stated.

## 2026-11-01 17:06

- **Files:** `02_Ideation/How_might_we.md`, `02_Ideation/README.md`
- **Change:** New "Clusters" section, before "Connections": the 27 questions in 9 clusters, each question in one. CL-01 is Marco's grouping of HMW-01, HMW-02 and HMW-12; the others are proposals on his example.
- **Why:** Marco asked to add a clustering of the How-Might-We questions at the end of the file, with connections like his example on the exact place and delay.

## 2026-11-01 16:51

- **Files:** `02_Ideation/How_might_we.md` (file created), `02_Ideation/README.md`, `01_Research/Analysis/Generated_User_Stories.md`, `01_Research/Analysis/research.html`, `Index.md`
- **Change:** New table of 27 How-Might-We questions from the 24 user stories, each with its story, quote and width, plus the thin stories and the comparison with Marco's first drafts. Link to it added to `related` and "Connections" of the user stories and to their copy in `research.html`.
- **Why:** Marco asked to generate a How-Might-We file from the user stories, as a numbered table with the linked story, following the instructions he gave.

## 2026-11-01 16:43

- **Files:** `01_Research/Analysis/Generated_User_Stories.md`, `01_Research/Analysis/research.html`, `01_Research/Analysis/README.md`
- **Change:** Persona names shortened in the table and in the stories. The four interview personas now use the short names the Counts section already had (Verona–Milan commuter, Como commuter, single-line commuter, outskirts hybrid worker). The desk personas keep who they are, and the rest moves into the moment of the story. Same text applied to the copy in `research.html`.
- **Why:** Marco said the personas are too long and asked to condense them without distorting them.

## 2026-11-01 16:40

- **Files:** `02_Ideation/AI_Ideas.md`, `Chosen_concept.md`, `How_might_we.md`, `Human+AI_Ideas.md`, `Human_Ideas.md`, `Ideas_prioritization.md` and `README.md` moved to `02_Ideation/_old/`; `02_Ideation/README.md` created; `AGENTS.md`, `Index.md`
- **Change:** The first round of ideation archived in `02_Ideation/_old/`, with its links to `01_Research/` corrected for the new depth and its README marked as archived. New empty-state README in `02_Ideation/`. `AGENTS.md` lists the new folder and `Index.md` lists the files under `02_Ideation/_old`.
- **Why:** Marco wants to redo everything done in the Ideation folder: put the current files in `_old` and repeat the whole process.

## 2026-10-28 11:37

- **Files:** `Brief/` moved to `00_Intro/Brief/`, `Metadata/` moved to `00_Intro/Metadata/`; `00_Intro/README.md` created. Paths and links updated in `CLAUDE.md`, `AGENTS.md`, `Index.md`, `00_Intro/Metadata/README.md`, `00_Intro/Metadata/metadata_schema.md`, `01_Research/plan.md`, `01_Research/desk_research_instructions.md`, `01_Research/Survey/survey_en.md`, `01_Research/Questions/initial_questions.md` and `01_Research/Analysis/research.html`.
- **Change:** Brief and metadata schema grouped in a new `00_Intro/` folder, with its own README; `AGENTS.md` lists it in the repository layout, and `CLAUDE.md` imports the schema from its new path.
- **Why:** Marco asked to put Brief and Metadata in a folder `00_Intro`; reason not stated.

## 2026-10-28 11:35

- **Files:** `02_Ideation/How_might_we.md`, `02_Ideation/README.md`
- **Change:** Moved Marco's How-Might-We questions (HMW-01, HMW-02 and the start of HMW-03) from `Research/Ideation/How_might_we.md`, where the editor had saved them after the move, into the empty `02_Ideation/How_might_we.md`; removed the leftover `Research/` folder. The README row describes the file's content.
- **Why:** Marco: "procedi", after being told the editor had recreated the file at the old path.

## 2026-10-28 11:24

- **Files:** `Research/` renamed `01_Research/`; `Research/Ideation/` moved to the root as `02_Ideation/`; `Questions/` moved to `01_Research/Questions/`. Paths and links updated in `.gitignore`, `CLAUDE.md`, `AGENTS.md`, `Index.md`, `Metadata/metadata_schema.md`, `Metadata/README.md`, `01_Research/README.md`, `01_Research/desk_research_instructions.md`, `01_Research/plan.md`, `01_Research/deepdive_interview_script.md`, `01_Research/Questions/initial_questions.md`, `01_Research/Analysis/Generated_Touchpoints.md`, `01_Research/Analysis/research.html`, the six category READMEs and three source lists in `01_Research/Desk_Research/Doc_Notes/`, and every file in `02_Ideation/`.
- **Change:** New folder layout. `AGENTS.md` lists `01_Research/Questions/` and `02_Ideation/` in the repository layout; `Index.md` now covers `01_Research/` and `02_Ideation/` and adds the two files of `Questions/`. The `02_Ideation/` README is titled "Ideation". Past log lines in `01_Research/progress.md` keep the old paths, as history. Marco's prompts in `01_Research/Analysis/Prompts/` (not committed) still name `Research/Generation/`.
- **Why:** Marco asked to move the Ideation folder out of Research, name the two `01 Research` and `02 Ideation`, and put Questions inside Research; he chose the underscore over the space.

## 2026-10-26 21:22

- **Files:** `Research/Generation/Chosen_concept.md`, `Research/Generation/Ideas_prioritization.md`, `Research/Generation/README.md`, `Index.md`
- **Change:** File created: `Chosen_concept.md`, the draft of the concept from FAM-01 and FAM-02 without C1-03: definition paragraph, five features with their touchpoints, stories and quotes, the cut list (22 at this stage, 5 at ideation), the thin places and the counts. `Ideas_prioritization.md` links to it; README and index list it.
- **Why:** Marco chose FAM-01 and FAM-02 and asked for them to be drafted into a concept document, without revisiting the choice; C1-03 excluded because it needs hardware or a change in the operator's organisation.

## 2026-10-26 20:51

- **Files:** `Research/Generation/Ideas_prioritization.md`, `Research/Generation/Human+AI_Ideas.md`, `Research/Generation/README.md`, `Index.md`
- **Change:** File created: `Ideas_prioritization.md`, the 27 concepts marked 0–3 on valuable, feasible and relevant, with a traced reason for each mark and the list of concepts whose axes disagree. Relevance was measured against the moment of each concept's HMW, because the brief names no single moment. `Human+AI_Ideas.md` links to it in `related` and Connections; README and index list it.
- **Why:** Marco asked for proposed marks on three axes, without ranking or choosing a concept; the build decision stays with him.

## 2026-10-26 20:26

- **Files:** `Research/Generation/Human+AI_Ideas.md`
- **Change:** Added the column "what each concept does" to the families table: for each concept, the one-line description from `AI_Ideas.md` as written, or a one-line summary of Marco's concept.
- **Why:** Marco needs the description of each idea while reading the table.

## 2026-10-26 20:18

- **Files:** `Research/Generation/Human+AI_Ideas.md`, `Research/Generation/AI_Ideas.md`, `Research/Generation/README.md`, `Index.md`
- **Change:** File created: `Human+AI_Ideas.md`, the 27 concepts of `Human_Ideas.md` and `AI_Ideas.md` in 12 families of directions, with authors, second directions and the families held by one hand. `AI_Ideas.md` links to it in `related` and Connections. README and `Index.md` follow Marco's renames (`AI_Ideas-md` to `AI_Ideas.md`, `Human_First_drafts.md` to `Human_Ideas.md`) and list the new file.
- **Why:** Marco asked to cluster his concepts and the AI concepts by direction, keeping the author of each, without ranking or recommending.

## 2026-10-26 19:55

- **Files:** `Research/Generation/AI_Ideas-md`, `Research/Generation/README.md`, `Research/README.md`, `Index.md`
- **Change:** File created: `AI_Ideas-md`, 24 concepts (twelve for HMW-01, twelve for HMW-02) in eleven directions, with [risky] marks and the dropped concepts. Created the folder README, added the `Generation/` row to `Research/README.md` and the folder's three files to `Index.md`.
- **Why:** Marco asked to widen the range of answers to his two How-Might-We questions, without ranking them; he decides what is relevant, valuable and feasible.

## 2026-10-26 18:05

- **Files:** `Research/Analysis/research.html`, `Research/Analysis/README.md`
- **Change:** A "Contradictions" block opens each section that has contradictions. In Touchpoints and Features it is the file's own contradictions block, moved from the end of the file to the top of the section. In Interviews and Desk research it gathers the "Contradiction with" lines from the Connections of the notes tagged `contradiction` (2 in each). The home page links to each block. The README row for the page now says so.
- **Why:** Marco asked for a contradictions section in every section that contains them; reason not stated.

## 2026-10-26 17:58

- **Files:** `AGENTS.md`
- **Change:** General instruction 35: update the folder README whenever a file is added or substantially modified, for every kind of file. The "Keep the READMEs current" rule under "Folder guides" now also covers substantial changes to content and non-Markdown files.
- **Why:** Marco noticed that the README in `Research/Analysis/` had not been updated when `research.html` was added.

## 2026-10-26 17:57

- **Files:** `Research/Analysis/research.html`, `Research/Analysis/README.md`
- **Change:** The page now opens on a home page listing seven sections (Touchpoints, Features, User stories, Interviews, Survey, Desk research, Plan and method) and shows one section at a time; a bar of section links stays at the top. Each section has its own contents list. Links to a row or a note open the section that holds it; search still covers every section. No content was changed. Added the page to the folder README.
- **Why:** Marco: the page was disordered, with everything on one page and hard to look at; he wants it split into sections so that the user can choose from the start which one to read.

## 2026-10-22 11:28

- **Files:** `AGENTS.md`, `Research/desk_research_instructions.md`
- **Change:** General instruction 34: after every update, commit and push automatically; instruction 33 marked as updated by it. Section 10 of the desk research instructions no longer says to commit only when asked.
- **Why:** Marco: "From now on please Commit and Sync after every update, automatically"; reason not stated.
- **Do not:** wait for Marco to ask before committing and pushing a completed update.

## 2026-10-22 11:20

- **Files:** `Research/Analysis/research.html`
- **Change:** Page rebuilt without `Research/Analysis/Human_Touchpoints(not_complete).md`, which is no longer rendered or listed in the page's contents; it stays in `Index.md`.
- **Why:** Marco: "Ignore Human_Touchpoints(not_complete).md and update research.html".

## 2026-10-22 00:56

- **Files:** `Research/Analysis/research.html`, `Research/Analysis/README.md`, `Research/Analysis/Prompts/README.md`, `Research/Analysis/Generated_Touchpoints.md`, `Index.md`
- **Change:** Marco moved the four prompts into `Research/Analysis/Prompts/` and replaced `Touchpoint.md` with `Human_Touchpoints(not_complete).md`. `Index.md` lists them at their new places (as unknown: no metadata block); folder guide for `Prompts/` created; the Analysis folder guide updated; the link to the touchpoint prompt in `Generated_Touchpoints.md` fixed. `research.html` rebuilt, as Marco had deleted it.
- **Why:** Marco asked again to build the research as a web interface (`Research/Analysis/Prompts/Generated_Reaearch_Report_Prompt.md`); the index and guides had to follow his moves first.

## 2026-10-22 00:33

- **Files:** `Research/Analysis/research.html`, `Research/Analysis/README.md`
- **Change:** File created again: one self-contained page with the 109 touchpoints, 26 features and 24 user stories, then the 153 other non-empty files listed in `Index.md` in full, in its order; rows link to the notes they cite and each note lists the rows that cite it; one search field filters every text block. Row in the folder guide.
- **Why:** Marco asked to build the research as a web interface again, after the touchpoints, features and user stories were rebuilt.

## 2026-10-22 00:15

- **Files:** `Research/Analysis/Generated_User_Stories.md`, `Research/Analysis/Generated_Features.md`, `Research/Analysis/README.md`, `Index.md`
- **Change:** File created: 24 user stories, one per feature with a traced value, each with its source line (feature · note · quote); 10 on interview personas, 14 on desk personas; 2 features sent back; 2 splits. In the features file F-14 is split into F-14a and F-14b and F-17 into F-17a and F-17b, F-14b and F-17b are marked [value not traced], the counts are updated and the new file is added to `related` and "Connections". Row in the folder guide and line in `Index.md`.
- **Why:** Marco asked to translate each feature into one user story with who, moment and value from the notes, to split a feature that needs two stories, and to send back the features whose value cannot be traced.

## 2026-10-21 19:00

- **Files:** `Research/Analysis/Generated_Features.md`, `Research/Analysis/Generated_Touchpoints.md`, `Research/Analysis/README.md`, `Index.md`
- **Change:** File created: 24 features, the minimum set that answers 97 of the 109 touchpoints, each with its evidence, [strong] (16) or [weak] (8), and its impact by number of touchpoints answered (High 4, Medium 6, Low 14); then 16 dropped features with the reason, the contradictions that touch the features and the counts. The touchpoints file gets the new file in `related` and "Connections"; row in the folder guide and line in `Index.md`.
- **Why:** Marco asked for the minimum set of features with the highest value per touchpoint, scored by how many touchpoints each answers.

## 2026-10-21 18:52

- **Files:** `Research/Analysis/Generated_Touchpoints.md`
- **Change:** TP-033 (alerts set for the usual train never arrive, or are not sent) changed from "missed? / direct?" to direct; the counts now read 58 direct and no marked row; the note on marked types removed from the introduction.
- **Why:** Marco: "correct the one with the question marks with direct".

## 2026-10-21 16:19

- **Files:** `Research/Analysis/README.md`
- **Change:** Row for `research.html` removed from the folder guide.
- **Why:** Marco: "we'll rebuild research.html later, now I'll delete it".

## 2026-10-21 16:15

- **Files:** `Research/Analysis/Generated_Touchpoints.md`, `Research/Analysis/README.md`, `Index.md`, and the 17 notes cited for the first time: AP-003, AP-012, AP-016, AP-017, AP-019, GR-003, GR-008, GR-009, GR-014, GR-015, GR-027, GR-045, GR-048, GR-053, OF-004, OR-016, OR-017 in `Research/Desk_Research/Doc_Notes/`
- **Change:** `Generated_Touchpoints.md` rebuilt from scratch after Marco deleted it: 109 touchpoints (57 direct, 40 indirect, 11 missed, 1 marked "missed? / direct?") from 59 notes, with the interview transcripts read in full and quoted in 4 rows; 9 contradictions, coverage gaps and counts. The 17 newly cited notes get the file in `related` and a line in "Connections"; the 42 notes cited before are all still cited. `Index.md` and the folder guide drop `Generated_Features.md`, `Generated_User_Stories.md` and `Generated_Research_Report.md`, which Marco deleted; the folder guide says `research.html` is out of date.
- **Why:** Marco ran the touchpoint prompt again (`Research/Analysis/Generated_Touchpoint_Prompt.md`) after deleting the earlier output; reason not stated.

## 2026-10-19 21:57

- **Files:** `Index.md`, `Research/Analysis/README.md`
- **Change:** Lines for `Research/Analysis/Generated_Research_Report.md` and `Research/Analysis/Generated_Reaearch_Report_Prompt.md`, two empty files with no metadata block, listed as unknown in the index and named in the folder guide.
- **Why:** The agent's own initiative before the commit Marco asked for: the rules require every file in `Research/` to be in the index and in its folder guide.

## 2026-10-19 21:31

- **Files:** `Research/Analysis/research.html`, `Research/Analysis/README.md`, `Research/Analysis/Generated_User_Stories.md`, `Index.md`
- **Change:** File created: `research.html`, one self-contained page with the touchpoints, features and user stories, then the 150 other files listed in `Index.md` in full, in its order; rows link to the notes they cite and each note lists the rows that cite it; one search field filters every text block. Row in the folder guide. In `Generated_User_Stories.md`, the "Personas" line at the top, overwritten by mistake in the previous change, is restored, and the stale persona counts under "Counts" are corrected (6, 10, 1, 4). Its line in `Index.md` moves after the features file, by date.
- **Why:** Marco asked to build the research as a web interface that opens offline, browsable and searchable, rendering only what is in the files. The fix in the stories file is the agent's own: its previous edit replaced the wrong line.

## 2026-10-19 21:19

- **Files:** `Research/Analysis/Generated_User_Stories.md`, `Research/Analysis/Generated_Features.md`, `Research/Analysis/README.md`, `Index.md`
- **Change:** File created: 60 user stories, one per feature with a traced value, each with its source line (feature · note · quote); 13 features sent back with the reason, one split. In the features file F-049 is split into F-049a and F-049b, the 13 features without a traced value are marked [value not traced], the counts are updated and the new file is added to `related` and "Connections". Rows for the new file and for the empty `Generated_User_Stories_Prompt.md` (listed as unknown) in the folder guide and in `Index.md`.
- **Why:** Marco asked to translate each feature into one user story with who, moment and value taken from the notes, to split a feature that needs two stories, and to send back the features whose value cannot be traced.

## 2026-10-19 21:03

- **Files:** `Research/Analysis/Generated_Features.md`, `Research/Analysis/Generated_Touchpoints.md`, `Research/Analysis/README.md`, `Index.md`
- **Change:** File created: 72 features proposed for the touchpoints (23 [strong], 49 [weak]), each with the touchpoints it answers and the quotes behind it, then 17 dropped features with the reason, the contradictions that touch them and the counts. The touchpoints file gets the new file in `related` and "Connections". Rows for the new file and for the empty `Generated_Features_Prompt.md` (listed as unknown) in the folder guide and in `Index.md`.
- **Why:** Marco asked to propose the features a service could offer at each touchpoint, anchored to the data, marked by the strength of the evidence, with the dropped ones listed.

## 2026-10-19 20:46

- **Files:** `Research/Analysis/Generated_Touchpoints.md`, `Research/Analysis/README.md`, `Research/README.md`, `Index.md`, and the 42 notes it cites (the three interview notes, `Research/Survey/survey_results.md` and 38 notes in `Research/Desk_Research/Doc_Notes/`)
- **Change:** File created: 85 touchpoints of the commute (47 direct, 30 indirect, 8 missed) with phase, mode, moment and the quotes behind each, then contradictions, coverage gaps and counts. Each cited note gets the new file in `related` and a line in "Connections". Folder guide for `Research/Analysis/`; row in `Research/README.md`; group in `Index.md`, where the two files of the folder without a metadata block are listed as unknown.
- **Why:** Marco asked to extract the touchpoints from the research notes with the prompt in `Research/Analysis/Generated_Touchpoint_Prompt.md`.

## 2026-10-19 12:40

- **Files:** `AGENTS.md`
- **Change:** General instruction 33: every commit Marco asks for is pushed right after.
- **Why:** Marco: "pusha sempre quando ti dico di committare"; reason not stated.

## 2026-10-19 12:33

- **Files:** `Metadata/metadata_schema.md`, `Research/Survey/survey_results.md`, `Index.md`, `AGENTS.md`
- **Change:** New origin tag `survey` in section 8 of the schema; `survey_results.md` retagged from `interview` to `survey`, in the file and in `Index.md`. `AGENTS.md`: the "Index" rule lists `survey` among the activities, and general instruction 32.
- **Why:** Marco: "Aggiungi il tag survey", after the agent reported that no origin tag fitted the survey results.

## 2026-10-19 12:21

- **Files:** `Research/Survey/survey_results.md`, `Research/Survey/README.md`, `Index.md`, `.gitignore`
- **Change:** File created: summary of the first survey export (21 answers, 18 kept, 17 from Belgium), with counts per question, open answers, a comparison with the interviews and what it adds to the open issues. The CSV files were extracted from the zip exports into `survey_<lang>.csv`; the zip files are kept out of Git too.
- **Why:** Marco put the exported results in `Responses/` and asked for a note summarising them and tracing differences between countries.

## 2026-10-19 12:06

- **Files:** `Research/Survey/Responses/README.md`, `Research/Survey/README.md`, `.gitignore`
- **Change:** Folder `Research/Survey/Responses/` created with its guide, for the CSV exports of the survey answers, one per language; the CSV files kept out of Git; row added to the survey folder guide.
- **Why:** Marco has the first survey results and asked for folders to copy the files into, and which format to use. Keeping the CSV files out of Git is the agent's choice: the open answers may contain identifying details.

## 2026-10-16 16:06

- **Files:** the folder `Research/Desk_Research/Source_Notes/` renamed `Research/Desk_Research/Doc_Notes/`, and the 142 files whose links or text named it, among them `AGENTS.md`, `Index.md` and the guides
- **Change:** Folder renamed; relative links recomputed and the name replaced in the text (the guide is now titled "Doc Notes"; general instruction 31 in `AGENTS.md` names the new folder).
- **Why:** Marco: "Chiamala Doc_Notes".

## 2026-10-16 16:05

- **Files:** the folder `Research/Sources/` moved and renamed `Research/Desk_Research/Source_Notes/` (132 notes, 8 lists, 7 guides); every file whose links or paths pointed to it, among them `AGENTS.md`, `Index.md`, `Research/README.md`, `Research/plan.md`, `Research/progress.md`, `Research/desk_research_instructions.md`, `Research/open_issues.md`, the interview notes, the files in `Research/Survey/`, `Metadata/metadata_schema.md`; new guide `Research/Desk_Research/README.md`
- **Change:** Folder moved next to `docs/` and `docs_md/` and renamed to say that it holds synthesis notes, not the original sources. All relative links recomputed (2,832 checked; none broken by the move) and the paths written in the text updated; the guide of the folder retitled "Source Notes" with a sentence on what the notes are. `AGENTS.md`: layout table and general instruction 31. The local text copies in `docs_md/` had their links back to the notes corrected too.
- **Why:** Marco asked to move `Sources` inside `Desk_Research` and to rename it so that the name reflects that the files are synthesis notes and not the original sources.
- **Do not:** call this folder `Sources`, or put the notes back in `Research/` apart from the documents.

## 2026-10-15 23:16

- **Files:** `Research/Survey/direct_posts.md`, `Research/Survey/posting_venues.md`, `Research/Survey/permission_requests.md`
- **Change:** Spanish post in the SurveyCircle template added for r/SurveyCircle_es; the community added to the Spanish venues and to the Spanish list of social channels.
- **Why:** Marco supplied the rules of r/SurveyCircle_es, which require the community's template with the original and the SurveyCircle link.

## 2026-10-15 23:13

- **Files:** `Research/Survey/direct_posts.md`, `Research/Survey/posting_venues.md`, `Research/Survey/permission_requests.md`
- **Change:** French SurveyCircle post aligned with the community's template: "SUJET DE L'ÉTUDE" and "GROUPE CIBLE" in place of the labels assumed before; the notes saying the rules were not checked removed.
- **Why:** Marco supplied the rules and the pinned template of r/SurveyCircle_fr.

## 2026-10-15 23:12

- **Files:** `Research/Survey/direct_posts.md`, `Research/Survey/posting_venues.md`, `Research/Survey/permission_requests.md`
- **Change:** French post in the SurveyCircle template added for r/SurveyCircle_fr; the community added to the French venues and to the French list of social channels.
- **Why:** Marco pointed to r/SurveyCircle_fr and asked to check it; its rules could not be read, so the template of the Italian SurveyCircle community was assumed and the assumption is stated in the files.

## 2026-10-15 23:08

- **Files:** `Research/Survey/posting_venues.md`, `Research/Survey/permission_requests.md`
- **Change:** Reddit r/sondages added to the French venues and to the French list "Social, forums and forms".
- **Why:** Marco found r/sondages and its rules, which accept external surveys.

## 2026-10-15 23:04

- **Files:** `Research/Survey/direct_posts.md`, `Research/Survey/posting_venues.md`
- **Change:** Italian post rewritten in the template of r/SurveyCircle_it (topic, target, duration, SurveyCircle link, original link), as a new subsection under "Italian"; the community added to the Italian venues.
- **Why:** Marco found r/SurveyCircle_it, whose rules require a fixed template, and asked to adapt the message to them.

## 2026-10-15 22:59

- **Files:** `Research/Survey/direct_posts.md`, `Research/Survey/README.md`, `Index.md`
- **Change:** File created: the post to publish directly, without asking permission, in Italian, English, German, French, Dutch and Spanish, each with a title and the link to the form in its language. Row added to the folder guide and line to `Index.md`.
- **Why:** Marco asked for a version of the messages for direct posts, without asking permission.

## 2026-10-15 22:56

- **Files:** `Research/Survey/posting_venues.md`, `Research/Survey/permission_requests.md`
- **Change:** In the German section, Reddit r/de replaced with r/samplesize_DACH.
- **Why:** The moderators of r/de answered Marco that surveys are not allowed there and pointed to r/samplesize_DACH; Marco then asked to look for similar communities for the other languages, and none could be found.

## 2026-10-15 22:32

- **Files:** `Research/Survey/permission_requests.md`
- **Change:** Under each language, after the e-mail addresses, a list "Social, forums and forms" with the links of the venues from `posting_venues.md` that have no e-mail address, and what to do on each (post directly or ask the moderators first).
- **Why:** Marco asked for the links of the places where to post the message on social media or similar, ordered by language, as was done for the e-mails.

## 2026-10-14 18:38

- **Files:** `Research/Survey/permission_requests.md`
- **Change:** The recipient list under each language reduced to one line of addresses separated by commas, ready to paste in Gmail; names, per-association subjects and notes removed.
- **Why:** Marco needs only the list of addresses separated by commas, to copy and paste in Gmail.
- **Do not:** go back to one block per recipient in this file.

## 2026-10-14 10:19

- **Files:** `Research/Survey/permission_requests.md`
- **Change:** Under each language, a list of recipients taken from the "Mail" lines of `posting_venues.md` (18 addresses): for each, the name of the association, the address and a subject made of the message's subject and the association's name.
- **Why:** Marco asked for the list of the addresses found in the venues file under each language, each with a subject naming the association or body to send it to.

## 2026-10-14 00:21

- **Files:** `Research/Survey/posting_venues.md`, `Research/Survey/permission_requests.md`
- **Change:** Links of the Spanish form added: respondents' link and edit link in the two tables of the venues file, respondents' link in the Spanish permission message.
- **Why:** Marco built the Spanish form and supplied the links from the execution log.

## 2026-10-14 00:19

- **Files:** `Research/Survey/posting_venues.md`
- **Change:** The Spanish additions applied again on the version Marco had saved: the Catalan association moved from "Left out" to a "Spanish" section in the block format, and a Spanish row in the two tables of form links.
- **Why:** Marco updated the venues file in the meantime and overwrote the earlier change; he asked to redo the Spanish integration.

## 2026-10-14 00:13

- **Files:** `Research/Survey/survey_es.md`, `Research/Survey/build_google_forms.gs`, `Research/Survey/permission_requests.md`, `Research/Survey/posting_venues.md`, `Research/Survey/README.md`, `Research/plan.md`, `Index.md`
- **Change:** File created: the Spanish version of the survey. Script: Spanish texts and the function `buildEs`. Permission requests: Spanish message, with the form link still to add. Venues: the Catalan association for public transport moved from "Left out" to a new "Spanish" section in the same block format as the others, with its address; a Spanish row in the two tables of form links. Guides, plan and index updated.
- **Why:** Marco: "Create a spanish version of the message and the survey for the catalan association for public transport, also modify the structure of the venue as the other entries".

## 2026-10-14 00:09

- **Files:** `Research/Survey/posting_venues.md`
- **Change:** The entry "French-speaking Switzerland" (pro-bahn.ch) removed from the French section; Pro Bahn Schweiz stays only in the German section.
- **Why:** Marco: "probahn.ch should be in german".

## 2026-10-13 20:54

- **Files:** `Research/Survey/posting_venues.md`
- **Change:** "Mail" line added again under "Contact" on the 30 venues that lacked it after Marco rewrote the file; 8 filled with the addresses already found, the others left empty. The two lines Marco wrote himself were not touched.
- **Why:** Marco: "Inserisci il campo mail - **Mail:** per tutti i posting venues che l'ho riscritto".

## 2026-10-13 20:39

- **Files:** `Research/Survey/permission_requests.md`, `Research/Survey/README.md`, `Index.md`
- **Change:** File created: the message asking permission to share the survey, in Italian, English, German, French and Dutch, each with the link to the form in its language. Row added to the folder guide and line to `Index.md`.
- **Why:** Marco asked for a mail or message to ask permission, one per language, saying that he is taking a User Experience course, is collecting information to design a service for commuters, that the questionnaire is anonymous and that they can read it.

## 2026-10-13 20:32

- **Files:** `Research/Survey/posting_venues.md`
- **Change:** The "Mail" line left empty on the 23 venues with no address, for Marco to fill; the 9 addresses already found stay.
- **Why:** Marco: "Aggiungi - **Mail:** a tutti, poi lo compilo io".

## 2026-10-13 20:30

- **Files:** `Research/Survey/posting_venues.md`
- **Change:** A "Mail" line added under "Contact" for each of the 32 venues, with the address where one was found, how it was found when it is not confirmed, or the reason why there is none.
- **Why:** Marco added a "Mail" field to one venue and asked to fill it for all of them with the information already collected.

## 2026-10-13 20:28

- **Files:** `Research/Survey/posting_venues.md`
- **Change:** The 32 posting venues changed from table rows to one block each: a heading with the name and, one under the other, link, permission and contact.
- **Why:** Marco asked for the contact information in better order, one item under the other and not side by side.

## 2026-10-13 20:00

- **Files:** `Research/Survey/posting_venues.md`
- **Change:** The table "The forms" split into two sections: "Forms: links for respondents" and "Forms: links to edit".
- **Why:** Marco: "Distinguili in due sezioni diverse"; reason not stated.

## 2026-10-13 20:00

- **Files:** `Research/Survey/posting_venues.md`
- **Change:** Column with the edit links of the five Google Forms added to the table "The forms".
- **Why:** Marco: "metti anche i link di edit"; reason not stated.

## 2026-10-13 19:58

- **Files:** `Research/Survey/posting_venues.md`
- **Change:** Section "The forms" completed with the respondents' links of the English, German and French forms.
- **Why:** Marco supplied the remaining links from the execution logs.

## 2026-10-13 19:55

- **Files:** `Research/Survey/posting_venues.md`
- **Change:** New section "The forms" with the respondents' links of the Google Forms built by Marco; Italian and Dutch recorded, the other three to add.
- **Why:** Marco built the five forms and gave the links from the execution logs, to keep them with the list of places where to post.

## 2026-10-13 14:48

- **Files:** `Research/Survey/build_google_forms.gs`, `Research/Survey/survey_en.md`
- **Change:** The script now builds one form per run (`buildEn`, `buildIt`, `buildDe`, `buildFr`, `buildNl`) and writes in the log which step failed without stopping. The note in `survey_en.md` says one language per run.
- **Why:** Marco ran the script and Google returned "Si è verificato un errore sconosciuto", with no indication of where it failed.

## 2026-10-12 23:13

- **Files:** `Index.md`, `AGENTS.md`
- **Change:** `Index.md` merged with the version Marco had edited and not saved in his editor (dated 2026-10-12 21:08): from his version, the removal of the four transcripts and of the eight list files (`*_candidates.md`, `*_to_obtain.md`); from the version on disk, the pain-point tags and the lines of `open_issues.md` and of the survey files. `AGENTS.md`: the "Index" rule and general instruction 30 record the two exclusions.
- **Why:** Marco: "Fai merge del file Index delle due versioni"; the two versions were his unsaved edit and the file on disk.
- **Do not:** list transcripts or lists of sources in `Index.md`.

## 2026-10-12 22:49

- **Files:** `Research/Survey/survey_en.md`, `survey_it.md`, `survey_de.md`, `survey_fr.md`, `survey_nl.md`, `posting_venues.md`, `build_google_forms.gs`, `README.md` (all in `Research/Survey/`), `Research/survey_draft.md`, `Research/plan.md`, `Research/README.md`, `AGENTS.md`, `Index.md`
- **Change:** Files created in the new folder `Research/Survey/`: the survey in five languages (the earlier `Research/survey_draft.md` became `survey_en.md` and was deleted), the list of places where to post it with links and contacts, a script that builds the Google Forms, and the folder guide. The request for a follow-up conversation was removed from the survey. `plan.md`: new subsection "Commuter survey" in section 7. `AGENTS.md`: general instruction 29, the language rule and the layout table.
- **Why:** Marco asked to add the survey to the plan, to remove the follow-up conversation because there will be no time for it, to list with links where to post it and who to ask for permission, to make a version for each language of those places, and to explain how to fill the forms without copying and pasting.

## 2026-10-12 21:43

- **Files:** `Research/survey_draft.md`, `Research/README.md`, `Index.md`
- **Change:** File created: the draft of an online commuter survey, 24 questions of which 22 closed and 2 open and optional, in blocks that name the open issues they address. Row added to `Research/README.md` and line to `Index.md`.
- **Why:** Marco is not sure he can do new interviews and asked for help with a survey, with mostly closed questions and open answers kept to a minimum.

## 2026-10-12 21:39

- **Files:** 136 files in `Research/Sources/` (source files, lists and indexes), `AGENTS.md`, `Research/README.md`, `Research/desk_research_instructions.md`, `Research/plan.md`, `Research/progress.md` and the other guides that named the folders
- **Change:** Every path to the downloaded documents and their text copies now points to `Research/Desk_Research/docs/` and `Research/Desk_Research/docs_md/`: the "Local copy" and "Markdown copy" rows of the source files, the repository layout in `AGENTS.md`, the instructions and the guides. The local text copies had their links back to the source files corrected too.
- **Why:** Marco moved `docs/` and `docs_md/` under `Research/Desk_Research/`, which broke the links; asked whether to update all the paths, he answered "vai".

## 2026-10-12 21:36

- **Files:** `Index.md`, `.gitignore`
- **Change:** `Index.md`: removed the 128 lines of the text copies in `Research/Desk_Research/docs_md/`, which the last regeneration had picked up after the folders were moved. `.gitignore`: added `Research/Desk_Research/docs/` and `Research/Desk_Research/docs_md/`.
- **Why:** Change made by the agent on its own initiative. Marco moved `docs/` and `docs_md/` under `Research/Desk_Research/`; the old ignore rules no longer covered them, so the publishers' documents could have been committed, and the text copies are working copies, not notes for the index.

## 2026-10-12 21:36

- **Files:** `Index.md`, `AGENTS.md`
- **Change:** `Index.md`: the lines of the `README.md` files removed (11 lines). `AGENTS.md`: the "Index" rule says READMEs are not listed; general instruction 28.
- **Why:** Marco: "da ora in poi non inserire i file readme tra gli elementi dell'index"; reason not stated.
- **Do not:** list `README.md` files in `Index.md`.

## 2026-10-12 21:30

- **Files:** `Research/open_issues.md`, `Research/README.md`, `Index.md`
- **Change:** File created: `Research/open_issues.md`, with 14 open questions, 12 weak sources and 7 contradictions, divided by typology and rated by priority (high, medium, low) and criticality (critical, major, minor). Row added to `Research/README.md`; `Index.md` regenerated.
- **Why:** Marco: "Create an .md file with open questions, weak sources and contradictions - Put in the /Research folder. Divide them by typology, priority and criticality"; reason not stated.

## 2026-10-12 21:22

- **Files:** the 3 notes files in `Research/Interviews/`, 61 source files in `Research/Sources/`, `Metadata/metadata_schema.md`, `AGENTS.md`, `Index.md`
- **Change:** Interview notes: the section "What this adds to the desk research" renamed "Findings (agent's reading)", with the finding numbers (F1–F76) and the mention of the deleted analysis removed; the findings themselves are kept. Twelve pain-point tags added to the schema (section 8) and applied to the 64 notes that hold evidence of them; the "Connections" sentences name the tag. `AGENTS.md`: general instruction 27. `Index.md` regenerated.
- **Why:** Marco: the analysis will come back in another form with another naming system for the findings, so the findings stay in the interviews without the older categorisation; and he asked for tags for the single pain points, few but granular.
- **Do not:** cite the old finding numbers F1–F76 in the notes.

## 2026-10-12 21:08

- **Files:** the 132 source files and the 8 list files in `Research/Sources/`, the 3 notes files in `Research/Interviews/`, `Research/deepdive_interview_script.md`, `Metadata/metadata_schema.md`, `Index.md`
- **Change:** The `related` fields and the "Connections" sections were rebuilt without the partial analysis: links now come from 41 groups read in the notes themselves (same study, document or product; same pain point or moment of the commute), from product and review pairs, lists of the same category, shared pain points among the interview notes, and the activity of the plan. 144 notes, 1,730 links; no note links to the analysis any more. Tag `contradiction` kept on the same four notes. Schema section 9 reworded; `Index.md` regenerated without the analysis, which Marco deleted.
- **Why:** Marco repeated the task of turning the files into a network with one more rule: "Ignore any partial analysis made during the research".
- **Do not:** derive links from the partial analysis or link notes to it.

## 2026-10-12 20:48

- **Files:** the 132 source files and the 8 list files in `Research/Sources/`, the 3 notes files in `Research/Interviews/`, `Research/desk_research_partial_analysis.md`, `Research/deepdive_interview_script.md`, `Metadata/metadata_schema.md`, `Metadata/README.md`, `AGENTS.md`, `Research/desk_research_instructions.md`, `Index.md`
- **Change:** Each of the 145 research notes now has a `related` field in its metadata block and a "Connections" section at the end, with one sentence per link (1,020 links). Links come from sources cited together in a finding of the analysis, product and review pairs, lists of the same category, interview notes sharing pain points, and the activity of the plan each note was collected for. Tag `contradiction` added to four notes (AR-006 and GR-047; the interview notes of two participants). Schema: `related` field (new section 9), marker tag `contradiction`. `AGENTS.md`: general instruction 26. Templates and `Index.md` updated. Transcripts not touched.
- **Why:** Marco asked to turn the files into a network: related links by file name between notes that share material evidence, a readable sentence for each shared pain point, tags only from the vocabulary, contradictions on facts marked on both sides with both versions kept.
- **Do not:** add a link with no evidence behind it, edit a transcript, or add a tag outside the vocabulary.

## 2026-10-12 20:30

- **Files:** `Index.md`, `AGENTS.md`
- **Change:** `Index.md` now lists only the 161 Markdown files in `Research/` and its subfolders; the groups for the repository root, `Brief/`, `Questions/` and `Metadata/` were removed. `AGENTS.md`: the "Index" rule and the layout table say the same.
- **Why:** Marco: "Put in the Index only the files in the Research Folder"; reason not stated.

## 2026-10-12 20:29

- **Files:** `Index.md`, `AGENTS.md`
- **Change:** `Index.md` rewritten in the line format `- filename — [tags · status · grade · confidence]`: 172 Markdown files, grouped by folder, ordered by date, oldest first; files without a metadata block are now listed with `unknown`. `AGENTS.md`: the "Index" rules rewritten with the format and the rules Marco gave.
- **Why:** Marco asked for fixes: this exact format, one line per file with no summaries or commentary, order by date, status always shown, `unknown` for files without frontmatter and for missing fields, nothing invented, and a report of unreadable files and of files whose declared activity does not match the file name.
- **Do not:** go back to tables with links, summaries or extra columns in `Index.md`.

## 2026-10-12 20:06

- **Files:** `Index.md`, `AGENTS.md`
- **Change:** `Index.md` rewritten: one row for each of the 153 files with a metadata block, grouped by folder, with only the linked file name and its tags; the earlier columns (year, geography, grade, summary) were removed and remain in the folder READMEs. `AGENTS.md`: new "Index" rules before "Folder guides", general instruction 25, layout table reworded.
- **Why:** Marco: the index must show the file name and its tags, one row per note, to help the agent connect and find things faster without searching the whole repository; he asked to put it in `AGENTS.md` as an instruction.

## 2026-10-12 20:00

- **Files:** `Metadata/metadata_schema.md`, `Metadata/README.md`, `AGENTS.md`, `Research/desk_research_instructions.md`, `Index.md`, `Brief/brief.md`, `Questions/initial_questions.md`, `Questions/prompt.md`, `Research/plan.md`, `Research/progress.md`, `Research/deepdive_interview_script.md`, `Research/desk_research_partial_analysis.md`, the 3 notes files in `Research/Interviews/`, the 132 source files and the 8 list files in `Research/Sources/`
- **Change:** Schema: section 8 rewritten with the new tags (phase, origin, type, topics, in this order, at most six); the `channel` field and its section removed, sections renumbered; type tags reduced from 11 to 9 (`rules` replaces `instructions`, `schema` and `prompt`). Every file: `tags` rewritten in the new order, `channel` line removed, `date` updated. Templates in the desk research instructions updated. `AGENTS.md`: general instruction 24 and the list of fields in section 4. The local text copies in `Research/docs_md/` were retagged too.
- **Why:** Marco wants the tags of the metadata layer assigned correctly, with the smallest number of tags for the knowledge base: one for the phase (research now, design or development later), one for the kind of source (interview, desk) and the topics. He chose the origin tag over the `channel` field, the eight topics as they were, and nine types.
- **Do not:** bring back the `channel` field, or free tags such as `intercity-commuting` and `discovery`.

## 2026-10-12 19:14

- **Files:** `Index.md`, `AGENTS.md`
- **Change:** File created: `Index.md` in the repository root, with one row for each of the 132 source files of the desk research and each of the 3 interview notes files, linked. `AGENTS.md`: the repository layout table now lists `Index.md` in the root and the `Research/Interviews/` folder.
- **Why:** Marco: "Crea un file Index.md nella root con una riga per ogni nota generata dalla desk research e dalle interviste"; reason not stated.

## 2026-10-12 19:10

- **Files:** `Research/Interviews/Valentina_Di_Floriano_notes.md`, `Research/Interviews/Valentina_Di_Floriano_1_notes.md`, `Research/Interviews/Valentina_Di_Floriano_2_notes.md`, `Research/Interviews/README.md`, `Research/README.md`
- **Change:** The two notes files of the interview recorded in two parts were merged into one, `Valentina_Di_Floriano_notes.md`, which links both transcripts; the two separate files were deleted. The folder guides now say one notes file per interview.
- **Why:** Marco: "Fai un solo file di Valentina Di Floriano"; reason not stated.
- **Do not:** split the notes of one interview by recording.

## 2026-10-12 19:08

- **Files:** `Research/Interviews/Matteo_Rizzetto_notes.md`, `Research/Interviews/Marco_Palermo_notes.md`, `Research/Interviews/Valentina_Di_Floriano_1_notes.md`, `Research/Interviews/Valentina_Di_Floriano_2_notes.md`, `Research/Interviews/README.md`, `Research/README.md`
- **Change:** Files created: one notes file for each of the four interview transcripts, placed directly in `Research/Interviews/`, and the folder guide. `Research/README.md`: row for `Interviews/` and the state of the interviews updated.
- **Why:** Marco: "Crea un file di note per ogni transcript delle interviste, mettili direttamente in Interviews"; reason not stated. The folder guide was added by the agent because every folder must have one.

## 2026-10-08 09:13

- **Files:** `Brief/brief.md`, `Research/desk_research_instructions.md`, `Research/desk_research_partial_analysis.md`, `Research/progress.md`, `AGENTS.md`
- **Change:** Scope widened from the Italian commuter to intercity commuting in multimodal environments in general. Brief: new "Scope" section at the end, marked as added by Claude; Marco's text untouched. Instructions: new first bullet in section 3, Geography bullet no longer puts Italy first, section 10 allows changing the brief when Marco asks. Analysis: scope note in the introduction and one entry under "Decisions taken"; no finding rewritten. `AGENTS.md`: instruction 23 marked as applied.
- **Why:** Marco: "allargare lo scope del brief non pensiamo solo al pendolare italiano, ma facciamo una analisi generica in ambienti multimodali, visto che in italia l'86% usa l'auto e poi vediamo".
- **Do not:** treat Italy as the home market that sets the order of the search or the reference for the findings.

## 2026-10-08 09:12

- **Files:** 17 source files in `Research/Sources/` (GR-003, GR-006, GR-007, GR-014, GR-017, GR-020, GR-035, GR-037, GR-040, GR-041, GR-045, GR-046, GR-047, GR-048, AP-023, OF-001, OF-002), `Research/Sources/Global_Reports/README.md`, `Research/Sources/Academic_Papers/README.md`, `Research/Sources/Online_Forums/README.md`, `Research/desk_research_partial_analysis.md`, `Research/deepdive_interview_script.md`, `Research/README.md`, `Research/progress.md`
- **Change:** The pages never read of the 17 sources marked "in part" were read and recorded in each source file: "Read" row now "in full", new bullets under "Data and quotes used" with pages or post dates, "Limits" rewritten; OF-001 and OF-002 retitled as whole threads. Indexes: "Read" column set to "in full" for the 17. Analysis: findings F62 to F76 added, F18 and F57 extended, counts (124 in full, 1 in part, 7 not read), summary, evidence against the brief, open points, decisions and limits updated. Interview script: five checks added inside existing points, timings unchanged. AR-007 stays "in part" because of its paywall.
- **Why:** Marco: "completa la lettura delle 17 fonti non completate e aggiorna i file collegati come prima".

## 2026-10-07 23:16

- **Files:** `AGENTS.md`
- **Change:** Added general instruction 23 to the log in section 1: widen the scope of the brief from the Italian commuter to a general analysis of multimodal environments. Only the instruction is recorded; the brief, the scope section of the desk research instructions and the analysis are not changed yet.
- **Why:** Marco: "direi anche di allargare lo scope del brief non pensiamo solo al pendolare italiano, ma facciamo una analisi generica in ambienti multimodali, visto che in italia l'86% usa l'auto e poi vediamo". He asked for it to be done after the reading in progress.

## 2026-10-07 19:22

- **Files:** 20 source files in `Research/Sources/Academic_Papers/` (AP-002 to AP-012, AP-015, AP-016, AP-019, AP-020, AP-022, AP-023, AP-025, AP-026, AP-027), `Research/Sources/Academic_Papers/README.md`, `Research/Sources/Academic_Papers/AP_to_obtain.md`, `Research/desk_research_partial_analysis.md`, `Research/deepdive_interview_script.md`, `Research/README.md`, `Research/progress.md`
- **Change:** The 18 papers Marco supplied as PDF were renamed to the name of their source file, converted to Markdown in `docs_md/Academic_Papers/` and read; each source file now has the links to the local copies, a "Read" row, "What it says" rewritten, the evidence with PDF pages under "Data and quotes used", and "Limits". AP-002 and AP-020 are marked as not obtained (payment needed); the file `AP_002.pdf` is a second copy of AP-015 and was left untouched. Analysis: findings F5, F9, F21, F30 and F31 rewritten from the full texts, F53 to F61 added, summary, evidence against the brief, open points, decisions and limits updated, counts corrected to 125 sources read and 7 not read; the summary's "seven questions have no material" corrected to three open and nine with indirect evidence. Interview script rewritten in place as version 4: six probes added inside existing points of topics 1, 2, 3 and 5, timings unchanged at 45 minutes. Index of the papers: 18 rows updated (copy, read, one-line description) and the note on the copies. `AP_to_obtain.md` reduced to the two papers still missing, with the list of those obtained. `Research/README.md`: counts and versions.
- **Why:** Marco obtained the missing papers, put them in the folder with the others and asked to turn them into Markdown, analyse them, put the results where they were put before and update the same files as before. He tagged the two he could not obtain as "not obtained | payment needed".

## 2026-10-07 15:16

- **Files:** all the source files in `Research/Sources/` (six categories), the six category `README.md` indexes, `Research/desk_research_partial_analysis.md`, `Research/deepdive_interview_script.md`, `Research/README.md`, `Research/progress.md`
- **Change:** Every source file updated after reading its text copy: a "Read" row saying how much was read (in full, by chapter with the pages, or not read with the reason), "What it says" rewritten where the reading changed it, evidence added to "Data and quotes used" with page numbers, and "Limits" rewritten. Category indexes: new "Read" column and one-line summaries taken from the source files. Partial analysis rewritten in place from the evidence: findings F1 to F32 revised with the same numbers, F33 to F52 added, list of the 25 sources that could not be read. Interview script moved to version 3 in place: same sequence, new probes on hybrid weeks and distance, the moment of the decision, the buffer at a change, liking the means used and the handling of a disruption; two participant profiles added; timings now add up to 45 minutes.
- **Why:** Marco asked to complete the reading, because he does not want to hear that the reading was partial, to update the source files with the evidence and, if needed, to update the deep-dive script.

## 2026-10-07 12:38

- **Files:** `Research/desk_research_partial_analysis.md`, `Research/deepdive_interview_script.md`, `Research/README.md`, `Research/plan.md`, `Research/progress.md`
- **Change:** File created: the partial analysis of the desk research, with partial answers to Q1–Q40, 32 numbered findings with sources and confidence, the evidence against the brief and the open points. Interview script rewritten in place as version 2: same sequence of topics, each now starting from the points left open by the desk research, with probes that test the findings, a journey drawing, a more specific choice of participants and timings for 45 minutes. Its metadata block now follows the schema. Folder guide, plan and progress updated.
- **Why:** Marco asked to read the collected material and write the partial analysis from the source files, and then to draft a version 2 of the deep-dive interview script that integrates the points left open, keeping the sequence of the experience that he likes.

## 2026-10-07 10:15

- **Files:** `README.md` in `Brief/`, `Questions/`, `Metadata/`, `Research/`, `Research/Sources/` and its six category folders, `Research/docs/`, `Research/docs_md/`; `AGENTS.md`, `Metadata/metadata_schema.md`, `Research/desk_research_instructions.md`, `Research/progress.md`
- **Change:** Files created: a folder guide in each folder. The six category guides are indexes of the sources, with ID, year, geography, language, grade, topics, copies available and a one-line description. `AGENTS.md`: "Folder guides" rule and entry 22. Schema: README files have no metadata block. Instructions: keep the category index current.
- **Why:** Marco asked for README files in the folders to guide the agents without making them read all the Markdown files every time.

## 2026-10-07 01:45

- **Files:** `Research/Sources/` (all six categories), `Research/docs/`, `Research/docs_md/`, `Research/desk_research_instructions.md`, `Research/plan.md`, `Research/progress.md`, `AGENTS.md`
- **Change:** `docs/` and `docs_md/` split into one folder per category and the links rewritten. Created: 28 academic paper source files with 8 downloaded PDFs and conversions; 17 product source files; 17 online review source files with samples from the Apple App Store; 4 forum source files; 10 article source files and 7 more global report source files (GR-050 to GR-056); `*_to_obtain.md` files for papers, products, forums, reviews and articles. Instructions: category folders for documents; `AGENTS.md`: entries 20 and 21. Progress and plan updated: the collection stage is complete (132 source files).
- **Why:** Marco asked, for the papers, not to be asked anything more, to download the sources and convert them to Markdown as for the reports; to split the sources by category; and to continue through the remaining categories with the extended scope until the desk research is finished, updating the progress file.

## 2026-10-06 23:00

- **Files:** `Research/Sources/Academic_Papers/AP_candidates.md`, `Research/progress.md`
- **Change:** File created: candidate list of 28 academic papers, found with OpenAlex, for Marco to vet. Progress file updated.
- **Why:** Marco asked to move on to the next category once the Markdown files of the Global reports sources were done.

## 2026-10-06 22:58

- **Files:** `Research/docs_md/` (20 web page captures), `Research/Sources/` (all source files), `Research/desk_research_instructions.md`, `AGENTS.md`, `Research/progress.md`
- **Change:** Text of 20 web pages captured as Markdown in `docs_md/` and linked from their source files; 5 pages marked as not capturable. "Language" row added to the 30 older source files. Desk research instructions: web pages are now saved as text. `AGENTS.md`: entry 19.
- **Why:** Marco asked to have the Markdown files of the sources, to finish that task before moving on, and to leave the interpretation for later.

## 2026-10-06 21:53

- **Files:** `Research/docs_md/` (12 files), `Research/Sources/Global_Reports/GR-041…`, `GR-046…`, `Research/progress.md`
- **Change:** OCR text added to 30 pages that the first conversion left empty, across 12 Markdown files. Notes on scanned pages corrected in two source files.
- **Why:** Marco asked to generate the Markdown files from the new sources with the Python tools and tesseract.

## 2026-10-06 18:42

- **Files:** `Research/Sources/Global_Reports/` (9 source files GR-041 to GR-049, `GR_candidates.md`, `GR_to_obtain.md`), `Research/docs/`, `Research/docs_md/`, `Research/progress.md`, `Research/plan.md`
- **Change:** Files created: 9 source files for the sources in German, French, Dutch, Spanish, Japanese and Korean, 11 downloaded documents and their Markdown conversions. OCR data for six more languages installed. `GR_candidates.md`: second extension marked as kept. `GR_to_obtain.md`: the MLIT MaaS 2.0 report marked as found. Progress and plan updated.
- **Why:** Marco asked to download the sources of the second extension.

## 2026-10-06 16:38

- **Files:** `Research/Sources/Global_Reports/` (14 source files GR-027 to GR-040, `GR_candidates.md`, `GR_to_obtain.md`), `Research/docs/`, `Research/docs_md/`, `Research/progress.md`, `Research/plan.md`
- **Change:** Files created: 14 source files for the first extension (UK, US, Canada, Australia, Switzerland, MaaS trial, MobilityData, TCRP), 4 downloaded PDFs and their Markdown conversions. `GR_candidates.md`: first extension marked as kept, and a second extension with 9 candidates in German, French, Dutch, Spanish, Japanese and Korean added for vetting. `GR_to_obtain.md`: items 19 to 21 added and item 18 narrowed to Singapore. Progress and plan updated.
- **Why:** Marco asked to proceed with the desk research extended to the wider scope and languages, following the latest instructions.

## 2026-10-06 00:40

- **Files:** `Research/desk_research_instructions.md`, `Research/progress.md`, `AGENTS.md`
- **Change:** Sources in languages other than English are now in scope: search angles in the language of each country, rules on quotes and working translations, and a "Language" row in the source file template. Progress file: Languages section and a "To install" section with the tesseract language data to add later. `AGENTS.md`: entry 18. No searches were done.
- **Why:** Marco asked to include non-English languages in the progress file and the desk research instructions, and to note the plugins to install to read other languages; he wanted only these quick changes before committing.

## 2026-10-06 00:37

- **Files:** `Research/Sources/Global_Reports/GR_candidates.md`, `Research/Sources/Global_Reports/GR_to_obtain.md`, `Research/progress.md`
- **Change:** Added an extension list of 14 candidate sources from the UK, US, Canada, Australia and Switzerland, plus a MaaS trial and an open data standard, to the Global reports candidates, for Marco to vet. Added items 14 to 18 to the list of sources to obtain. Progress file updated.
- **Why:** Marco asked to try extending the scope to the whole world, because he is not sure that what was found in Europe is valuable, especially for technology solutions and pain points.

## 2026-10-06 00:34

- **Files:** `Research/desk_research_instructions.md`, `Research/plan.md`, `Research/progress.md`, `AGENTS.md`
- **Change:** Geographic scope extended from Europe to the Western countries and the more advanced countries of the rest of the world that resemble the West (the list of countries is a proposal). Desk research instructions: new geography bullet and the reason for the wider scope; plan: working assumption changed; progress file: scope section; `AGENTS.md`: entry 17.
- **Why:** Marco is not sure that what was found in Europe is valuable, especially for technology solutions and pain points, and asked to extend the scope to Western and advanced countries similar to the West, and to note it in the desk research instructions and the progress file.
- **Do not:** limit the research to Europe.

## 2026-10-06 00:28

- **Files:** `Research/docs_md/` (17 files), `Research/Sources/` (source files), `Research/desk_research_instructions.md`, `AGENTS.md`, `Research/plan.md`, `Research/progress.md`, `.gitignore`
- **Change:** `pymupdf4llm` and `tesseract` installed. The 17 downloaded PDFs were converted to Markdown into the new `Research/docs_md/` folder, with the same name as the PDF. The source files got a "Markdown copy" row, and the ISFORT source file the 102.7 million weekday trips figure now confirmed. Desk research instructions: every downloaded PDF is converted to Markdown, and the conversion is checked against the PDF before any figure is cited. `AGENTS.md`: layout table and entry 16. `.gitignore`: `docs_md/` added.
- **Why:** Marco asked to install the tools for converting PDFs to Markdown and to use them to extract the PDFs into the folder I had suggested.

## 2026-10-05 23:52

- **Files:** `Research/Sources/Global_Reports/` (26 source files, `GR_candidates.md`, `GR_to_obtain.md`), `Research/Sources/Articles/` (4 source files), `Research/docs/`, `Research/progress.md`, `Research/plan.md`
- **Change:** Files created: 26 source files for Global reports (the 19 candidates, three items first left out and four recent ISTAT sources), 4 source files for articles, the list of sources to obtain (`GR_to_obtain.md`), and 19 downloaded documents. `GR_candidates.md` rebuilt as the final list with all sources kept. Progress file and plan file list updated.
- **Why:** Marco asked to proceed with everything, to put the links that could not be opened in a separate file so that he can try to obtain them, to include the items that were left out, and to look for a more recent ISTAT report.

## 2026-10-05 23:36

- **Files:** `Research/Sources/Global_Reports/GR_candidates.md`, `Research/progress.md`, `Research/desk_research_instructions.md`, `Research/plan.md`, `AGENTS.md`
- **Change:** Files created: the candidate list of Global reports (19 candidates, stage 1 of the plan) and `Research/progress.md`, the running record of the desk research. Desk research instructions: new rule to read and update the progress file; plan: the file added to the file list; `AGENTS.md`: entry 15 added to the general instructions.
- **Why:** Marco asked to proceed with the desk research and to keep everything tracked so that work can resume without starting over if tokens run out.

## 2026-10-05 23:27

- **Files:** `Research/plan.md`, `Research/desk_research_instructions.md`, `AGENTS.md`
- **Change:** The pilot step, the cap of 8 to 10 sources per category and the fixed run order were removed from the plan. Section 5 now starts with a candidate list per source category that Marco vets, beginning with Global reports; the order, depth and model of the activities are decided after the lists. Desk research instructions: new section 13 on candidate lists, and the rules that had Claude choose sources and proceed without stopping were changed. Entry 14 added to the general instructions.
- **Why:** Marco did not like the arbitrary step 0. He asked for a concise list of Global reports to vet, and to decide what to do once it is known which and how many they are; the same for the other categories.
- **Do not:** run a pilot on an arbitrary number of sources, cap the number of sources in advance, or choose the sources without Marco vetting the candidate list.

## 2026-10-05 23:18

- **Files:** `Research/desk_research_instructions.md`, `Metadata/metadata_schema.md`, `Research/plan.md`, `AGENTS.md`, `.gitignore`
- **Change:** Desk research instructions: new section 12 with the scoring rules for sources (0 to 9 points, grades A, B, C) and the rules that derive confidence from the grades; in section 11, the six source categories with their codes, the naming of source files and of downloaded documents, the unit for forums and reviews, and the known limits. Schema: `grade` values changed from primary/secondary/informal to A/B/C. Plan: pilot step, cap on sources, model per activity. Folders `Products/`, `Online_Reviews/` and `Articles/` created under `Research/Sources/`. `.gitignore` created to keep `Research/docs/` out of Git.
- **Why:** Marco approved the proposed grading and confidence rules, adding a bonus for sources published in 2026, and asked for them to be written down; he approved the naming with category codes, the extra detail in the name when a source has several documents, the three extra categories, the units for forums and reviews, the known limits, and a pilot before the full run.
- **Do not:** grade sources as primary/secondary/informal; that scale was replaced by A/B/C.

## 2026-10-05 21:56

- **Files:** `Research/desk_research_instructions.md`, `Research/plan.md`, `Metadata/metadata_schema.md`, `AGENTS.md`
- **Change:** Desk research instructions: new section 11 on source files (one Markdown file per source, in a folder per category, with who produced it, when, how and with what interest), clickable links, documents downloaded to `Research/docs/` under the same name as the source file, and a "Could not do" list at the end of each activity; rule to cite the source of everything; output template now links to source files. Folders `Research/Sources/Global_Reports/`, `Academic_Papers/`, `Online_Forums/` and `Research/docs/` created. Schema: type tag `source` added. File naming, grading rules and the unit for forums are marked as pending.
- **Why:** Marco asked for the outputs to cite and link every source, to record the details needed to judge each source, to have one file per source in a folder per category, and to keep downloaded documents in a `docs` folder linked from the source file.

## 2026-10-05 21:41

- **Files:** `Brief/brief.md`, `Questions/initial_questions.md`, `Research/plan.md`, `Research/desk_research_instructions.md`, `Research/deepdive_interview_script.md`, `AGENTS.md`
- **Change:** Brief: added a "Focus" section with Marco's note on door-to-door intercity commuting. Questions: 19 of the 40 reworded to cover the whole journey and its legs; numbering and groups unchanged. Plan: door to door set as the unit of analysis, with additions to A1, A2, A3 (door-to-door check of each product), A5, A7 and A8. Desk research instructions: door-to-door scope rule, a "Leg" line on every finding, and additions to the notes for A1, A3, A4, A5 and A8. Interview script: topics now follow the journey leg by leg.
- **Why:** Marco added a note to the brief: he is interested in intercity commuting door to door, and asked to update the questions, the plan, the desk research and the deep-dive interviews accordingly.

## 2026-10-05 21:39

- **Files:** `Metadata/metadata_schema.md`, `Research/desk_research_instructions.md`, `Research/plan.md`, `AGENTS.md`
- **Change:** Schema: added the `grade` field (`primary`, `secondary`, `informal`, `n/a`), the rules that confidence is a value and that low confidence is acceptable, and the condition for approving evidence files. Desk research instructions: stricter rules on tracing claims, verifying every citation and grading every source; findings and sources now have IDs, the "Sources" section is a table with grade and date opened, and the template's metadata block follows the schema. Plan: note for Marco to click the sources. `AGENTS.md`: entry 13 added.
- **Why:** Marco shared a slide with four principles (grade every source, record confidence, verify citations, trace claims) and asked to integrate them.

## 2026-10-05 21:20

- **Files:** `Metadata/metadata_schema.md`, `AGENTS.md`
- **Change:** Added a `status` field (`draft`, `reviewed`, `approved`) for every file. `confidence` now rates only the evidence in files of type `output`, `notes` or `synthesis`, and is `n/a` elsewhere. The block has seven fields. The schema is still a draft and the existing files are not aligned yet.
- **Why:** Marco asked how confidence was being assigned and agreed to the proposal to separate two meanings that one field was mixing: how settled a file is, and how solid its evidence is.

## 2026-10-05 21:15

- **Files:** `Metadata/metadata_schema.md`, `AGENTS.md`, `CLAUDE.md`
- **Change:** `Metadata/metadata_schema.md` created as a draft: the metadata block, its rules and a closed list of values for each field. Section 4 of `AGENTS.md` reduced to a pointer to it, entry 12 added to the general instructions, and the schema imported in `CLAUDE.md`. The metadata of the existing files is not aligned yet.
- **Why:** Marco asked for a file for the metadata block, to systematise the metadata so that not too many categories or tags are created.
- **Do not:** invent new metadata categories or tags; use the lists in the schema.

## 2026-10-05 21:10

- **Files:** `Research/desk_research_instructions.md`, `AGENTS.md`, `CLAUDE.md`, `Research/plan.md`
- **Change:** `Research/desk_research_instructions.md` recreated as the only copy of the desk research instructions. Section 3 of `AGENTS.md` reduced to a pointer to it, and entry 11 added to the general instructions. `CLAUDE.md` now imports the file so it still loads automatically. `Research/plan.md` points to it again.
- **Why:** Marco wants a single file that contains only the desk research plan.
- **Do not:** copy the desk research instructions into `AGENTS.md` or keep them in two places.

## 2026-10-05 21:04

- **Files:** `Brief/brief.md`, `Questions/initial_questions.md`, `Questions/prompt.md`, `AGENTS.md`, `Research/plan.md`, `Research/deepdive_interview_script.md`
- **Change:** `brief.md` moved to the new `Brief/` folder; `initial_questions.md` and `prompt.md` moved to the new `Questions/` folder. References to the moved files updated in the other documents, and a repository layout table added to `AGENTS.md`. `AGENTS.md`, `CLAUDE.md`, `README.md` and `CHANGELOG.md` stay in the root.
- **Why:** Marco asked for folders for the files outside `Research/`, leaving in the root only what must be there for the agent to work correctly.

## 2026-10-05 20:54

- **Files:** `AGENTS.md`, `CHANGELOG.md`
- **Change:** The six per-file `_log.md` files were merged into this single `CHANGELOG.md` and removed. Section 2 of `AGENTS.md` now describes one log for the whole project and limits its use to file history; entries 9 and 10 added to the general instructions.
- **Why:** Marco asked for a single log file because one log per document increases entropy, and asked not to use the log for the project's analysis and generation activities: it is only there to track the history of the files.
- **Do not:** create one log per file; use this log as input, evidence or context for research analysis or for generating project content.

## 2026-10-05 20:51

- **Files:** `AGENTS.md`
- **Change:** Log files no longer carry a metadata block (rule added in section 4). Section 2 asks agents to say in an entry what was abandoned when a change reverses an earlier approach. Entry 8 added to the general instructions.
- **Why:** Marco asked not to put the metadata block in the log files, and noted that the logs can help a new instance of the agent understand what not to do.
- **Do not:** put a metadata block in a log file.

## 2026-10-05 20:42

- **Files:** `AGENTS.md`
- **Change:** Section 2 rewritten from file versioning to change logs: documents are edited in place and changes are logged. Entry 1 of the general instructions marked as replaced and entry 7 added. Version note removed from the top of the file.
- **Why:** Marco changed his mind about versioned copies: he asked for a log and for the original to be updated in place under its base name, because the folders were filling up with files.
- **Do not:** create `_v<N>` versioned copies of documents, or any other duplicate of a file, to keep its history.

## 2026-10-05 20:42

- **Files:** `brief.md`, `initial_questions.md`, `prompt.md`, `Research/plan.md`, `Research/deepdive_interview_script.md`
- **Change:** Version notes removed and base file names restored; the versioned copies were moved to the Trash. In `Research/plan.md` the reference to the desk research instructions now points to section 3 of `AGENTS.md`, and `Research/desk_research_instructions.md` was removed because it had become a pointer to that section.
- **Why:** Same request as above: update the original files in place instead of keeping a version for each change.

## 2026-10-05 20:36

- **Files:** `AGENTS.md`
- **Change:** Added the rule to write every file in English, section 4 on file metadata, and the metadata block in the desk research output template.
- **Why:** Marco asked to "always use English in every file" and to add a metadata layer in every file; reasons not stated.

## 2026-10-05 20:36

- **Files:** `brief.md`, `initial_questions.md`, `prompt.md`, `Research/plan.md`, `Research/deepdive_interview_script.md`
- **Change:** Metadata block added at the top of each file. Content unchanged.
- **Why:** Marco asked to "add a metadata layer in every file", like the header block he shared (source, date, channel, method, confidence, tags); reason not stated.

## 2026-10-05 20:33

- **Files:** `AGENTS.md`
- **Change:** Added the general instructions log and the full desk research section, moved from `Research/desk_research_instructions.md`.
- **Why:** Marco wants the desk research instructions in the agent files, because the agent does the desk research, and wants every general instruction he gives recorded there.

## 2026-10-05 20:29

- **Files:** `AGENTS.md`, `CLAUDE.md`
- **Change:** Files created: `AGENTS.md` with the file versioning rules, `CLAUDE.md` as a one-line import of it.
- **Why:** Marco asked for the versioning instructions in a Markdown file for every agent to use.

## 2026-10-05 20:24

- **Files:** `Research/deepdive_interview_script.md`
- **Change:** Reference to the synthesis file renamed from `09_synthesis.md` to `08_synthesis.md`.
- **Why:** Follows the plan change that removed the self-diary activity and renumbered the synthesis.

## 2026-10-05 20:23

- **Files:** `Research/plan.md`
- **Change:** Plan rewritten so that Claude runs the whole desk research alone, with no review checkpoints: daily schedule replaced by a run order, self-diary activity removed, synthesis renamed A8, a review guide for Marco added, recruiting on day 1 removed.
- **Why:** Marco wants the research done by Claude alone before any deep dives; he will start the interviews after seeing the results.

## 2026-10-05 20:14

- **Files:** `Research/plan.md`, `Research/deepdive_interview_script.md`
- **Change:** Files created: the one-week research plan and the draft list of interview topics.
- **Why:** Marco asked for a research plan to answer the initial questions and for a draft script for the deep-dive interviews.

## 2026-10-05 17:42

- **Files:** `initial_questions.md`, `prompt.md`
- **Change:** Files created: 40 open-ended questions in four categories, and the exact prompt used to generate them.
- **Why:** Marco asked for initial project questions generated from the brief and for the prompt to be saved.

## 2026-10-05 16:36

- **Files:** `brief.md`
- **Change:** File created from the text Marco pasted; title and section headings added.
- **Why:** Marco asked for a `brief.md` containing that text.

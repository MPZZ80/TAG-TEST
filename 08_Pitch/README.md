# Pitch

The pitch of the app for the course jury: the deck and the research evidence behind it. Made on 2026-12-18.

| File | What it is |
| --- | --- |
| `index.html` | The deck, 10 slides, written to be read without a speaker, plain HTML, CSS and JavaScript as the prototype, in its style: cover (with the logo, `../06_Design/03_Logo/commute-mark.svg`, beside the name, a pattern of small signs of the app, some cells left empty, no fade, and the course, Digital Product Design in the AI Era), context, the research in four figures, what we found (the pain points), how it works (the official notices first and, where there are none, the delay worked out from the shared positions of the people on board), one slide per solution with a loop of the prototype under the phone's status bar (the mock hour and the system icons, drawn over the video), and the closing slide (the logo, a smaller thank you, the pattern of the cover in the same place with other signs and holes, a box with "Navigate the prototype" from the registration in the mobile view and the link to the project book in `../09_Project_Book/`, each with a small QR code for a phone, and Marco's name at the bottom). In the Hairline look (Hanken Grotesk, from Google Fonts, so it needs the network). Arrows, a click on the slide, or the controls at the bottom right (first, previous, the page, next, last, full screen, each with its label on hover) to move; F for full screen, `#n` in the address for slide n; only the loop of the slide in sight plays |
| `media/qr-project-book.svg` | QR code of the project book, `09_Project_Book/index.html` on GitHub Pages, for reading it on a phone; made with `segno` and checked by decoding it (2026-12-18) |
| `media/qr-prototype.svg` | QR code of the prototype starting from the registration, for phones: `05_Prototype/hairline_prototype/splash.html?scenario=registration&view=app` on GitHub Pages; made with `segno` and checked by decoding it (2026-12-18) |
| `media/loop-setup.mp4` | Loop of solution 1, set up your trip: Search destination → a way → Save to your trips → Repeat, two days of the week → Trip saved (about 20 s) |
| `media/loop-glance.mp4` | Loop of solution 2, the trip at a glance: Today → Next trip → the whole trip → Start → the legs as cards (about 20 s) |
| `media/loop-disruption.mp4` | Loop of solution 3, when the trip breaks: a locked phone, the notification of the delay → the trip with the alert, a red card → Search for alternatives → a way → Switch (about 22 s) |
| `media/loop-book.mp4` | Loop of solution 4, book it all at once (to decide): Way detail → Book → Confirm and pay → Tickets, scrolled through (about 20 s) |
| `recorder/` | `record-loops.mjs`, the script that records the loops with headless Chrome and ffmpeg, and `loops.json`, the taps of each loop, and `lock.html`, the generic lock screen where the disruption loop starts; how to run it is at the top of the script |
| `Archive/` | The deck before the Hairline look, in Schibsted Grotesk, with its loops; see its README |
| `01_pitch_evidence.md` | What backs each slide, and the chain from each feature back to its touchpoints, notes and quotes, with the grades and the limits. Read it before changing a slide |

- The loops were recorded from the Hairline copy of the prototype, `../05_Prototype/hairline_prototype/` (mobile, 390 × 844, `view=app`), with headless Chrome; they show the prototype of 2026-12-18 in the Hairline look. Beside each loop the steps light up as the loop reaches them: the `data-at` of each step is its second in the loop, so set them again with every new recording. Record them again when the screens change.
- Open the deck through a web server or GitHub Pages, so that the font of the prototype loads.

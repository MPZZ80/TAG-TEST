# Project Book

The whole project on one page, as a wiki: what was done in each folder, how, the numbers that came out, and links to the files for the detail. Linked from the last slide of the pitch deck. Made on 2026-12-18.

| File | What it is |
| --- | --- |
| `index.html` | The project book, plain HTML, CSS and JavaScript in the Hairline look: a contents column on the left and one section per folder, 1 Intro, 2 Research, 3 Analysis, 4 Ideation, 5 Specifications, 6 Design, 7 Prototype, 8 Test. Markdown files open in `doc.html`; the design comparisons and the style guide (`design-system.html`) open as pages; nothing opens on GitHub |
| `doc.html` | The reader: shows one Markdown file of the repository as a page in the style of the book, `doc.html?f=<path from the root>`, without its metadata block. The links of the book to Markdown files open here, and so do the links inside a file; a link to a folder opens its `README.md`. Needs `.nojekyll` at the root, so that GitHub Pages serves the Markdown files as they are |
| `book.css` | The style of `index.html` and `doc.html`: the Hairline look of `../06_Design/02_Style_Comparison/hairline.css` (Hanken Grotesk Light and Semibold, from Google Fonts, so it needs the network). On a screen up to 900px wide the contents become a bar at the top with the chapters only, scrolled sideways, and wide tables scroll inside the page (2026-12-18, for the QR code of the pitch) |
| `Archive/` | The book before the Hairline look, in Schibsted Grotesk; see its README |
| `media/nycta-*.jpg` | Six pages of the NYCTA Graphics Standards Manual (`../06_Design/01_Moodboard/NYCTransit/NYCTAGSM.pdf`), rendered small for the Design section: cover, alphabet, line discs, arrow, signs, station sign |

- The numbers are taken from the indexes of each folder on 2026-12-18, those of the prototype on 2026-12-19. When a folder changes substantially, update its section.
- The moodboard images are shown from `../06_Design/01_Moodboard/`, the loop of the prototype from `../08_Pitch/media/`.
- Open it through a web server or GitHub Pages, so that the font and the images load.

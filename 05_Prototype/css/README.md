# Prototype Style

The stylesheets of the prototype, from `../../06_Design/Style.md`.

| File | What it is |
| --- | --- |
| `style.css` | The base, loaded by every page: the Transit look (2026-11-23) with, since 2026-11-30, the Schibsted Grotesk typeface (`../assets/fonts/`) and the route colours of the NYCTA manual. Every colour, font, size and spacing is a custom property in `:root`, with the tokens of Style.md |
| `nycta-accents.css` | Look A, "NYCTA on Transit": overrides layered on `style.css` (one weight for titles, line discs, the heavy arrow, the black band at the top of the cards) |
| `nycta.css` | Look B, "the NYCTA look", the default since 2026-11-30 (Marco): imports `nycta-accents.css` and turns the look black and white (black band, station-sign titles, flat square panels, black buttons, underlined links) |

A look is chosen in the configurator ("Look", `?theme=transit`, `accents` or `nycta`; default `nycta`, in `../data/config.js`): `../js/common.js` adds the link to its stylesheet. Screenshots side by side: `../../06_Design/02_Style_Comparison/`.

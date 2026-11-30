# Prototype Style

`style.css`, the only stylesheet: the style of `../../06_Design/Style.md`. Since 2026-11-30 it is the NYCTA look Marco chose (black band, station-sign titles, flat square panels with a black band at the top, black buttons, line discs, the heavy arrow, one weight), merged on the Transit base: the tokens in `:root` carry the NYCTA values, and the block "The NYCTA look" at the end overrides the Transit rules where they differ. The typeface is Schibsted Grotesk (`../assets/fonts/`); the means take the route colours of the NYCTA manual. Every colour, font, size and spacing is a custom property in `:root`, with the tokens of Style.md.

The two other looks compared before the choice (Transit, NYCTA on Transit) are gone; their screenshots are in `../../06_Design/02_Style_Comparison/`.

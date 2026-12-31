# Chelmer Structural: how it looks

A dark room with one light in the upper right, where a crack gauge is being read. Panels are barely lighter than the room, type is thin and calm, and one hot colour marks a single thing: the measured value. White paper appears only where people write or print.

## Values

All values are tokens at the top of `styles.css`.

- **Ground:** `--ground` #0b0c0d. `--light` is the glow at the top right of a page's opening and of its closing section.
- **Panels:** `--panel` with `--panel-edge` (a half-pixel inner line and a lighter top edge). No outer border, no outer glow.
- **Inks:** `--ink` #f1f2ef for headings and facts, `--ink-2` #a8aba8 for running text, `--ink-3` #8e928f for small labels. Rules: `--line`; stronger: `--line-2`.
- **Hot:** `--hot` #ff5a42 is the reading. The marker on the crack scale, the average on a price bar, the current page in the menu. Never a button, never decoration.
- **Paper:** `--paper` with `--paper-shadow`, dark ink `--paper-ink`. The enquiry form, the monitoring sheet, the buyer's checklist.
- **Type:** Albert Sans, served from `assets/fonts/`. Headings 400, figures 300, text 400, small headings 500 to 600. Big figures carry small units.
- **Radii:** button 8, photo 14, panel 18, paper 6. **Width:** 1312, gap 64. **Movement:** `--ease`, short, and off when the visitor asks for less motion.

## How things are made

- **Page opening:** `.hero-page`. With facts: `.split` and a `.fact-sheet`. With a photograph: `.hero-page--photo`. When the page is about a thing to use or choose: `.hero-tool` (heading left, introduction right, the thing close below).
- **Crack scale:** `.scale` with `crack-rule.js`. It takes its categories from the BRE table on the page or from the width checker, so the words live in one place.
- **Tables:** `.data-table` in `.data-table-wrap`; on a phone each row becomes a block labelled by `data-label`. Crack widths are drawn in `.bre-table`, prices as bars on one scale in the costs table.
- **Long text:** `.part`, with the question in `.part__head` and the answer in `.part__body`.
- **Lists:** `.check-list` (rules between lines), `.number-list` and `.steps-list` (light numerals). A plain `ol` shows no numbers.
- **Buttons:** `.btn-primary` is off-white, one per group. The second action is `.btn-quiet`, underlined text.
- **Form errors:** red border and a sentence under the field.
- **Closing section:** `.closing`, one sentence and one button.
- **Print:** pages turn dark on white; a page with a sheet prints only the sheet.

## A new screen

1. Decide what people open it for. That leads, as large as it deserves, drawn as what it is (a width, a price range, a height, a layer of soil), using figures the page already states.
2. Start from the page with the same shape: `subsidence-survey-chelmsford.html` for a town, `leaking-drains-subsidence-essex.html` for a long guide, `crack-monitoring-sheet-essex.html` for a tool, `subsidence-survey-costs-essex.html` for figures.
3. Reuse the pieces above. Check it at 320, 390, 1024 and 1440 wide, and print it.

## Never here

- The hot colour on something that is not a reading or the current page.
- White paper for something people only read.
- Rows of equal cards, icons in tinted circles, spaced capitals above headings.
- Heavy weights for large words.
- Drawings of houses, trees or people. A real photograph with its credit, or none.
- A drawn figure that the text does not state.

# Monsoon site design: the watercolor studio

Monsoon turns one `--seed` color into a whole theme. A watercolor painter does
the same thing with one pigment: a single pan, wet paper, and the color bleeds
into everything it touches. The site is that painter's studio during the rains.

## Concept

- Every section is a wash on cold press cotton paper. Headings carry a wet wash
  stroke behind one word, cards are paint swatch cards held with paper tape,
  code windows are sheets pinned to the board.
- The hero is a painting in progress: Mo the red panda, painted in loose
  watercolor under a paper umbrella, with rain falling across the sheet. Drops
  that land leave pigment blooms.
- The paint tin is the theme switcher. Its pans are seed colors; picking one
  re-tints the whole site, exactly like setting `--seed` on `:root`.

## Type

- Display: Gloock (high contrast serif, reads like wet ink on a brush).
- Text: Onest (calm grotesk, good at small sizes and in Cyrillic and Latin).
- Code and labels: Spline Sans Mono.
- Japanese falls back to the system gothic (Hiragino Sans, Yu Gothic, Meiryo),
  so the Japanese page loads no extra font.

## Palette

| Token | Light (day studio) | Dark (night wash) |
| --- | --- | --- |
| Paper | rain grey cotton `#eef0ec` | Payne's grey night `#10151d` |
| Sheet | `#f8f9f6` | `#161d28` |
| Ink | Payne's grey `#1f2733` | moon paper `#e8ebe6` |
| Seed (primary) | viridian `#14806a` | viridian, lifted by Monsoon |
| Rose | quinacridone rose `#d1336b` | `#ff7aa5` |
| Gamboge | `#e9a21b` | `#ffc657` |
| Cerulean | `#2a7fb8` | `#6cc0f0` |

Light mode is a daylight studio: multiply blended washes, pencil grey rules.
Dark mode is the same studio at night: washes switch to screen blending and
gouache that glows a little, the paper texture turns into a fine mist.

## Grid and rhythm

- 12 column grid in a 1200 px frame, generous 120 px section rhythm on desktop,
  72 px on phones.
- Sections alternate between the plain paper and a "wet" band with a soft
  wash bleeding from one edge.
- Cards sit slightly off axis (plus or minus 0.6 degrees) like swatches pinned
  by hand; they straighten on hover.

## Motion

- Rain: thin streaks fall across the hero sheet; when one lands, a bloom ring
  spreads and dries (fades from the center, edge stays darker, like real
  watercolor).
- Wash reveal: the highlight stroke behind a heading word spreads from left to
  right when the heading enters the viewport.
- Re-tint: picking a pan runs a view transition that floods the page from the
  pan outwards.
- Everything is off under `prefers-reduced-motion`.

## Three signature interactions

1. The paint tin: six pigment pans plus "Default" set the site seed. Keyboard:
   it is a radio group pattern with arrow keys. The choice is remembered.
2. Blooms: pointer down (or Enter on the focused sheet) on the hero sheet drops
   a pigment bloom of the current seed where it lands.
3. Wash headings: every section title paints its own stroke as it scrolls in.

## Illustrations

Hand written SVG, layered translucent washes with an `feTurbulence` +
`feDisplacementMap` wet edge filter and a granulation noise layer. Colors come
from CSS custom properties so the same SVG works in both schemes. Pieces: the
hero painting, the paint tin, a swatch fan (theming), a folded sheet half day
half night (dark mode), a rain gauge (file size), and a puddle for the 404.

## Rules kept from the old site

Monsoon, Voodoo.js and glyphfox are credited in the footer; every control is a
custom, keyboard operable widget; contrast is checked; no native select,
checkbox, radio, range, color picker or scrollbar is shown in the site chrome.
Class names added by the site are prefixed `wc-` so they never collide with
Monsoon's own names such as `.sheet`, `.hero`, `.btn` or `.chip`.

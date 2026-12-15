---
name: Erwina
description: The Level Gauge. A local water brand read off one engraved scale, the page filling with water as you scroll.
colors:
  air: "#eef4f3"
  air-2: "#dfeceb"
  foam: "#d6f0ee"
  teal: "#1ba39c"
  sea: "#13858a"
  deep: "#0b5f66"
  deeper: "#08484e"
  abyss: "#062f34"
  night: "#0a2428"
  blue: "#3fb4de"
  magenta: "#a0308f"
  magenta-ink: "#7c1f6e"
  magenta-lift: "#b9449f"
  ink: "#0a2428"
  ink-2: "#2d4e53"
  on-deep: "#eaf7f6"
  on-deep-2: "#b7dedb"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Reem Kufi, Alexandria Variable, sans-serif"
    fontSize: "clamp(2.7rem, 6.4vw, 6rem)"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0"
  display-en:
    fontFamily: "Reem Kufi, Alexandria Variable, sans-serif"
    fontSize: "clamp(2.5rem, 4.9vw, 4.6rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "0"
  headline:
    fontFamily: "Reem Kufi, Alexandria Variable, sans-serif"
    fontSize: "clamp(2.1rem, 4.4vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0"
  volume:
    fontFamily: "Reem Kufi, Alexandria Variable, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "\"tnum\" 1"
  title:
    fontFamily: "Reem Kufi, Alexandria Variable, sans-serif"
    fontSize: "clamp(1.35rem, 2vw, 1.8rem)"
    fontWeight: 700
    lineHeight: 1.35
  title-light:
    fontFamily: "Reem Kufi, Alexandria Variable, sans-serif"
    fontSize: "clamp(1.4rem, 2vw, 1.9rem)"
    fontWeight: 500
  lede:
    fontFamily: "Alexandria Variable, Alexandria, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.35vw, 1.22rem)"
    fontWeight: 400
    lineHeight: 1.8
  body:
    fontFamily: "Alexandria Variable, Alexandria, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.8
    fontFeature: "\"tnum\" 1"
  label:
    fontFamily: "Alexandria Variable, Alexandria, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.6
  small:
    fontFamily: "Alexandria Variable, Alexandria, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
  gauge-label:
    fontFamily: "Alexandria Variable, Alexandria, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "\"tnum\" 1"
rounded:
  tick: "3px"
  sm: "4px"
  md: "6px"
  round: "50%"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  section-block: "clamp(5rem, 12vh, 9rem)"
  order-block: "clamp(5rem, 14vh, 10rem)"
  section-head-gap: "clamp(3rem, 8vh, 5.5rem)"
  max: "1320px"
  header: "76px"
  header-mobile: "64px"
  gauge-clearance: "136px"
components:
  button-primary:
    backgroundColor: "{colors.magenta}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.7rem 1.6rem"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.magenta-ink}"
    textColor: "{colors.white}"
  button-ghost:
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.7rem 1.6rem"
    height: "52px"
  button-ghost-hover:
    backgroundColor: "{colors.foam}"
    textColor: "{colors.ink}"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.magenta-ink}"
    rounded: "{rounded.md}"
    padding: "0.8rem 2rem"
    height: "60px"
  button-light-hover:
    backgroundColor: "{colors.foam}"
    textColor: "{colors.magenta-ink}"
  button-outline-light:
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "0.8rem 2rem"
    height: "60px"
  button-sm:
    padding: "0.45rem 1.1rem"
    height: "42px"
  lang-toggle:
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "42px"
    width: "44px"
  gauge-tube:
    backgroundColor: "{colors.air}"
    rounded: "{rounded.md}"
    width: "12px"
    height: "42vh"
  gauge-mark-current:
    backgroundColor: "{colors.magenta}"
    textColor: "{colors.white}"
    typography: "{typography.gauge-label}"
    rounded: "{rounded.tick}"
    padding: "0.2rem 0.35rem"
  route-stop:
    backgroundColor: "{colors.deeper}"
    rounded: "{rounded.round}"
    size: "22px"
  route-stop-you:
    backgroundColor: "{colors.magenta}"
    rounded: "{rounded.round}"
    size: "22px"
  volume-rule-track:
    rounded: "{rounded.tick}"
    height: "26px"
---

# Design System: Erwina

## Overview

**Creative North Star: "The Level Gauge"**

Erwina is measured, not splashed. The whole page is one instrument: a pale band of air at the top, a body of water below it that rises as you scroll, and an engraved litre scale running the page edge. Every product size is a mark on that scale, drawn at true proportion, and the visitor's scroll position is a reading on it. The Nilometer is the reference: Kufic lettering cut beside ruled tick lines, numerals that are read, not decorated.

The system is Arabic-first and right-to-left, with English as a toggle that swaps metrics (line-height, display size, word spacing) rather than layout. Density is low and civic: each section is one whole field of colour, one heading pair, one gauge part. Depth is told by colour descending a fixed ladder, never by stacked cards or shadows. The confirmed rejection is the category default: blue gradient wash, splash photography, a centred hero bottle and "pure natural spring" language.

**Key Characteristics:**
- Whole-field colour sections descending a fixed depth ladder: air, deep, deeper, abyss, the magenta order band, night.
- Gauge parts instead of containers: tick rules, level marks, a waterline with a slow wave, a route rail, a volume rule.
- Reem Kufi for display and quantities, Alexandria for all running text, tabular Arabic-Indic numerals everywhere.
- Magenta is the only action colour.
- Logical properties throughout; direction-dependent fills and arrows flip explicitly under `dir="ltr"`.
- A live three.js bottle carrying the real logo on a gauge-ruled label, with a static poster as the designed fallback.

## Colors

A cool aquatic ladder from pale air to near-black water, with one saturated magenta that belongs to action alone.

### Primary
- **Erwina Magenta** (`magenta`): every primary button, the order band's whole field, lit and current marks on the edge gauge, the "you" stop on the route, the text selection highlight. Taken from the logo wordmark.
- **Pressed Magenta** (`magenta-ink`): the rising fill on magenta buttons and the text colour on white buttons inside the magenta band.
- **Lit Magenta** (`magenta-lift`): magenta drawn on dark water, where `magenta` would sink: volume-rule marks, pack dashes, the current-volume underline, the outline ring on the "you" stop.

### Secondary
- **Logo Teal** (`teal`): the surface of the water. Top of the sea body, the bright end of gauge and rule fills, the label's tick bands and the bottle cap. Taken from the logo's Arabic wordmark.
- **Sea Teal** (`sea`): the water just below the surface, the scrollbar thumb.

### Tertiary
- **Splash Blue** (`blue`): the focus ring (3px), the gallon's mark and the swap arrow, the high end of every fill. Taken from the logo's splash arcs; it marks the 18.9 L returnable and keyboard focus, nothing decorative.

### Neutral
- **Air** (`air`): the hero ground, the scrolled masthead (82 to 94% alpha), the desktop gauge tube and its labels. `theme-color` matches it.
- **Air Shade** (`air-2`): scrollbar track only.
- **Foam** (`foam`): the rising fill on ghost and white buttons; pack labels on dark water.
- **Deep** (`deep`): the sizes section; the sea body below its surface.
- **Deeper** (`deeper`): the shops section; unlit route stops.
- **Abyss** (`abyss`): the gallon section.
- **Night** (`night`) and **Ink** (`ink`, same value): footer and page ground; hero headline, body text on air, gauge ticks and readout.
- **Ink Muted** (`ink-2`): ledes on air.
- **On Deep** (`on-deep`) / **On Deep Muted** (`on-deep-2`): primary and secondary text on every water section; rule ticks at 40 to 55% alpha. Headings and values on water go to `white`.

### Named Rules
**The Depth Ladder Rule.** Sections descend and never climb back: air, deep, deeper, abyss, the magenta band, night. Each section is one flat field of its step. A new section takes the next rung, not a new colour.

**The One Action Colour Rule.** Magenta means "act" or "you are here". It never fills a decorative shape, a heading, or a section other than the order band.

**The Water-Only Gradient Rule.** Gradients exist only where they depict water: the sea body (teal to deep), gauge fills and the volume-rule fill (deep to teal to blue). Tick rules are drawn with repeating hard-stop gradients as an engraving technique. No gradient as ornament, no gradient text, no gradient backgrounds on sections.

## Typography

**Display Font:** Reem Kufi 500/700 (with Alexandria Variable, sans-serif)
**Body Font:** Alexandria Variable (with Alexandria, system-ui, sans-serif)

**Character:** Reem Kufi is the engraved inscription: geometric, upright Kufic that carries headlines and every printed quantity. Alexandria is the plain civic text beside it, wide enough to stay legible in Arabic at body size.

### Hierarchy
- **Display** (700, `display`): the hero headline and the order band headline (the band runs up to `clamp(2.8rem, 7.5vw, 6rem)`). Balanced wrapping, two lines with a deliberate break.
- **Headline** (700, `headline`): section titles.
- **Volume** (700, `volume`): the size numerals under the lineup; the unit word sits at 0.5em.
- **Title** (700, `title`): route stop names. **Title Light** (500, `title-light`): the rule caption and the shops call-out line.
- **Lede** (400, `lede`): one paragraph under a heading, capped at 34rem.
- **Body** (400, `body`): running text, 1.8 line-height in Arabic, 1.65 in English; stop copy capped at 30ch, use copy at 22ch.
- **Label** (600, `label`): buttons (at 1.0625rem), pack labels, gallon facts, rule mark labels.
- **Small** (`small`): footnote, placeholder note, footer legal line.
- **Gauge Label** (600, `gauge-label`): edge-gauge numerals; the readout runs at 0.74rem.

### Named Rules
**The Engraved Numeral Rule.** Every quantity is tabular and localised: Arabic-Indic digits via `Intl.NumberFormat("ar-EG")` in Arabic, Latin in English, never hard-coded. Volumes on the page are set in Reem Kufi.

**The Two Scripts Rule.** Arabic display runs at 1.3 line-height; English display drops to 1.06, shrinks one step (`display-en`) and adds 0.15em word spacing. Letter-spacing stays 0 in both. Never track Arabic.

**The Kufic Stays Short Rule.** Reem Kufi sets headlines, titles and numerals only. Paragraphs, buttons, labels and navigation are Alexandria.

## Layout

The document is `lang="ar" dir="rtl"` and every offset is logical (`inset-inline-*`, `margin-inline-*`, `padding-inline-*`). Anything with a physical direction (the volume-rule fill origin, gauge fill direction on mobile, the road tick direction, the swap arrow) carries an explicit `html[dir="ltr"]` counterpart.

Sections are full-bleed fields padded by `gutter` inline and `section-block` vertically, with content capped at `max` (1320px). The hero is a two-column grid (1.08fr copy on the inline-start side, 0.92fr bottle on the inline-end side), at least `max(100svh, 680px)` tall, with the waterline at 63% of its height. Section heads are a two-column grid (title and lede) aligned to the baseline end.

**The True Proportion Rule.** All product images share one pixels-per-centimetre factor (`--k`: 0.36 desktop, 0.3 at 1100px, 0.15 at 760px) applied to their rendered pixel heights. Never size a product image on its own; change `--k`.

**The Clear Edge Rule.** Above 900px, water sections reserve `gauge-clearance` (136px) on the inline-end side so content never runs under the fixed edge gauge.

Responsive steps: at 1100px the nav tightens and `--k` drops; at 900px the nav hides, the edge gauge becomes a 5px bar under the header, section heads and the route stack to one column, the gallon section stacks with art first; at 760px the header drops to 64px, the hero stacks (copy, then a 64svh bottle stage with the sea pinned to its lower 40%), the lineup becomes rows on a shared scale and order buttons go full width; at 380px the header button narrows.

## Elevation & Depth

Content is flat. Depth is the colour ladder and the waterline: the sea is a translucent layer (72 to 90% alpha with a 1.5px backdrop blur) that sits in front of the bottle's lower half, so the bottle is literally submerged. Shadows appear only on fixed chrome that floats above moving content.

### Shadow Vocabulary
- **Masthead float** (`box-shadow: 0 1px 0 rgb(10 36 40 / 0.08), 0 8px 24px -12px rgb(10 36 40 / 0.25)`): the header once the page has scrolled, together with an air background and `blur(10px) saturate(1.3)`.
- **Logo coin** (`box-shadow: 0 0 0 1px rgb(10 36 40 / 0.08), 0 4px 12px -4px rgb(10 36 40 / 0.3)`): the round white logo in the header.
- **Gauge halo** (`box-shadow: 0 0 0 3px rgb(238 244 243 / 0.3)`): the desktop gauge tube, to read over any section.
- **Readout lift** (`box-shadow: 0 2px 8px -3px rgb(10 36 40 / 0.4)`): the mobile gauge readout chip.

### Named Rules
**The Flat Water Rule.** Nothing inside a section casts a shadow. No cards, no raised panels; separation is a 1px `on-deep` rule at 18 to 20% alpha or a change of rung.

## Shapes

Engineered and nearly square. Controls use a small radius (`md`, 6px); tick-scale parts are tighter (`tick`, 3px; focus ring and gauge fill 4px). The only circles are the logo coin and the route stops. Lines are the main form: 1 to 2px ticks, 2px baselines, 1.5px tube and track borders. Tick rhythm is fixed per instrument: 22px on the hero scale, 24px on the order band edges, 18px on the road.

## Components

### Buttons
Rising water: the fill comes up from the bottom edge, never a colour swap.
- **Shape:** gently squared (`md`, 6px), 2px border in the background colour, minimum 52px tall (42px small, 60px large).
- **Primary:** magenta field, white Alexandria 600. The base `.btn` is magenta; there is no separate primary modifier.
- **Hover / Focus:** a `::before` layer scales from `scaleY(0)` to `1` with origin at the bottom over 0.45s `ease-out`; hover and `:focus-visible` both trigger it. Active nudges 1px down. Focus adds the 3px blue ring at 3px offset.
- **Ghost:** transparent, ink text and ink border; rises with foam. Paired beside primary in the hero.
- **Light / Outline light:** only inside the magenta band. White with magenta-ink text rising foam; or transparent with a white 75% border rising white 16%.
- **Inert placeholder:** contact buttons carry `aria-disabled="true"` until a real number exists; pressing them shakes the placeholder note instead of navigating.

### Navigation
Masthead fixed at `header` height, transparent over the hero, air with blur and the masthead float once scrolled. Four Alexandria 500 anchors with a 2px magenta underline that scales in from the centre on hover. A bordered `EN` language toggle (1.5px ink at 30%) and a small primary button sit at the inline end. Below 900px the anchors hide.

### Edge Litre Gauge (signature)
A fixed 12px tube, 42vh tall, on the inline-end page edge, filled bottom-up (deep to teal to blue) by scroll position. Four engraved marks sit at segmented, equal positions (22, 44, 66, 100%) rather than linear litres; each mark is a 20px tick plus a numeral chip. Reached marks turn their tick magenta; the current mark's chip turns magenta with white text. A readout chip below states the reached volume. Below 900px it becomes a full-width 5px bar under the header, filling along the reading direction, with the current tick growing to 11px. It is `aria-hidden`: the lineup carries the same information in text.

### Waterline and Sea (signature)
An SVG wave pair rides the top of the sea: a 20px teal wave drifting over 9s and a 14px foam wave reversing over 13s, both linear and infinite. The sea rises with scroll (`translateY(var(--rise) * -58svh)`, -22svh on mobile). Faint 22px litre ticks engrave the air side of the hero, masked out below the waterline.

### Size Lineup and Volume Rule
Four product renders standing on a 2px baseline at true proportion, with a matching tick ruler at the inline end. Captions: Kufic volume numeral, a dash-led pack label (magenta-lift dash, blue for the returnable gallon), one line of use. Unlit units are dimmed; reached units go full strength and white; the current unit gets a 3px magenta-lift underline and a 32px pack dash. The volume rule below is a 26px track from 0 to 19 L with a blue-to-teal fill to 18.9, staggered-height magenta-lift marks for each size, and a 0 to 19 scale labelled every 5.

### Route Rail
The shops section's three steps as stops on a ruled road: a 2px `on-deep-2` line with 18px ticks fading downward, 22px circular stops (deeper fill, 3px on-deep border). The final "you" stop is magenta with a white border and a 2px magenta-lift ring at 4px offset. Below 900px the road turns vertical on the inline-start side.

### Gallon Exchange
Empty and full gallon renders side by side with a stroked blue SVG swap arrow (mirrored in LTR), next to a ruled fact list (key in `on-deep-2`, value in white 600, 1px rules at 20%).

### Order Band
The one magenta section: centred display headline, lede in a pale magenta tint, white and outline-light large buttons, 24px white tick scales on both inline edges (hidden at 760px).

### 3D Bottle and Label
The hero's 600 ml bottle is a three.js mesh: alpha-blended PET over the transparent canvas so the page shows through, a teal cap, a gentle -4deg lean. It loads after first paint on idle; the `bottle-poster.webp` image is the LCP element and the permanent fallback when WebGL or the chunk fails. Low-power devices (760px and under, 4 cores or fewer, 4 GB or less) cap pixel ratio at 1.5 and drop mesh segments. It idles in a slow spin with a small bob, follows the pointer on desktop, and spins on horizontal drag with inertia (`touch-action: pan-y` keeps vertical scroll). Rendering pauses off-screen and when the tab is hidden.

The label is drawn on a canvas: a white ground, teal bands top and bottom with white gauge ticks (major every 8th), a magenta hairline, the real logo on the front panel, vertical level scales flanking it, and on the back the Kufic wordmark in deep with the volume in magenta.

### Motion
One easing (`cubic-bezier(0.16, 1, 0.3, 1)`) for all state. Colour shifts run 0.3 to 0.5s, the button fill 0.45s. There is one authored reveal per section type: lineup bottles surface (translateY 14% to 0 over 1.1s, staggered 0.08/0.16/0.26s) and the volume rule fills over 1.8s, each once on intersection.

**The Still Water Rule.** Under `prefers-reduced-motion: reduce`: smooth scroll is off, the waves stop, the sea does not rise, the reveals are skipped (content is shown in place), and the bottle neither spins nor bobs but still answers the pointer and drag. Scroll still advances the gauge reading, because that is state, not animation.

## Do's and Don'ts

### Do:
- **Do** give each new section the next rung of the depth ladder as one flat field.
- **Do** build new components from gauge parts: ruled ticks, level marks, fills that rise, a baseline.
- **Do** keep magenta for actions and the current mark; use `magenta-lift` for magenta on dark water.
- **Do** format every number with `Intl.NumberFormat` for the active language and keep it tabular.
- **Do** use logical properties and add an explicit `dir="ltr"` counterpart for any physical direction.
- **Do** size product images through the shared `--k` scale only.
- **Do** keep a static image fallback for any WebGL element and pause its loop when off-screen.

### Don't:
- **Don't** use the category arrangement: blue gradient wash, splash photography, centred hero bottle, "pure natural spring" copy.
- **Don't** use cards, raised panels, or shadows inside sections.
- **Don't** use gradients as decoration; gradients depict water or fill a gauge.
- **Don't** track Arabic or set paragraphs in Reem Kufi.
- **Don't** add icon fonts or emoji; icons are inline stroked SVG in `currentColor`.
- **Don't** let content run under the edge gauge above 900px.

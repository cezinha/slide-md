# DESIGN.md — Gestalt applied to slide extraction

## Why Gestalt here

When converting a slide image into a theme + components, the biggest risk
isn't getting a color wrong — it's getting the **structure** wrong:
grouping elements that shouldn't be together, treating two things as
"the same" when whoever designed the slide deliberately differentiated
them, or missing a visual relationship (alignment, direction, hierarchy)
that isn't written down anywhere, only _implied_ by the composition.

Gestalt principles describe how the human eye automatically groups
elements. They're exactly the cues that decide questions like "is this a
list or 3 separate blocks?", "is this background color a panel, or is it
the whole slide's theme?", "are these 5 items a repeated component or 5
different components?".

Use this document **together** with `SKILL.md`'s workflow: before writing
the props JSON for a component (new or reused), mentally run the
principles below against the image.

---

## 1. Proximity

Elements close to each other are perceived as a group, even without a
shared border or background.

**Visual cue**: noticeably smaller vertical/horizontal spacing between
certain elements than between others.

**Practical translation**:

- Bullets with tight spacing between them, but more space before the next
  subtitle → confirms they belong to the same `bullets: []` array for
  that specific block, not a single list mixing two blocks.
- If the distance between two columns is visibly smaller than the
  distance to the slide's edge, the component's `gap` should reflect
  that — don't round to a standard spacing value just for convenience.

## 2. Similarity

Elements that share shape, color, size, or style are perceived as
belonging to the same category, even when scattered across the slide.

**Visual cue**: N elements with the same container shape, same label
font weight, same padding, varying only in color/text.

**Practical translation**:

- 5 visually identical blocks in structure (icon + colored header + text
  lines) → this is **one** component with a repeated prop (`columns: []`,
  `milestones: []`), not 5 different components. This was exactly the
  case for `timeline` and `columnTable`.
- Two elements that look "almost the same" but one has a border/background
  and the other doesn't → **don't** force the same prop on both. The
  visual difference is intentional (this was the case for
  `sidebarColumns`: only column 1 has a background).

## 3. Common Region

Elements inside the same visual boundary (box, background color, border)
are perceived as a group — this principle is stronger than proximity
alone.

**Visual cue**: a background color, panel, or border that encompasses
several text elements.

**Practical translation**:

- A block of text inside an area with a background color different from
  the rest of the slide → a sign of a "panel", not just text with color
  highlighting. Ask: **does the panel reach the slide's edge (full-bleed)
  or stop short, with breathing room (a box with padding/border-radius)?**
  This decides between the bleed technique with negative margins
  (`sidebarColumns`) or a simple box with padding.
- Caution: a gradient covering the whole slide isn't the "common region"
  of a specific group — it's the theme's general background
  (`variants.light/dark`), not a component's boundary.

## 4. Continuity

The eye follows lines and curves, interpreting elements aligned along a
trajectory as a continuous sequence, even with breaks.

**Visual cue**: dotted lines, arrows, a colored bar running across the
whole slide.

**Practical translation**:

- A dotted line connecting a marker to text below → this is a
  **semantic connector**, part of each item's structure (each `timeline`
  milestone draws its own line), not a loose decorative element.
- A single continuous bar/arrow crossing several "stages" → this is
  **one** background element with a gradient (the `timeline`'s top bar),
  not N colored blocks simply placed next to each other.

## 5. Closure

The eye completes incomplete shapes — an outline with few vertices is
still read as a closed, recognizable shape.

**Visual cue**: arrows/chevrons made of few points, simplified icons.

**Practical translation**:

- Arrow/chevron shapes (the `timeline`'s phase bar) can be made with
  `clip-path: polygon(...)` using few vertices — no need for a complex
  SVG, the eye closes the shape on its own.
- Icons inside circles don't need to be pixel-perfect to the original
  icon — a simplified silhouette that suggests the same concept (our
  generic `IconRocket`, `IconShuffle`) is already enough.

## 6. Figure-Ground

The eye automatically distinguishes "object" (figure) from "backdrop"
(ground) — but this distinction gets ambiguous when contrast is low.

**Visual cue**: text on a background color close in luminance.

**Practical translation**:

- Always validate contrast (a rule already covered in `SKILL.md`'s
  step 5) — this isn't just accessibility, it's the direct application
  of figure-ground: if the "figure" (text) doesn't stand out from the
  "ground", the composition fails visually, not just technically.
- When choosing a panel/sidebar's color, ensure a clear luminance
  separation from both the slide's background and the text placed on top
  of it.

## 7. Good Form / Simplicity (Prägnanz)

Faced with ambiguity, the eye — and whoever designed the original slide —
prefers the simplest, most orderly interpretation.

**Visual cue**: "almost round" measurements (e.g., a column measuring
~29% width in the image).

**Practical translation**:

- Normalize to round numbers: 29% observed → assume 30% intended by the
  original design. Don't replicate measurement/rendering noise.
- Prefer uniform grids/flexbox (same gap, same padding across all
  columns) instead of trying to replicate small 2-3px variations between
  elements — this is almost always noise from the image itself, not
  intent.

## 8. Common Fate

Elements suggesting the same direction/trajectory are perceived as a
group moving together, even when static.

**Visual cue**: arrows or chevrons all pointing in the same direction
(e.g., a phase bar pointing right = a timeline flow).

**Practical translation**:

- Elements that "point" in a consistent direction are a strong signal of
  **sequence/process** — order matters. The props array must preserve
  the observed order; never let the order be freely reorganized (by a
  content-generating LLM, for example).

## 9. Alignment / Uniform Connectedness

Elements aligned to a shared grid (same X or Y axis) are perceived as
related, even without direct proximity between them.

**Visual cue**: column headers perfectly aligned with the content below,
across the whole slide.

**Practical translation**:

- This is the strongest signal for "use CSS Grid, not manually positioned
  flex". When header, icon, and N lines of content share exactly the
  same column positions, a `grid-template-columns` guarantees that
  alignment automatically (like in `columnTable`) — much more robust than
  positioning each element by hand.

---

## Quick checklist before generating a component's JSON

- [ ] Do repeated elements share the **same visual structure**? → becomes a props array _(similarity)_
- [ ] Is there a background color that **encompasses multiple elements**? → decide bleed vs. box _(common region)_
- [ ] Are there **lines/arrows connecting** elements? → represent as part of the item's structure, not loose decoration _(continuity)_
- [ ] Are the observed proportions **almost round**? → round to the simplest plausible value _(Prägnanz)_
- [ ] Do the elements have an **implicit direction/order**? → preserve the order in the array _(common fate)_
- [ ] Do the title/header and the content below **share the same axis** across all columns? → use CSS Grid _(alignment)_
- [ ] Is the **text/background contrast** OK in both variants (light/dark)? → validate before finalizing _(figure-ground)_

---

## New component vs. reusing an existing one

Before proposing a new component, check `COMPONENT_REGISTRY`
(`timeline`, `columnTable`, `sidebarColumns`) — if the observed structure
matches one of these **structural** patterns (not exact visual match,
structural), reuse it and only vary data/colors via props:

| Observed structural pattern                                       | Component        |
| ----------------------------------------------------------------- | ---------------- |
| N identical units side by side, each with a colored header + body | `columnTable`    |
| Temporal sequence/process with markers connected by a line        | `timeline`       |
| Highlight panel (fixed proportion) + main content                 | `sidebarColumns` |

Only propose a new component when the **structure** (not the color, not
the text) really doesn't fit any existing pattern. When proposing a new
component, document it in the same format as the existing ones (JSDoc
with Props, usage example in the markup, registration in
`COMPONENT_REGISTRY`) and run the checklist above before considering it
done.

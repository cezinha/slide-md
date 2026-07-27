# Practical Guide: Integrating Your Specific PowerPoint

## 🎯 End Goal

Turn your standardized PowerPoint into a **brand theme** that adapts
automatically between light and dark backgrounds.

Every section below is marked **✅ Implemented** (works today),
**🔮 Future** (design proposal, not built), or **📚 Guidance** (general
advice that's valid regardless of implementation status).

> **Implementation status:** automatic per-slide variant detection
> (light/dark) is real — see `src/themes/ThemeDetector.ts`
> (`detectVariant`/`isLightColor`) and `src/themes/brandThemes.ts`
> (`DEFAULT_BRAND_THEME`). `{variant: light}`, `{variant: dark}`,
> `{variant: auto}`, and detection from `{background: ...}` all work
> end-to-end today.
>
> What's **not** built yet, despite being described further down in this
> guide:
> - **Per-component style overrides** (`components.heading.h1/h2/h3`,
>   `components.button`, `components.list`, `components.card`). The real
>   `BrandTheme` uses a flat token set per variant instead — `background`,
>   `surface`, `border`, `text.{primary,secondary,tertiary}`, plus a shared
>   `brand.{primary,secondary,accent}` — reused as-is by the existing
>   `Button`/`Heading`/`Timeline`/`ColumnTable`/`SidebarColumns` components.
> - **Multi-brand switching** (`src/design/themes/{techcorp,bank,startup}.js`,
>   a picker to swap between them). Only one hardcoded `DEFAULT_BRAND_THEME`
>   exists; there's no import/swap mechanism, and `AdaptiveSlideEditor.jsx`
>   (referenced in earlier drafts of this guide) has been removed — it was
>   an unused prototype superseded by `src/editor/EditorPage.tsx`.
> - **Variant detection at parse time.** It happens later, inside
>   `SlideRenderer` at render time — the compiler stays theme-agnostic.
>
> This is also a separate system from the editor's own UI theme (the
> "Theme: Light/Dark/Corporate" picker in the sidebar, `src/themes/themes.ts`)
> — that one only controls the editor's chrome, unrelated to any of this.

---

## 📸 Step 1: Analyze Your PowerPoint 📚 Guidance

### 1.1 Screenshot Each Pattern

Open your PowerPoint and capture:

- [ ] Slide with a title (light background)
- [ ] Slide with content (light background)
- [ ] Slide with a dark background
- [ ] Slide with an intermediate background

### 1.2 Use a Color-Extraction Tool

**Option 1: Eyedropper (recommended)**

- Chrome extension: "Colorpick Eyedropper"
- Firefox: "ColorZilla"
- Hover over a color and copy the HEX value

**Option 2: Online**

- https://www.colordot.it/
- https://chir.ag/projects/ntc/

**Option 3: Native PowerPoint** (PowerPoint Online)

1. Click a colored element
2. Design → Vary the Design
3. Look for "Dropper" in the formatting options
4. Copy the RGB/HEX values

### 1.3 Document the Visual Pattern

Build a table like this:

| Element              | Light Background | Dark Background | Notes             |
| --------------------- | ----------------- | ----------------- | ------------------ |
| **Background**         | #FFFFFF            | #001a33            | -                   |
| **Primary Text**       | #003366            | #FFFFFF            | Must contrast       |
| **Secondary Text**     | #666666            | #CCCCCC            | For paragraphs      |
| **H1 Title**           | #003366            | #FFFFFF            | Bold, 3.5rem        |
| **H2 Title**           | #003366            | #FF6B35            | Bold, 2.5rem        |
| **Accent Color**       | #FF6B35            | #FF6B35            | Orange              |
| **Border/Line**        | #003366            | #0055AA            | For separators      |
| **Primary Button**     | #FF6B35            | #FF6B35            | -                   |
| **Button Hover**       | #E55A24            | #FFB88C            | Lighter/darker      |
| **Card Background**    | #F5F5F5            | #003366            | For boxes           |
| **List Bullet**        | #FF6B35            | #FF6B35            | Bullet color        |

This table maps cleanly onto the **real, implemented** `BrandTheme` shape
today — background/text rows → `variants.light`/`variants.dark`, accent rows
→ `brand.*`. The per-component rows (H2, button, card, bullet) only apply
once per-component overrides (🔮 Future) get built.

---

## 🔧 Step 2: Create Your Custom Theme

### ✅ What you can actually do today

Edit `DEFAULT_BRAND_THEME` directly in `src/themes/brandThemes.ts` with your
extracted colors:

```ts
export const DEFAULT_BRAND_THEME: BrandTheme = {
  name: 'My Company',
  brand: {
    primary: '#003366', // Main brand color (logo, titles)
    secondary: '#0055AA',
    accent: '#FF6B35', // Buttons, bullets, highlights
  },
  variants: {
    light: {
      background: '#FFFFFF',
      surface: '#F5F5F5',
      border: '#DDDDDD',
      text: { primary: '#003366', secondary: '#666666', tertiary: '#999999' },
    },
    dark: {
      background: '#001a33',
      surface: '#003366',
      border: '#0055AA',
      text: { primary: '#FFFFFF', secondary: '#CCCCCC', tertiary: '#999999' },
    },
  },
};
```

Save, run `npm run dev`, and every slide's background/text colors update
immediately — variant detection (light vs. dark, per slide) keeps working
exactly as before, since it only depends on `brand` + `variants`.

### 🔮 Future: richer per-component structure

The structure below — `components.heading.h1/h2/h3`, `components.button`,
`components.list`, `components.card`, each with its own per-variant style,
plus multiple such theme objects switchable at runtime — is a documented
target, not implemented:

```javascript
// src/design/themes/mycompany.js — proposed, does not exist

export const myCompanyTheme = {
  name: 'My Company',
  brand: {
    primary: '#003366',
    accent: '#FF6B35',
    secondary: '#0055AA',
    white: '#FFFFFF',
    darkbg: '#001a33',
  },
  variants: {
    light: {
      background: '#FFFFFF',
      text: { primary: '#003366', secondary: '#666666', tertiary: '#999999' },
      components: {
        heading: {
          h1: { color: '#003366', fontSize: '3.5rem', fontWeight: 700, textShadow: 'none' },
          h2: { color: '#003366', fontSize: '2.5rem', fontWeight: 700 },
          h3: { color: '#0055AA', fontSize: '1.875rem', fontWeight: 600 },
        },
        button: {
          primary: { background: '#FF6B35', color: '#FFFFFF', hover: '#E55A24' },
          secondary: { background: '#003366', color: '#FFFFFF', hover: '#001a33' },
        },
        list: { color: '#666666', bulletColor: '#FF6B35', fontSize: '1.125rem' },
        card: { background: '#F5F5F5', border: '#DDDDDD', shadow: '0 2px 8px rgba(0,51,102,0.1)' },
        paragraph: { color: '#666666', fontSize: '1.125rem' },
      },
      accents: { border: '#003366', accent: '#FF6B35', line: '#0055AA' },
    },
    dark: {
      background: '#001a33',
      text: { primary: '#FFFFFF', secondary: '#CCCCCC', tertiary: '#999999' },
      components: {
        heading: {
          h1: { color: '#FFFFFF', fontSize: '3.5rem', fontWeight: 700, textShadow: '0 2px 4px rgba(0,0,0,0.3)' },
          h2: { color: '#FF6B35', fontSize: '2.5rem', fontWeight: 700 },
          h3: { color: '#00CCFF', fontSize: '1.875rem', fontWeight: 600 },
        },
        button: {
          primary: { background: '#FF6B35', color: '#001a33', hover: '#FFB88C' },
          secondary: { background: '#0055AA', color: '#FFFFFF', hover: '#0077DD' },
        },
        list: { color: '#CCCCCC', bulletColor: '#FF6B35', fontSize: '1.125rem' },
        card: { background: '#003366', border: '#0055AA', shadow: '0 4px 12px rgba(0,0,0,0.4)' },
        paragraph: { color: '#CCCCCC', fontSize: '1.125rem' },
      },
      accents: { border: '#0055AA', accent: '#FF6B35', line: '#00CCFF' },
    },
  },
};
```

---

## 🔄 Step 3: Test the Theme

### 3.1 Apply it ✅ Implemented (today's real path)

There's no theme-swapping API yet — just edit `DEFAULT_BRAND_THEME` in
`src/themes/brandThemes.ts` (as shown in Step 2) and reload. Every slide
rendered by `SlideRenderer` picks it up automatically.

### 3.2 Create Test Slides ✅ Implemented (real SlideMD)

```markdown
# Light Background Test

This slide has a light background like your PowerPoint.

- Test color contrast
- Check font sizes
- Check alignment

{variant: light}

---

## Dark Background Test

This slide has a dark background.

- White should be legible
- Orange should stand out
- No excessive blur or shadow

{background: darkbg, variant: dark}
```

Paste this into the editor's textarea — both slides render immediately,
with the second one auto-flipping to the dark variant.

### 3.3 Visual Check 📚 Guidance

- [ ] Is text legible on both backgrounds?
- [ ] Are titles the right size?
- [ ] Do colors match the PowerPoint?
- [ ] Do buttons look right?
- [ ] Is contrast OK? (4.5:1 minimum for text)

---

## 🎨 Step 4: Fine-Tuning 📚 Guidance

### 4.1 If Contrast Is Bad

**Problem**: gray text on gray background = invisible

```ts
// WRONG
text: { secondary: '#AAAAAA' }, // invisible on a light background
background: '#F5F5F5',

// RIGHT
text: { secondary: '#666666' }, // darker, better contrast
background: '#F5F5F5',
```

**Contrast checker**: https://webaim.org/resources/contrastchecker/

### 4.2 If Titles Are Too Small/Large

Today, heading sizes are fixed per level (not per-brand) in
`HEADING_SIZES` inside `src/stage/SlideRenderer.tsx`:

```ts
const HEADING_SIZES = {
  1: { fontSize: '3.5rem', lineHeight: '1.1' },
  2: { fontSize: '2.5rem', lineHeight: '1.2' },
  3: { fontSize: '1.875rem', lineHeight: '1.3' },
};
```

Per-brand font sizing (`h1: { fontSize: '4rem' }` inside a theme object) is
part of the 🔮 Future per-component structure from Step 2.

### 4.3 If Colors Don't Match

Go back and re-extract from the PowerPoint:

1. Open the PowerPoint
2. Click the element
3. Format → Color → More Colors
4. Copy the HEX value

---

## 📝 Step 5: Use It in SlideMD ✅ Implemented

### Automatic Syntax (recommended)

```markdown
# My Slide

Content here...

{variant: auto}  # Auto-detects!
```

The system detects:

- White background → light variant
- Dark background → dark variant

### Explicit Syntax (force a variant)

```markdown
# My Slide

Content here...

{variant: light}  # Forces light even on a dark background
```

### With Brand Colors

```markdown
# My Slide

Using the accent color (#FF6B35)

{background: accent, variant: auto}
```

---

## 🚀 Step 6: Deploy

Static hosting (Vercel/Netlify/GitHub Pages) works today with zero backend
— see `ARCHITECTURE.md` → Deploy for the exact commands.

### 🔮 Future: multi-brand folder structure

```
src/
├── design/
│   ├── tokens.ts
│   ├── ThemeContext.tsx
│   └── themes/
│       ├── index.ts          # exports all of them
│       ├── techcorp.ts       # your theme
│       ├── bank.ts           # other brands
│       └── startup.ts
```

Today, the equivalent real files are `src/themes/brandThemes.ts` (single
`DEFAULT_BRAND_THEME`) and `src/themes/ThemeDetector.ts` — no `index.ts`
barrel or multi-brand switcher exists yet.

---

## 💡 Troubleshooting 📚 Guidance

### Problem: text invisible on a light background

**Cause**: color too light (e.g. #EEEEEE)

```ts
// BEFORE
text: { primary: '#EEEEEE' }

// AFTER
text: { primary: '#333333' } // much darker
```

### Problem: background detected wrong

**Cause**: a custom color isn't clearly light or dark

**Fix** — force it explicitly:

```markdown
{variant: dark}  # Force the variant manually
```

### Problem: colors look washed out

**Cause**: text shadow too strong — only applies to the 🔮 Future
per-component model (Step 2), which supports per-heading `textShadow`; the
real implementation today has no text shadow on slide headings.

```ts
// BEFORE (future model only)
textShadow: '0 4px 8px rgba(0,0,0,0.5)'; // too dark

// AFTER
textShadow: '0 2px 4px rgba(0,0,0,0.2)'; // lighter
```

---

## 📋 Final Checklist

- [ ] Extracted colors from the PowerPoint
- [x] Created a theme object with your colors — edit `DEFAULT_BRAND_THEME` in `src/themes/brandThemes.ts` (flat tokens, not per-component; see status note at the top)
- [x] Tested on a light background — `src/editor/defaultMarkup.ts` slides
- [x] Tested on a dark background — `ThemeDetector.detectVariant` covers `{variant: dark}` and luminance detection
- [ ] Verified contrast (webaim.org)
- [ ] Adjusted font sizes
- [ ] Tested buttons and components
- [x] Created test SlideMD — `defaultMarkup.ts` already uses `{variant: light}`/`{background: primary}`
- [x] Navigation works (arrows, buttons) — pre-existing, unaffected by any of this
- [x] Editor UI theme switcher works — pre-existing (editor chrome only), unaffected
- [ ] Documented your changes

---

## 🎯 Real-World Use Case 🔮 Future (illustrative)

Suppose your PowerPoint looks like this:

**Light Background:**

- Background: White #FFFFFF
- Text: Blue #0033CC
- Accent: Green #00AA44

**Dark Background:**

- Background: Dark blue #001a4d
- Text: White #FFFFFF
- Accent: Yellow #FFDD00

**Your theme, in the future per-component model:**

```javascript
export const myPowerPointTheme = {
  name: 'My PowerPoint',
  brand: { primary: '#0033CC', accent: '#00AA44', white: '#FFFFFF', darkbg: '#001a4d' },
  variants: {
    light: {
      background: '#FFFFFF',
      text: { primary: '#0033CC', secondary: '#333333', tertiary: '#666666' },
      components: {
        heading: {
          h1: { color: '#0033CC', fontSize: '3.5rem', fontWeight: 700 },
          h2: { color: '#0033CC', fontSize: '2.5rem', fontWeight: 700 },
        },
        button: { primary: { background: '#00AA44', color: '#FFFFFF', hover: '#008833' } },
        list: { color: '#333333', bulletColor: '#00AA44' },
      },
    },
    dark: {
      background: '#001a4d',
      text: { primary: '#FFFFFF', secondary: '#DDDDDD' },
      components: {
        heading: {
          h1: { color: '#FFFFFF', fontSize: '3.5rem', fontWeight: 700 },
          h2: { color: '#FFDD00', fontSize: '2.5rem', fontWeight: 700 },
        },
        button: { primary: { background: '#FFDD00', color: '#001a4d', hover: '#FFEE44' } },
        list: { color: '#DDDDDD', bulletColor: '#FFDD00' },
      },
    },
  },
};
```

The **implemented equivalent today** is the same brand/variants split shown
in Step 2's "what you can actually do today" — just without the
`components` block.

---

## 🔗 Next Steps

1. **PDF export**: generate a presentation as PDF with your colors
2. **Print**: optimize for printing
3. **Sharing**: a public URL for the presentation
4. **Versioning**: Git to track changes
5. **Collaboration**: multiple people editing at once

None of these exist yet — see `BACKLOG.md` for what's tracked.

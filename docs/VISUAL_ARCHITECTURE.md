# Visual Architecture: Adaptive Theme System

Every section is marked **✅ Implemented** (matches real code in `src/`
today) or **🔮 Future** (illustrates a richer design that was never built —
see the status note in `POWERPOINT_THEME_GUIDE.md` and
`PRACTICAL_INTEGRATION_GUIDE.md` for the same distinction).

## 🏗️ Complete Flow ✅ Implemented

```
┌────────────────────────────────────────────────────────────────┐
│                       USER'S EDITOR                            │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  SlideMD Markup                                          │ │
│  │                                                          │ │
│  │  # Title                                                │ │
│  │  Content here...                                        │ │
│  │  - Bullet point                                         │ │
│  │                                                          │ │
│  │  {variant: light, background: primary}                 │ │
│  └──────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────┘
                          ↓
┌────────────────────────────────────────────────────────────────┐
│         SlideCompiler (src/compiler/SlideCompiler.ts)          │
│                                                                │
│  1️⃣  PARSE: Splits by "---"                                  │
│  ├─ Slide 1: Content + Metadata                             │
│  ├─ Slide 2: Content + Metadata                             │
│  └─ Slide N: Content + Metadata                             │
│                                                                │
│  2️⃣  TOKENIZE: Identifies block types                       │
│  ├─ "# " → Heading-1                                        │
│  ├─ "## " → Heading-2                                       │
│  ├─ "- " → List items                                       │
│  ├─ ```component:name ... ``` → Component block             │
│  └─ Text → Paragraph                                        │
│                                                                │
│  3️⃣  EXTRACT METADATA: Parses {variant: ..., ...}           │
│  ├─ variant: 'light' | 'dark' | 'auto'                       │
│  ├─ background: HEX color or brand key                      │
│  └─ layout: 'center' | 'default'                             │
│                                                                │
│  📦 OUTPUT: Slide { id, blocks, metadata }                    │
│  Note: no `variant` field here — the compiler stays           │
│  theme-agnostic, variant detection happens one step later     │
└────────────────────────────────────────────────────────────────┘
                          ↓
┌────────────────────────────────────────────────────────────────┐
│    SlideRenderer (src/stage/SlideRenderer.tsx) — per slide     │
│                                                                │
│  4️⃣  DETECT VARIANT (ThemeDetector, src/themes/ThemeDetector.ts) │
│  ├─ metadata.variant is 'light'/'dark'?  → use it directly   │
│  ├─ else metadata.background set?  → luminance of that color │
│  └─ else → default 'light'                                    │
│                                                                │
│  5️⃣  RESOLVE COLORS from the brand theme                     │
│  (src/themes/brandThemes.ts → DEFAULT_BRAND_THEME)            │
│  ├─ brand.{primary, secondary, accent}  (stable, both variants)│
│  └─ variants[detectedVariant].{background, surface, border, text} │
│                                                                │
│  6️⃣  RENDER each block with the resolved colors               │
└────────────────────────────────────────────────────────────────┘
                          ↓
                    ✨ ON SCREEN ✨
```

---

## 🎨 Brand Theme Shape

### ✅ Implemented (flat tokens per variant)

```ts
// src/themes/brandThemes.ts
export const DEFAULT_BRAND_THEME: BrandTheme = {
  name: 'Default',
  brand: {
    primary: '#2563eb',
    secondary: '#7c3aed',
    accent: '#f59e0b',
  },
  variants: {
    light: {
      background: '#fafafa',
      surface: '#ffffff',
      border: '#e5e7eb',
      text: { primary: '#1f2937', secondary: '#6b7280', tertiary: '#9ca3af' },
    },
    dark: {
      background: '#0f172a',
      surface: '#1e293b',
      border: '#334155',
      text: { primary: '#f1f5f9', secondary: '#cbd5e1', tertiary: '#94a3b8' },
    },
  },
};
```

These flat tokens are consumed as-is by the existing `Button`, `Heading`,
`Timeline`, `ColumnTable`, and `SidebarColumns` components — none of them
change their own styling per variant beyond the token values themselves.

### 🔮 Future: per-component style overrides

The richer model below — a distinct style object per component, per
variant (heading sizes/shadows, button hover states, card shadows, list
bullet colors) — is documented as a target in `POWERPOINT_THEME_GUIDE.md`
but was never built. It's illustrative only:

```javascript
const richBrandTheme = {
  name: 'My Company',
  brand: { primary: '#003366', accent: '#FF6B35', darkbg: '#001a33' },
  variants: {
    light: {
      background: '#FFFFFF',
      text: { primary: '#003366' /* ... */ },
      components: {
        heading: { h1: { color: '#003366', fontSize: '3.5rem', textShadow: 'none' } },
        button: { primary: { background: '#FF6B35', color: '#FFFFFF', hover: '#E55A24' } },
        list: { color: '#666666', bulletColor: '#FF6B35' },
      },
    },
    dark: {
      background: '#001a33',
      text: { primary: '#FFFFFF' /* ... */ },
      components: {
        heading: { h1: { color: '#FFFFFF', textShadow: '0 2px 4px rgba(0,0,0,0.3)' } },
        button: { primary: { background: '#FF6B35', color: '#001a33', hover: '#FFB88C' } },
        list: { color: '#CCCCCC', bulletColor: '#FF6B35' },
      },
    },
  },
};
```

**Contrast reasoning behind that example** (still a useful mental model even
though it's not built): dark text on a light background reads well; on a
dark background you'd flip to light text, and accent colors like the orange
above may need a shadow or a brighter variant to stay legible.

---

## 🔄 Automatic Variant Detection ✅ Implemented

```
                    Slide rendered
                         ↓
        ┌────────────────────────────────┐
        │ Does metadata have "variant"   │
        │ set to 'light' or 'dark'?      │
        └────────────────────────────────┘
                ↙ YES           NO ↘
            ✅ Use it          Continue

        ┌────────────────────────────────┐
        │ Does metadata have             │
        │ "background"?                  │
        └────────────────────────────────┘
              ↙ YES            NO ↘
        Resolve the color    Use default
        (brand key or hex)      (light)
                ↓
    ┌─────────────────────────────┐
    │ Compute perceived-brightness│
    │ luminance (ITU-R BT.601 —   │
    │ not true WCAG luminance)    │
    │                             │
    │ luminance = (0.299*R +      │
    │             0.587*G +      │
    │             0.114*B) / 255 │
    └─────────────────────────────┘
            ↓
    ┌─────────────────────────────┐
    │ luminance > 0.5?            │
    └─────────────────────────────┘
        ↙ YES            NO ↘
    variant =      variant =
    'light'         'dark'
```

Source: `ThemeDetector.detectVariant` / `ThemeDetector.isLightColor` in
`src/themes/ThemeDetector.ts`.

### Worked Example

| Color   | RGB         | Luminance | Result       |
| ------- | ----------- | --------- | ------------ |
| #FFFFFF | 255,255,255 | 1.0       | **light** ✅ |
| #F5F5F5 | 245,245,245 | 0.96      | **light** ✅ |
| #808080 | 128,128,128 | 0.5       | borderline   |
| #333333 | 51,51,51    | 0.04      | **dark** ✅  |
| #000000 | 0,0,0       | 0.0       | **dark** ✅  |

---

## 📦 Data Flow: Compiler Output → Resolved Colors

### ✅ Implemented

```ts
// Input (SlideMD)
`# My Title

Paragraph with important content:

- Point A
- Point B

{variant: light, background: primary}`

// 1. SlideCompiler.parseMarkup() output — no variant/colors yet
{
  id: 0,
  blocks: [
    { type: 'heading-1', content: 'My Title' },
    { type: 'paragraph', content: 'Paragraph with important content:' },
    { type: 'list', items: ['Point A', 'Point B'] },
  ],
  metadata: { variant: 'light', background: 'primary' },
}

// 2. Inside SlideRenderer, computed per render — never stored back on the Slide
const variant = ThemeDetector.detectVariant(metadata, DEFAULT_BRAND_THEME.brand); // 'light'
const colors = {
  primary: DEFAULT_BRAND_THEME.brand.primary,
  secondary: DEFAULT_BRAND_THEME.brand.secondary,
  accent: DEFAULT_BRAND_THEME.brand.accent,
  ...DEFAULT_BRAND_THEME.variants.light, // background/surface/border/text
};
// heading/list/paragraph JSX below reads colors.text.primary / colors.text.secondary directly
```

### 🔮 Future (illustrative — richer per-block "styled AST")

An earlier design proposed an intermediate stage that annotates every block
with a fully resolved inline `style` object (including per-component
overrides like `bulletColor`) before rendering. Not implemented — the real
`SlideRenderer` reads `colors` directly at render time instead of building
this intermediate structure:

```javascript
{
  id: 0,
  variant: 'light',
  blocks: [
    { type: 'heading-1', content: 'My Title', style: { color: '#003366', fontSize: '3.5rem' } },
    { type: 'list', items: ['Point A', 'Point B'], style: { color: '#666666', bulletColor: '#FF6B35' } },
  ],
}
```

---

## 🎯 Decision Matrix: Which Variant to Use? ✅ Implemented

```
┌──────────────────────────────────────────────────────────────┐
│              Deciding Light or Dark                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ 1. Did the user specify {variant: light|dark}?               │
│    ├─ YES → Use that variant                                 │
│    └─ NO  → Continue to #2                                   │
│                                                              │
│ 2. Is {background: ...} set and light (e.g. white, yellow)?  │
│    ├─ YES → Use LIGHT (dark text stays legible)              │
│    └─ NO  → Continue to #3                                   │
│                                                              │
│ 3. Is {background: ...} set and dark (e.g. black, navy)?     │
│    ├─ YES → Use DARK (light text stays legible)              │
│    └─ NO  → Continue to #4                                   │
│                                                              │
│ 4. Default → Use LIGHT                                       │
│    (a light background is the safer default)                │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔍 Contrast Verification — 📚 Reference (general guidance, not app code)

```
Contrast Ratio = (L1 + 0.05) / (L2 + 0.05)

Where L = relative luminance

Minimums:
  - Large text: 3:1
  - Normal text: 4.5:1  ← aim for this
  - AAA (best): 7:1

Tools:
  - https://webaim.org/resources/contrastchecker/
  - Chrome DevTools (Lighthouse)
```

The current `DEFAULT_BRAND_THEME` values haven't been run through this
check yet — worth doing before using it as a real brand, not just a
placeholder.

---

## 🚀 Next Architecture: Plugin System 🔮 Future

Pure speculation, nothing built:

```
Theme Definition
        ↓
┌──────────────────────────────┐
│   Plugin Registry            │
├──────────────────────────────┤
│ - Code Block Plugin          │
│ - Image Plugin               │
│ - Chart Plugin               │
│ - Video Plugin               │
│ - Embed Plugin               │
└──────────────────────────────┘
        ↓
   Extend Blocks
        ↓
   New Renderers
        ↓
   More Features!
```

(Today, extensibility works differently and *is* implemented: new slide
components register in `COMPONENT_REGISTRY`, see `CONTRIBUTING.md` — that's
a simpler, working version of "more block types.")

---

## 📊 Before vs After ✅ Implemented (outcome, not the rich mechanism above)

### Before (single static theme)

```
One theme
    ↓
Light background: ✅ Works
Dark background: ❌ Invisible text
```

### After (adaptive brand theme)

```
Brand theme with variants
    ├─ light: tuned for light backgrounds
    └─ dark: tuned for dark backgrounds
        ↓
Light background: ✅ Works
Dark background: ✅ Works
Automatic detection: ✅ Works
```

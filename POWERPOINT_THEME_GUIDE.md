# Creating Custom Themes Based on PowerPoint

> **Current implementation status:** the light/dark **variant detection**
> described in this guide is implemented — see `src/themes/ThemeDetector.ts`
> (`detectVariant`/`isLightColor`) and `src/themes/brandThemes.ts`
> (`DEFAULT_BRAND_THEME`). Two differences from what this guide proposes:
>
> - Detection happens at **render time**, inside `SlideRenderer` (`src/stage/SlideRenderer.tsx`),
>   not baked into `Slide.variant` by `SlideCompiler` at parse time (Step 7
>   below) — this keeps the compiler theme-agnostic.
> - The implemented `BrandTheme` uses a **flat token set per variant**
>   (`background`, `surface`, `border`, `text.{primary,secondary,tertiary}`,
>   plus shared `brand.{primary,secondary,accent}`), reused by the existing
>   `Button`/`Heading`/`Timeline`/`ColumnTable`/`SidebarColumns` components —
>   *not* the richer nested `components.heading.h1/h2`, `components.button.primary/secondary`,
>   `components.list`, `components.card` structure shown in Steps 3–8 below.
>   That richer per-component override model remains a documented target for
>   a future iteration, not yet built.
>
> This is also a separate system from the editor's own UI theme (the
> "Theme: Light/Dark/Corporate" picker in the sidebar, `src/themes/themes.ts`)
> — that one only controls the editor's chrome and is untouched by any of this.

## 📋 Step 1: Extract Styles from PowerPoint

### 1.1 Open PowerPoint and Analyze

1. Open your PowerPoint with the standardized slides
2. For each standard slide, note down:
   - **Background color**
   - **Primary text color**
   - **Secondary text color**
   - **Font used**
   - **Font size**
   - **Spacing/padding**
   - **Accent colors** (lines, highlights)

### 1.2 Using DevTools (if PowerPoint Online)

If you're using PowerPoint Online:

1. Press F12 to open DevTools
2. Inspect elements
3. Look for RGB/HEX values in the styles
4. Note down colors and sizes

### 1.3 Converting RGB Colors to HEX

```javascript
// Convert RGB to HEX
function rgbToHex(r, g, b) {
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// Example: RGB(37, 99, 235) → #2563eb
const hex = rgbToHex(37, 99, 235);
console.log(hex); // "#2563eb"
```

---

## 🎨 Step 2: Adaptive Theme Structure

### Challenge: Multiple Backgrounds

Your slides have:

- Slides with a **dark** background (e.g., black #000000)
- Slides with a **light** background (e.g., white #ffffff)

**Solution**: A theme with **luminance variants**

```javascript
// ❌ Problem: A single theme doesn't work for both
const basicTheme = {
  textColor: '#333333', // Invisible on a dark background!
  backgroundColor: '#f0f0f0', // Invisible on a light background!
};

// ✅ Solution: Adaptive theme with variants
const adaptiveTheme = {
  light: {
    // Slides with a light background
    text: { primary: '#1f2937', secondary: '#6b7280' },
    background: '#ffffff',
  },
  dark: {
    // Slides with a dark background
    text: { primary: '#f1f5f9', secondary: '#cbd5e1' },
    background: '#000000',
  },
};
```

---

## 📐 Step 3: Custom Theme Based on PowerPoint

### Practical Example: "TechCorp" Company

Suppose your PowerPoint has:

| Element                  | Color          | Values                     |
| ------------------------ | -------------- | -------------------------- |
| Logo Background          | Dark blue      | #003366 (RGB 0, 51, 102)   |
| Accent Color             | Orange         | #FF6B35 (RGB 255, 107, 53) |
| Light Background         | White          | #FFFFFF                    |
| Dark Background          | Very dark blue | #001a33                    |
| Text on light background | Dark blue      | #003366                    |
| Text on dark background  | White          | #FFFFFF                    |

### Implementation

```javascript
// src/design/themes/techcorp.js

export const techcorpTheme = {
  name: 'TechCorp',

  // Base brand colors
  brand: {
    primary: '#003366', // Dark blue
    accent: '#FF6B35', // Orange
    secondary: '#0055AA', // Medium blue
  },

  // Variants by luminance
  variants: {
    // ========== SLIDES WITH LIGHT BACKGROUND ==========
    light: {
      name: 'Light Variant',
      background: '#FFFFFF',

      // Text adapts to the light background
      text: {
        primary: '#003366', // Dark blue
        secondary: '#666666', // Gray
        tertiary: '#999999', // Light gray
      },

      // Components
      components: {
        // Heading on light background
        heading: {
          h1: {
            color: '#003366',
            fontSize: '3.5rem',
            fontWeight: 700,
          },
          h2: {
            color: '#003366',
            fontSize: '2.5rem',
            fontWeight: 700,
          },
        },

        // Buttons on light background
        button: {
          primary: {
            background: '#FF6B35',
            color: '#FFFFFF',
            hoverBackground: '#E55A24',
          },
          secondary: {
            background: '#003366',
            color: '#FFFFFF',
            hoverBackground: '#001a33',
          },
        },

        // Lists on light background
        list: {
          color: '#666666',
          bulletColor: '#FF6B35',
        },

        // Cards/boxes on light background
        card: {
          background: '#F5F5F5',
          border: '#DDDDDD',
          shadow: '0 2px 4px rgba(0,51,102,0.1)',
        },
      },

      // Visual accents
      accents: {
        borderColor: '#003366',
        accentColor: '#FF6B35',
        lineColor: '#0055AA',
      },
    },

    // ========== SLIDES WITH DARK BACKGROUND ==========
    dark: {
      name: 'Dark Variant',
      background: '#001a33',

      // Text adapts to the dark background
      text: {
        primary: '#FFFFFF', // Pure white
        secondary: '#CCCCCC', // Light gray
        tertiary: '#999999', // Medium gray
      },

      components: {
        heading: {
          h1: {
            color: '#FFFFFF',
            fontSize: '3.5rem',
            fontWeight: 700,
            textShadow: '0 2px 4px rgba(0,0,0,0.3)',
          },
          h2: {
            color: '#FF6B35', // Orange stands out on dark background
            fontSize: '2.5rem',
            fontWeight: 700,
          },
        },

        button: {
          primary: {
            background: '#FF6B35',
            color: '#001a33',
            hoverBackground: '#FFB88C',
          },
          secondary: {
            background: '#0055AA',
            color: '#FFFFFF',
            hoverBackground: '#0077DD',
          },
        },

        list: {
          color: '#CCCCCC',
          bulletColor: '#FF6B35',
        },

        card: {
          background: '#003366',
          border: '#0055AA',
          shadow: '0 4px 8px rgba(0,0,0,0.5)',
        },
      },

      accents: {
        borderColor: '#0055AA',
        accentColor: '#FF6B35',
        lineColor: '#00CCFF', // More vibrant blue on dark background
      },
    },
  },
};
```

---

## 🔄 Step 4: Detect Background and Apply Variant

The `SlideCompiler` needs to detect which variant to use:

```javascript
// src/compiler/ThemeDetector.js

export class ThemeDetector {
  /**
   * Detects whether a slide has a light or dark background
   * based on metadata or the background color
   */
  detectVariant(slide, themeDefinition) {
    const metadata = slide.metadata;

    // Option 1: Explicit metadata
    if (metadata.variant) {
      return metadata.variant; // 'light' or 'dark'
    }

    // Option 2: Detect from the background color
    if (metadata.background) {
      const color = themeDefinition.brand[metadata.background];
      return this.isLightColor(color) ? 'light' : 'dark';
    }

    // Option 3: Default (usually light)
    return 'light';
  }

  /**
   * Checks whether a HEX color is light or dark using perceived-brightness
   * luminance (ITU-R BT.601) — not the true WCAG/W3C relative luminance
   * formula, despite the similar name; this simpler formula is what's
   * actually implemented in src/themes/ThemeDetector.ts.
   */
  isLightColor(hexColor) {
    const rgb = parseInt(hexColor.slice(1), 16);
    const r = (rgb >> 16) & 255;
    const g = (rgb >> 8) & 255;
    const b = rgb & 255;

    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    return luminance > 0.5; // If > 0.5, it's light
  }
}
```

---

## 🧩 Step 5: Adaptive Components

### Adaptive Heading

```javascript
// src/components/AdaptiveHeading.jsx

export function AdaptiveHeading({ level = 1, children, theme }) {
  const variant = theme.currentVariant; // 'light' or 'dark'
  const headingStyle = theme.definition.variants[variant].components.heading[`h${level}`];

  const Component = `h${level}`;

  return React.createElement(Component, {
    style: {
      ...headingStyle,
      margin: '0 0 1rem 0',
      lineHeight: '1.2',
    },
    children,
  });
}
```

### Adaptive Button

```javascript
// src/components/AdaptiveButton.jsx

export function AdaptiveButton({ children, variant = 'primary', theme, ...props }) {
  const currentVariant = theme.currentVariant;
  const buttonStyle = theme.definition.variants[currentVariant].components.button[variant];

  return (
    <button
      style={{
        background: buttonStyle.background,
        color: buttonStyle.color,
        padding: '0.75rem 1.5rem',
        borderRadius: '0.5rem',
        border: 'none',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s',
      }}
      onMouseEnter={(e) => {
        e.target.style.background = buttonStyle.hoverBackground;
      }}
      onMouseLeave={(e) => {
        e.target.style.background = buttonStyle.background;
      }}
      {...props}
    >
      {children}
    </button>
  );
}
```

### Adaptive List

```javascript
// src/components/AdaptiveList.jsx

export function AdaptiveList({ items, theme }) {
  const currentVariant = theme.currentVariant;
  const listStyle = theme.definition.variants[currentVariant].components.list;

  return (
    <ul
      style={{
        listStylePosition: 'inside',
        margin: '0',
        padding: '0',
      }}
    >
      {items.map((item, idx) => (
        <li
          key={idx}
          style={{
            color: listStyle.color,
            marginBottom: '0.75rem',
            fontSize: '1.125rem',
            lineHeight: '1.6',
            listStyleType: 'disc',
          }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
```

---

## 📝 Step 6: Using the Theme in Markdown

### Extended Syntax

```markdown
# Slide 1: Intro

Welcome to TechCorp!

{variant: light, background: white}

---

## Slide 2: Content on Dark Background

Important information:

- Point 1
- Point 2

{variant: dark, background: primary}

---

## Slide 3: Custom Background

More content

{variant: light, background: #CCCCCC, textColor: primary}
```

### Supported Metadata

| Metadata      | Values                                | Example                 |
| ------------- | ------------------------------------- | ----------------------- |
| `variant`     | `light` \| `dark`                     | `{variant: dark}`       |
| `background`  | HEX color or theme key                | `{background: primary}` |
| `textColor`   | HEX color or `primary` \| `secondary` | `{textColor: primary}`  |
| `layout`      | `center` \| `default`                 | `{layout: center}`      |
| `accentColor` | HEX color or key                      | `{accentColor: accent}` |

---

## 🔧 Step 7: Integrate into SlideCompiler

```javascript
// src/compiler/SlideCompiler.js (modified)

import { ThemeDetector } from './ThemeDetector';

export class SlideCompiler {
  constructor(themeDefinition) {
    this.themeDefinition = themeDefinition;
    this.themeDetector = new ThemeDetector();
  }

  parseSlide(content, idx) {
    const lines = content.split('\n');
    const blocks = [];
    let listItems = [];

    for (const line of lines) {
      if (line.startsWith('# ')) {
        if (listItems.length > 0) {
          blocks.push({ type: 'list', items: listItems });
          listItems = [];
        }
        blocks.push({ type: 'heading-1', content: line.slice(2).trim() });
      } else if (line.startsWith('- ')) {
        listItems.push(line.slice(2).trim());
      } else if (line.trim() && listItems.length > 0) {
        blocks.push({ type: 'list', items: listItems });
        listItems = [];
        blocks.push({ type: 'paragraph', content: line.trim() });
      }
    }

    if (listItems.length > 0) {
      blocks.push({ type: 'list', items: listItems });
    }

    const metadata = this.extractMetadata(content);

    // 🆕 Detect variant (light/dark)
    const variant = this.themeDetector.detectVariant({ metadata }, this.themeDefinition);

    return {
      id: idx,
      blocks,
      metadata,
      variant, // ← Added
    };
  }

  extractMetadata(content) {
    const match = content.match(/\{([^}]+)\}$/m);
    if (!match) return {};

    const metadata = {};
    match[1].split(',').forEach((pair) => {
      const [key, value] = pair.split(':').map((s) => s.trim());
      metadata[key] = value;
    });

    return metadata;
  }
}
```

---

## 🎯 Step 8: SlideRenderer with Custom Theme

```javascript
// src/components/Slide.jsx (modified)

export function SlideRenderer({ slide, themeDefinition }) {
  const variant = slide.variant; // 'light' or 'dark'
  const variantStyle = themeDefinition.variants[variant];
  const metadata = slide.metadata;

  const bgColor = metadata.background
    ? themeDefinition.brand[metadata.background] || metadata.background
    : variantStyle.background;

  return (
    <div
      style={{
        backgroundColor: bgColor,
        color: variantStyle.text.primary,
        minHeight: '100vh',
        padding: '4rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: metadata.layout === 'center' ? 'center' : 'flex-start',
      }}
    >
      {slide.blocks.map((block, idx) => {
        const componentStyle = variantStyle.components[block.type];

        switch (block.type) {
          case 'heading-1':
            return (
              <h1
                key={idx}
                style={{
                  ...componentStyle.h1,
                  margin: '0 0 1.5rem 0',
                }}
              >
                {block.content}
              </h1>
            );

          case 'heading-2':
            return (
              <h2
                key={idx}
                style={{
                  ...componentStyle.h2,
                  margin: '0 0 1rem 0',
                }}
              >
                {block.content}
              </h2>
            );

          case 'list':
            return (
              <ul
                key={idx}
                style={{
                  listStylePosition: 'inside',
                  marginBottom: '1.5rem',
                  padding: '0',
                }}
              >
                {block.items.map((item, i) => (
                  <li
                    key={i}
                    style={{
                      color: variantStyle.components.list.color,
                      marginBottom: '0.75rem',
                      fontSize: '1.125rem',
                      lineHeight: '1.8',
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            );

          case 'paragraph':
            return (
              <p
                key={idx}
                style={{
                  color: variantStyle.text.secondary,
                  fontSize: '1.125rem',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem',
                  margin: 0,
                }}
              >
                {block.content}
              </p>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
```

---

## 📋 Checklist: Creating Your Theme

- [ ] **Extract colors from PowerPoint** (light background, dark background, accents)
- [x] **Define variants** (light and dark) — `BrandTheme.variants.light/dark` in `src/themes/types.ts`
- [x] **Create the theme object** with colors — `DEFAULT_BRAND_THEME` in `src/themes/brandThemes.ts` (flat tokens, not per-component; see status note at the top of this doc)
- [x] **Implement ThemeDetector** to detect the variant — `src/themes/ThemeDetector.ts`
- [ ] **Update SlideCompiler** to include the variant in the result — not done on purpose; detection happens later, in `SlideRenderer`, to keep the compiler theme-agnostic
- [ ] **Create adaptive components** (Heading, Button, List) — not done; the existing generic `Button`/`Heading`/list-rendering already consume the resolved per-slide colors as-is, no per-component variant overrides yet
- [x] **Update SlideRenderer** to use the variant — `src/stage/SlideRenderer.tsx`
- [x] **Test with markdown** using metadata — `src/editor/defaultMarkup.ts` already exercises `{variant: light}` / `{background: primary}`
- [ ] **Iterate on colors** until they match the PowerPoint — only the placeholder `DEFAULT_BRAND_THEME` exists so far, not a brand matched to a real PowerPoint

---

## 🎨 Useful Tools

### Extracting Colors from an Image

- **Online ColorPicker**: https://www.colordot.it/
- **EyeDropper Chrome Extension**: Extension for picking colors from any site
- **Adobe Color Picker**: https://color.adobe.com/

### Converting Colors

```javascript
// RGB → HEX
const rgb = 'rgb(37, 99, 235)';
const hex =
  '#' +
  parseInt(
    rgb
      .match(/\d+/g)
      .map((x) => parseInt(x).toString(16).padStart(2, '0'))
      .join(''),
    16,
  ).toString(16);
```

### Testing Contrast

- **WebAIM Contrast Checker**: https://webaim.org/resources/contrastchecker/
- Make sure text and background stay legible together

---

## 📚 Full Example: Real PowerPoint

**Your PowerPoint has:**

- Logo: Blue #0066CC
- Accent: Green #00CC66
- Title background: Dark blue #003399
- Content background: White #FFFFFF
- Font: Arial

**Custom Theme:**

```javascript
export const mycompanyTheme = {
  name: 'MyCompany',
  brand: {
    primary: '#0066CC',
    accent: '#00CC66',
    dark: '#003399',
  },
  variants: {
    light: {
      background: '#FFFFFF',
      text: { primary: '#003399', secondary: '#666666' },
      components: {
        heading: {
          h1: { color: '#003399', fontSize: '3.5rem' },
          h2: { color: '#0066CC', fontSize: '2.5rem' },
        },
        button: {
          primary: { background: '#00CC66', color: '#FFFFFF' },
        },
      },
    },
    dark: {
      background: '#003399',
      text: { primary: '#FFFFFF', secondary: '#CCCCCC' },
      components: {
        heading: {
          h1: { color: '#FFFFFF', fontSize: '3.5rem' },
          h2: { color: '#00CC66', fontSize: '2.5rem' },
        },
        button: {
          primary: { background: '#00CC66', color: '#003399' },
        },
      },
    },
  },
};
```

---

## 🚀 Future Improvements

1. **CSS-in-JS**: Use styled-components or Emotion for theming
2. **CSS Variables**: Auto-generate --css-variables
3. **Dynamic themes**: Allow creation via UI
4. **Export**: Generate a color JSON for reuse
5. **Accessibility**: Automatically check contrast

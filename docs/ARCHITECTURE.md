# Full Architecture: Slide Editor + LLM Generator

The slide markup format used throughout this document is called **SlideMD**.

Every section below is marked **✅ Implemented** (exists and works in `src/`
today) or **🔮 Future** (a design proposal, not built yet — code samples in
those sections are illustrative, not real files).

## 🏗️ System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    COMPLETE APPLICATION                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────────────────────────────────────────┐ │
│  │  LLMSlideGenerator  🔮 Future (exists as a standalone │ │
│  │  file at the repo root, not wired into the app)       │ │
│  │  ├─ Receives briefing from the user                  │ │
│  │  ├─ Calls the Claude/OpenAI API                       │ │
│  │  ├─ Returns structured SlideMD                       │ │
│  │  └─ Validates the format                              │ │
│  └──────────────────────────────────────────────────────┘ │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐ │
│  │  SlideMD Content                                     │ │
│  │  (ready to process)                                  │ │
│  └──────────────────────────────────────────────────────┘ │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐ │
│  │  Editor  ✅ Implemented (src/editor/EditorPage.tsx)   │ │
│  │  ├─ SlideCompiler (parses SlideMD)                    │ │
│  │  ├─ ThemeDetector (light/dark, per slide)             │ │
│  │  ├─ SlideRenderer (renders with the brand theme)      │ │
│  │  └─ Real-time preview                                 │ │
│  └──────────────────────────────────────────────────────┘ │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐ │
│  │  Brand Theme  ✅ Implemented (flat token set)         │ │
│  │  ├─ Light variant (light background)                 │ │
│  │  ├─ Dark variant (dark background)                   │ │
│  │  └─ Per-component style overrides  🔮 Future          │ │
│  └──────────────────────────────────────────────────────┘ │
│                          ↓                                  │
│  ┌──────────────────────────────────────────────────────┐ │
│  │  Final Output                                        │ │
│  │  ├─ Visual presentation (HTML/React)  ✅              │ │
│  │  ├─ Fullscreen presentation mode  ✅                  │ │
│  │  ├─ PDF/PPTX export  🔮 Future                        │ │
│  │  └─ Share link  🔮 Future                             │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure ✅ Implemented (`src/`)

This reflects the current modularization described in `CONTRIBUTING.md` — a
single-page editor, no router. The "Not yet implemented" block at the bottom
is a suggested architecture vision for when the LLM generator and multi-page
generation get integrated (see `LLM Integrations` and `Data Flow` below).

```
slide-editor-project/
├── src/
│   ├── main.tsx                          # Entry point
│   ├── App.tsx                           # Root component (ThemeProvider + EditorPage)
│   │
│   ├── themes/
│   │   ├── themes.ts                     # Editor UI palettes (light/dark/corporate) — chrome only
│   │   ├── fonts.ts                      # Typography (Fraunces/Lato)
│   │   ├── ThemeContext.tsx              # ThemeProvider / useTheme (editor UI theme)
│   │   ├── GoogleFontsLoader.tsx
│   │   ├── brandThemes.ts                # DEFAULT_BRAND_THEME — slide *content* colors (light/dark variants)
│   │   └── ThemeDetector.ts              # Per-slide variant detection ({variant} metadata or background luminance)
│   │
│   ├── ui/
│   │   ├── Button.tsx, Heading.tsx       # Generic editor design system
│   │   └── icons.tsx                     # Inline SVG icons + TABLE_ICON_REGISTRY
│   │
│   ├── compiler/
│   │   ├── SlideCompiler.ts              # SlideMD parser → blocks/metadata
│   │   └── types.ts                      # Block/Slide/SlideMetadata types
│   │
│   ├── components/                       # Slide design system (COMPONENT_REGISTRY)
│   │   ├── Timeline.tsx
│   │   ├── ColumnTable.tsx
│   │   ├── SidebarColumns.tsx
│   │   └── registry.ts
│   │
│   ├── stage/
│   │   ├── constants.ts                  # 16:9 canvas dimensions (SLIDE_WIDTH etc.)
│   │   ├── SlideStage.tsx                # Scaled canvas with letterboxing
│   │   └── SlideRenderer.tsx             # Renders a single slide (blocks → JSX)
│   │
│   ├── presentation/
│   │   ├── fullscreen.ts                 # Cross-browser Fullscreen API compat
│   │   └── PresentationMode.tsx          # Fullscreen presentation mode
│   │
│   └── editor/
│       ├── EditorPage.tsx                # Editor + preview (textarea + panels)
│       └── defaultMarkup.ts              # Sample SlideMD loaded on startup
│
├── LLMSlideGenerator.jsx                  # 🔮 LLM content generator — sitting
│                                           # loose at the root, outside src/ and not
│                                           # wired up to the editor
│
│   ── 🔮 Not yet implemented (suggested architecture vision) ──
│   design/themes/    — multi-brand themes (mycompany.js, bank.js, startup.js)
│   services/         — claudeAPI.js, openaiAPI.js
│   pages/            — Generator.jsx, Editor.jsx, Viewer.jsx (requires React Router)
│
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

---

## 🔌 LLM Integrations 🔮 Future

Neither of these exists in the code yet — no `src/services/` directory, no
router, no persistence. `.claude/skills/llm-slide-generation/SKILL.md`
already defines the SlideMD contract these would need to produce; that part
is real and usable today by pasting LLM output into the editor by hand.

### 1. Claude API (Anthropic)

```javascript
// src/services/claudeAPI.js  — proposed, does not exist

export async function generateSlidesWithClaude(briefing, apiKey) {
  const SYSTEM_PROMPT = `You are an expert at creating slide presentations...`; // See .claude/skills/llm-slide-generation/SKILL.md

  const userPrompt = buildUserPrompt(briefing);

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userPrompt }],
    }),
  });

  if (!response.ok) throw new Error('Claude API error');

  const data = await response.json();
  return data.content[0].text;
}

function buildUserPrompt(briefing) {
  return `
    TITLE: ${briefing.title}
    TOPIC: ${briefing.topic}
    AUDIENCE: ${briefing.audience}
    LENGTH: ${briefing.duration} slides
    STYLE: ${briefing.style}
    TONES: ${briefing.tones}
    ${briefing.sections?.length ? `INCLUDE: ${briefing.sections.join(', ')}` : ''}

    Now generate the slide in SlideMD:
  `;
}
```

### 2. OpenAI API

```javascript
// src/services/openaiAPI.js  — proposed, does not exist

export async function generateSlidesWithOpenAI(briefing, apiKey) {
  const SYSTEM_PROMPT = `You are an expert at creating slide presentations...`;
  const userPrompt = buildUserPrompt(briefing);

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 4096,
    }),
  });

  if (!response.ok) throw new Error('OpenAI API error');

  const data = await response.json();
  return data.choices[0].message.content;
}
```

---

## 🔄 Data Flow

### Scenario 0: Today's actual flow ✅ Implemented

```
1. User opens the app
   ↓
2. EditorPage loads with DEFAULT_MARKUP preloaded (src/editor/defaultMarkup.ts)
   ↓
3. User edits the SlideMD directly in the textarea
   ↓
4. SlideCompiler re-parses on every keystroke (no debounce)
   ↓
5. SlideRenderer re-renders the current slide, auto-detecting its
   light/dark variant via ThemeDetector
   ↓
6. User clicks "Present" → PresentationMode (real Fullscreen API,
   keyboard navigation, auto-hiding controls overlay)
```

Nothing persists between sessions — closing the tab loses the content (see
"Limitations of the static version" in `../README.md`).

### Scenario 1: Generate a New Presentation 🔮 Future

```
1. User visits /generator
   ↓
2. Fills out the form (LLMSlideGenerator)
   - Title
   - Topic
   - Audience
   - Style
   - Sections
   ↓
3. Clicks "Generate Presentation"
   ↓
4. LLMSlideGenerator calls the API (Claude/OpenAI)
   ↓
5. API returns structured SlideMD
   ↓
6. System validates the format
   ↓
7. User sees a preview of the slides
   ↓
8. Clicks "Use Presentation"
   ↓
9. SlideMD is passed to the editor
   ↓
10. SlideCompiler processes it
   ↓
11. SlideRenderer detects light/dark per slide and renders it
   ↓
12. User sees the rendered presentation!
```

### Scenario 2: Edit an Existing (Saved) Presentation 🔮 Future

Same as Scenario 0, except step 2 loads from persisted storage and there's
an explicit save action — neither exists yet (no `localStorage`, no DB).

```
1. User loads a previous presentation (localStorage/DB)
   ↓
2. SlideMD shows up in the editor
   ↓
3. User edits directly in the textarea            ✅ this part already works
   ↓
4. Preview updates automatically                   ✅ this part already works
   ↓
5. User saves (localStorage or DB)
```

---

## 🎯 Full Usage Example

### App.tsx (Root Component) ✅ Implemented

Today there's no router or separate pages — it's a single editor with a
side-by-side preview. `App.tsx` just composes `ThemeProvider` around
`EditorPage`:

```tsx
import { FONT_BODY } from './themes/fonts.ts';
import { GoogleFontsLoader } from './themes/GoogleFontsLoader.tsx';
import { ThemeProvider } from './themes/ThemeContext.tsx';
import { EditorPage } from './editor/EditorPage.tsx';

export default function App() {
  return (
    <div style={{ fontFamily: FONT_BODY, fontWeight: 400, height: '100%' }}>
      <GoogleFontsLoader />
      <ThemeProvider initialTheme="light">
        <EditorPage />
      </ThemeProvider>
    </div>
  );
}
```

### Generator.jsx / Editor.jsx / Viewer.jsx (multi-page vision) 🔮 Future

Suggested shape for when `LLMSlideGenerator.jsx` gets integrated as a second
page, with React Router. Not implemented — no router dependency exists in
`package.json` today, and the real `EditorPage` (unlike the sketch below)
manages its own markup state internally rather than taking
`initialMarkdown`/`onMarkdownChange` props, so this would need adapting, not
copy-pasting.

```javascript
// pages/Generator.jsx — proposed

import React, { useState } from 'react';
import LLMSlideGenerator from '../components/LLMSlideGenerator';
import { useTheme } from '../design/ThemeContext';
import { useNavigate } from 'react-router-dom';

export default function GeneratorPage() {
  const theme = useTheme();
  const navigate = useNavigate();
  const [generatedMarkdown, setGeneratedMarkdown] = useState('');

  const handleSlidesGenerated = (markdown) => {
    setGeneratedMarkdown(markdown);
    localStorage.setItem('currentSlides', markdown);
    navigate('/editor');
  };

  return (
    <div style={{ minHeight: '100vh', padding: '2rem' }}>
      <LLMSlideGenerator onSlidesGenerated={handleSlidesGenerated} theme={theme} />
    </div>
  );
}
```

```javascript
// pages/Editor.jsx — proposed

import React, { useState, useEffect } from 'react';
import { EditorPage as SlideEditor } from '../editor/EditorPage'; // real component, would need a markup-as-prop variant
import { useTheme } from '../design/ThemeContext';

export default function EditorPageWrapper() {
  const theme = useTheme();
  const [markdown, setMarkdown] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('currentSlides');
    if (saved) setMarkdown(saved);
  }, []);

  const handleSave = () => {
    localStorage.setItem('currentSlides', markdown);
    alert('Presentation saved!');
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between' }}>
        <h1>Editing Presentation</h1>
        <button onClick={handleSave}>💾 Save</button>
      </div>
      <SlideEditor initialMarkdown={markdown} onMarkdownChange={setMarkdown} theme={theme} />
    </div>
  );
}
```

---

## 🚀 Deploy

### Static hosting ✅ Implemented (works today, no code changes needed)

The app has no server, database, or secret environment variable — it's
static HTML/CSS/JS. Any of these works out of the box (see `../README.md`):

```bash
# Vercel
npm i -g vercel && vercel

# Netlify
npm run build
npx netlify-cli deploy --prod --dir=dist

# GitHub Pages: build generates dist/, point Pages at it
npm run build
```

### LLM API keys 🔮 Future (tied to the unimplemented LLM Integrations above)

```bash
vercel env add VITE_CLAUDE_API_KEY
vercel env add VITE_OPENAI_API_KEY
```

```
# .env.local (Development)
VITE_CLAUDE_API_KEY=sk-ant-xxx...
VITE_OPENAI_API_KEY=sk-xxx...
```

---

## 📊 Detailed Data Flow (with LLM generation) 🔮 Future

Illustrates the intended end-to-end flow once the pieces above exist. Note
this sketch also predates the real `SlideRenderer`/`ThemeDetector` split —
in the actual implementation, variant detection happens inside
`SlideRenderer` at render time, not baked into the compiler's output as
`slide.variant`.

```javascript
// 1. INPUT: User Briefing
const briefing = {
  title: 'Digital Transformation',
  topic: 'How to implement AI in startups',
  audience: 'Investors',
  duration: 8,
  style: 'Corporate',
  sections: ['Problem', 'Solution', 'ROI'],
};

// 2. GENERATION: LLM creates the SlideMD
const markdown = await generateSlidesWithClaude(briefing, apiKey);
/*
# Digital Transformation

Welcome to the revolution...

{layout: center, variant: light}

---

## The Problem

...

{variant: light}

...
*/

// 3. PARSING: SlideCompiler processes it (real, src/compiler/SlideCompiler.ts)
const compiler = new SlideCompiler();
const slides = compiler.parseMarkup(markdown);
/*
[
  { id: 0, blocks: [{ type: 'heading-1', content: '...' }, ...], metadata: { layout: 'center', variant: 'light' } },
  ...
]
*/

// 4. DETECTION + 5. RENDERING happen together inside SlideRenderer (real):
// const variant = ThemeDetector.detectVariant(metadata, DEFAULT_BRAND_THEME.brand);
// const colors = { ...DEFAULT_BRAND_THEME.brand, ...DEFAULT_BRAND_THEME.variants[variant] };
```

---

## 🔐 Security 🔮 Future guidance (for when LLM Integrations get built)

### API Keys

```javascript
// ❌ NEVER do this:
const apiKey = 'sk-xxx...'; // In the code!

// ✅ ALWAYS use environment variables:
const apiKey = process.env.VITE_CLAUDE_API_KEY;
```

### Validation (proposed)

```javascript
function validateBriefing(briefing) {
  if (!briefing.title?.trim()) throw new Error('Title is required');
  if (!briefing.topic?.trim()) throw new Error('Topic is required');
  if (briefing.title.length > 200) throw new Error('Title is too long');
  if (briefing.duration < 3 || briefing.duration > 50) throw new Error('Invalid duration');
  return true;
}

function validatePresentation(markdown) {
  const slides = markdown.split('\n---\n');
  if (slides.length < 2) throw new Error('Too few slides');
  return true;
}
```

What's real today: the parser already handles malformed input gracefully —
if a `component:name` block's JSON fails to parse, `SlideCompiler` emits a
`component-error` block and `SlideRenderer` shows an inline error notice
instead of crashing (see `CONTRIBUTING.md`).

---

## 📈 Performance 🔮 Future ideas (none of this is implemented)

```javascript
// 1. Memoize components
const SlideRenderer = React.memo(({ slide }) => { ... });

// 2. Lazy-load slides
const SlideView = lazy(() => import('./SlideView'));

// 3. Virtual scrolling for many slides
import { FixedSizeList } from 'react-window';

// 4. Debounce the editor (today it re-parses on every keystroke)
const debounceMarkdownChange = debounce((value) => {
  validatePresentation(value);
}, 500);
```

---

## 🧪 Tests 🔮 Future (no test runner is configured)

`package.json` has no `vitest`/`jest` dependency and there are no test files
in the repo today. These are illustrative of what a future test suite could
cover:

```javascript
// __tests__/compiler.test.js
describe('SlideCompiler', () => {
  it('should parse headings', () => {
    const compiler = new SlideCompiler();
    const result = compiler.parseMarkup('# Test');
    expect(result[0].blocks[0].type).toBe('heading-1');
  });

  it('should extract metadata', () => {
    const compiler = new SlideCompiler();
    const result = compiler.parseMarkup('Test\n\n{variant: dark}');
    expect(result[0].metadata.variant).toBe('dark');
  });
});

// __tests__/theme-detector.test.js
describe('ThemeDetector', () => {
  it('should detect light color', () => {
    expect(ThemeDetector.isLightColor('#FFFFFF')).toBe(true);
  });

  it('should detect dark color', () => {
    expect(ThemeDetector.isLightColor('#000000')).toBe(false);
  });
});
```

---

## 📚 User Documentation

### Quick Start (today) ✅ Implemented

1. Open the app — a sample SlideMD deck is preloaded
2. Edit the SlideMD directly in the left-hand textarea
3. Watch the preview update on the right, live
4. Click "Present" for fullscreen presentation mode
5. Use arrow keys / space / Home / End / Esc to navigate

### Quick Start (generator flow) 🔮 Future

```markdown
1. Click "Generate Presentation"
2. Fill in:
   - **Title**: The main topic
   - **Topic**: Detailed description
   - **Audience**: Who will be watching
   - **Sections**: What should be included
3. Choose a style and tones
4. Click "Generate"
5. Preview the result
6. Edit if needed
7. Share!
```

### FAQ

```markdown
## How do I publish my presentation?

Today: deploy the whole app as a static site (see Deploy above) — there's
no per-presentation share link yet.

Planned: copy a shared link, download as PDF, export to PowerPoint.

## Can I edit it later?

Only within the same session — nothing persists between page loads yet
(see Data Flow / Scenario 2, future).

## Which LLM do you use?

Not wired in yet. `.claude/skills/llm-slide-generation/SKILL.md` defines the
SlideMD contract; today you'd run that skill and paste the result into the
editor by hand.
```

---

## 📋 Implementation Checklist

- [x] Folder structure created
- [ ] `LLMSlideGenerator.jsx` wired into the app (file exists at the repo root, unused)
- [x] Editor integrated (`EditorPage` + live preview)
- [x] `ThemeProvider` configured (editor UI theme)
- [x] Brand theme + `ThemeDetector` (slide content light/dark variants)
- [ ] Claude API integration
- [ ] OpenAI API integration
- [x] Basic format validation (malformed component JSON doesn't crash the app)
- [ ] Router (React Router) configured
- [ ] Multi-page flow (Generator, Editor, Viewer)
- [ ] `localStorage` persistence
- [ ] LLM API environment variables
- [ ] Automated tests
- [x] Documentation
- [ ] Deployed live somewhere (instructions are ready, not yet run)
- [ ] Monitoring

---

Any questions, revisit the docs:

- `src/editor/EditorPage.tsx` — Editor (see the full structure in `CONTRIBUTING.md`)
- `LLMSlideGenerator.jsx` — AI generator (not wired in, see above)
- `.claude/skills/llm-slide-generation/SKILL.md` — Instructions for the LLM
- `.claude/skills/slide-image-to-theme/SKILL.md` — Extract theme/component from a slide image
- `POWERPOINT_THEME_GUIDE.md` — Custom themes

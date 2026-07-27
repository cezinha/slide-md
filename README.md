# Slide Editor

A presentation editor with its own markup format, **SlideMD**, adaptive themes (light/dark),
and an extensible component system — all running 100% in the browser,
no backend required.

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Publish online (free, no backend)

### Option 1 — Vercel (recommended)

```bash
npm i -g vercel
vercel
```

Follow the prompts (accept the defaults). In ~1 minute you'll have a
public URL like `slide-editor-xyz.vercel.app`.

### Option 2 — Netlify

```bash
npm run build
npx netlify-cli deploy --prod --dir=dist
```

### Option 3 — GitHub Pages

1. `npm run build` generates the `dist/` folder
2. Configure the repository's GitHub Pages to serve from `dist/`
   (or use the official `actions/deploy-pages` action)

Any of these options works because the project has no server,
database, or secret environment variable — it's just static HTML/CSS/JS.

## What works with no extra configuration

- Editor with real-time preview
- Theme system (light/dark) with automatic contrast detection
- Component catalog (`timeline`, `columnTable`, `sidebarColumns`, ...)
- Fullscreen presentation mode with keyboard navigation
- PDF/PPTX export (runs in the user's own browser)

## Limitations of the static version

- **Nothing is saved between sessions.** If the person closes the tab, the
  content they wrote is lost — there's no "my saved projects". The next
  natural step here is to persist the markup in the browser's
  `localStorage` (works without a backend) and, later, offer accounts +
  cloud save (which does need a backend).
- **Exporting to Google Slides isn't possible here** — the Google API
  requires OAuth with credentials that can't live in browser-side code.
  That's phase 2 work, with a backend.
- **Importing `.pptx`** is technically possible to run in the browser (a
  `.pptx` is just a zip of XML), but with limited fidelity — you can
  recover text and basic structure, not the custom components.

## How to extend: adding a new component

See `docs/CONTRIBUTING.md`.

## More documentation

- `docs/ARCHITECTURE.md` — full architecture, what's implemented vs. planned
- `docs/VISUAL_ARCHITECTURE.md` — diagrams of the SlideMD parse → render flow
- `docs/BACKLOG.md` — what's shipped and what's next
- `docs/POWERPOINT_THEME_GUIDE.md` / `docs/PRACTICAL_INTEGRATION_GUIDE.md` — building a custom brand theme

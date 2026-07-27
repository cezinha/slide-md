# Backlog — Slide Editor

Log of what's already been delivered and what's still pending for the
project's next iterations.

---

## Persistence / Cloud

- [ ] **Save/open from Google Drive**
      Client-side OAuth via Google Identity Services (GIS), restricted to the
      `drive.file` scope (only accesses files created by the app itself —
      avoids Google's broad-scope review process). No backend.

- [ ] **Publish/version via GitHub**
      GitHub App with PKCE (public client, no exposed client secret). Allows
      saving as a versioned repository and, with GitHub Pages, publishing the
      presentation as a public link.

- [ ] **`localStorage` as a simple fallback**
      Local browser persistence, no login — solves "don't lose my work when
      I close the tab", but doesn't sync across devices.

---

## Export

- [ ] **Export to PDF**
      Pipeline: render each slide off-screen → capture as an image via
      `html2canvas` → assemble a PDF with `jsPDF` (one page per slide, 16:9).

- [ ] **Export to PPTX**
      Two fidelity levels, to be implemented in phases:

  - [ ] **Phase 1 — Rasterized (MVP).** Same image-capture pipeline as the
        PDF export, final assembly with `pptxgenjs` (one full-slide image per
        slide in the `.pptx`). 100% visually faithful, but nothing is editable
        once opened in PowerPoint — it's a photo of the slide.

  - [ ] **Phase 2 — Native text.** Standard blocks (`heading`, `paragraph`,
        `list`) become real editable text via `pptxSlide.addText(...)`,
        instead of being part of the image. Covers most of a typical slide's
        content with moderate effort.

  - [ ] **Phase 3 — Native components.** Each component in the catalog
        (`timeline`, `columnTable`, `sidebarColumns`) gets a sibling function
        `toPptx(pptxSlide, props, theme)` that draws the same content with
        native PowerPoint shapes (`addShape` for chevrons/rectangles,
        `addTable` for grids, `addText` for text) instead of an image. Since
        the props are already structured data (JSON), this is feasible —
        `pptxgenjs` natively supports chevron, ellipse, rectangle, and table
        shapes.

  - [ ] **Phase 4 — Extension contract.** Document `toPptx` in
        `CONTRIBUTING.md` as an optional part of the component contract:

    ```javascript
    const COMPONENT_REGISTRY = {
      timeline: {
        render: TimelineComponent, // screen / presentation
        toPptx: TimelineComponent.toPptx, // native PPTX (optional)
      },
    };
    ```

    If a third-party component doesn't implement `toPptx`, the exporter
    falls back to rasterized mode **only for that block** (degrades
    gracefully, doesn't break the export of the whole slide).

  **Limitations that remain even at Phase 3:**
  - Fonts (Fraunces/Lato) aren't embedded in the file — if whoever opens
    the `.pptx` doesn't have the fonts installed, PowerPoint substitutes
    another one. A format limitation, not an implementation one.
  - Components without `toPptx` always export as an image in that spot —
    there's no automatic generalization of "arbitrary React → PowerPoint
    shapes" without the component's author describing how.

- [ ] **Export to Google Slides**
      Requires a backend — the Slides API needs OAuth with credentials that
      can't live in the browser. Phase 2, once there's some server
      infrastructure.

- [ ] **Import `.pptx`**
      100% feasible client-side with `JSZip` (a `.pptx` is just a zip of XML)
      to extract text and basic structure (titles, paragraphs, bullets).
      Limited fidelity: doesn't reconstruct custom components (Timeline,
      ColumnTable, etc.) from an arbitrary PPTX.

---

## Product / Distribution

- [x] Project publishable as a static site (Vite + Vercel/Netlify/GitHub
      Pages) — zero backend needed for the editor to work. Delivered in
      `slide-editor-project/` (package.json, vite.config.js, index.html,
      src/main.jsx, src/App.jsx).
- [x] `CONTRIBUTING.md` documenting the extension contract
      (`COMPONENT_REGISTRY`, props, `theme`, `fillHeight` flag) so other
      people can add new components.
- [x] Break up the monolithic `App.jsx` into modules (`compiler/`,
      `components/`, `themes/`, `ui/`, `stage/`, `presentation/`,
      `editor/`). `src/App.jsx` now only composes `ThemeProvider` +
      `EditorPage`. `export/` is left for when the PDF/PPTX export below
      is implemented. See the full structure in `CONTRIBUTING.md`.

---

## Design System (already delivered — logged for completeness)

- [x] Own markup language (SlideMD) with a dedicated parser
      (`SlideCompiler`) and per-slide metadata (`{variant, layout, background}`)
- [x] Adaptive light/dark theme system with automatic per-slide variant
      detection (perceived-brightness luminance — `ThemeDetector` in
      `src/themes/ThemeDetector.ts`) and a brand-customizable palette
      (`src/themes/brandThemes.ts`), separate from the editor's own UI theme
      picker (`src/themes/themes.ts`, chrome only)
- [x] Extensible component catalog via `COMPONENT_REGISTRY`:
  - `timeline` — horizontal timeline with milestones and phases (chevron)
  - `columnTable` — column grid with icon + colored header + zebra-striped
    rows
  - `sidebarColumns` — full-bleed background panel (30% of the slide) +
    main content (70%), with proportional title and subtitles
- [x] Design system typography: Fraunces 600 (headings) / Lato 400 (body)
- [x] Slide always in a fixed 16:9 format (1280×720 canvas scaled via
      `SlideStage`), with black letterboxing filling the remaining area
- [x] Fullscreen presentation mode:
  - Real Fullscreen API (hides the browser UI), triggered synchronously
    on click to avoid browser blocking
  - Controls overlay that only appears on real mouse movement (distance
    threshold, avoids staying visible due to jitter)
  - Keyboard navigation (arrows, space, Home/End, Esc)
  - Synced with native fullscreen exit (F11, browser Esc)

---

## Related skills (already delivered)

- `llm-slide-generation` — instructions for an LLM to generate
  presentation content directly in SlideMD
- `slide-image-to-theme` — instructions for extracting a theme (palette,
  typography, components) from the image of a PowerPoint slide

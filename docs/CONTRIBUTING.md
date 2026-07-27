# Contributing

## Adding a new slide component

The component system lives in `src/components/`, registered in
`src/components/registry.js` (`COMPONENT_REGISTRY`). A component is used
in the markup like this:

````
```component:myComponentName
{ "prop1": "value", "prop2": [...] }
````

````

The block becomes `{ type: 'component', component: 'myComponentName', props: {...} }`
in the parser, and `SlideRenderer` looks up `myComponentName` in the
registry and renders `<Component {...props} theme={theme} />`.

### Step by step

1. **Write the React component** in `src/components/MyComponent.jsx` — it
   receives the props from the block's JSON, plus `theme` (the active
   theme's color object: `theme.colors.primary`,
   `theme.colors.text.secondary`, etc.).

   ```jsx
   export function MyComponent({ title, items = [], theme }) {
     return (
       <div style={{ color: theme.colors.text.primary }}>
         <h3>{title}</h3>
         {items.map((item, i) => <p key={i}>{item}</p>)}
       </div>
     );
   }
````

2. **Register it in the catalog** (`src/components/registry.js`):

   ```js
   import { MyComponent } from './MyComponent.jsx';

   export const COMPONENT_REGISTRY = {
     timeline: TimelineComponent,
     columnTable: ColumnTableComponent,
     sidebarColumns: SidebarColumnsComponent,
     myComponent: MyComponent, // ← new
   };
   ```

3. **Use it in the markup:**

   ````
   ```component:myComponent
   { "title": "Example", "items": ["a", "b", "c"] }
   ````

   ```

   ```

### Important rules

- **Always validate props with defaults** (`items = []`), because whoever
  writes the markup might forget fields.
- **Don't hardcode colors** beyond what's necessary — use `theme.colors.*`
  whenever possible, so the component adapts automatically between the
  light/dark themes.
- **If the component needs to fill the slide's entire height** (like
  `sidebarColumns`, which uses a full-bleed background panel), set:

  ```js
  MyComponent.fillHeight = true;
  ```

  This tells `SlideRenderer` to give the block's wrapper `flex: 1`.
  Components with `fillHeight` should be used alone on the slide (without
  an external `#` title before them), since they assume they control the
  entire space.

- **Malformed JSON must not crash the app.** The parser already handles
  this — if `JSON.parse` fails, the slide shows an error notice instead of
  crashing. You don't need to worry about this in the component itself.

### Testing

Open the editor, paste a `component:yourName` block into a slide, and
check the preview. Test it against all three themes (light/dark/corporate)
to make sure colors inherited from `theme` stay legible.

## Icons

Inline SVG icons used inside components live in their own mini-registry
(`TABLE_ICON_REGISTRY`, in `src/ui/icons.jsx`, currently used by
`columnTable`). If your component needs icons, follow the same pattern:
define the SVG as a function, register it by name, reference it by string
in the props JSON.

## Project structure

```
src/
  main.jsx                    — entry point
  App.jsx                     — top-level composition (ThemeProvider + EditorPage)
  themes/
    themes.js                 — palettes (light/dark/corporate)
    fonts.js                  — typography constants (Fraunces/Lato)
    ThemeContext.jsx           — ThemeProvider / useTheme
    GoogleFontsLoader.jsx
  ui/
    Button.jsx, Heading.jsx    — generic editor UI components
    icons.jsx                  — inline SVG icons + TABLE_ICON_REGISTRY
  compiler/
    SlideCompiler.js           — SlideMD parser → blocks/metadata
  components/
    Timeline.jsx, ColumnTable.jsx, SidebarColumns.jsx
    registry.js                 — COMPONENT_REGISTRY
  stage/
    constants.js                — 16:9 canvas dimensions (SLIDE_WIDTH etc.)
    SlideStage.jsx               — scaled canvas with letterboxing
    SlideRenderer.jsx            — renders a single slide (blocks → JSX)
  presentation/
    fullscreen.js                — cross-browser Fullscreen API compat
    PresentationMode.jsx         — fullscreen presentation mode
  editor/
    EditorPage.jsx                — editor + preview (textarea + panels)
    defaultMarkup.js              — sample markup loaded on startup
```

When export (PDF/PPTX, see `BACKLOG.md`) is implemented, `src/export/`
should be created following the same pattern.

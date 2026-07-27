import { FONT_BODY } from './themes/fonts.ts';
import { GoogleFontsLoader } from './themes/GoogleFontsLoader.tsx';
import { ThemeProvider } from './themes/ThemeContext.tsx';
import { EditorPage } from './editor/EditorPage.tsx';

// ============================================================================
// APP
// ============================================================================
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

// ============================================================================
// CUSTOM THEME EXAMPLES FOR REAL POWERPOINTS
// ============================================================================

// Example 1: Corporate PowerPoint (Bank)
// ============================================================================
export const bankTheme = {
  name: 'Bank Corporate',

  brand: {
    primary: '#003D7A',      // Dark blue (logo)
    accent: '#FFB81C',       // Yellow/Gold
    secondary: '#0055B8',    // Medium blue
    white: '#FFFFFF',
    darkbg: '#001F3F',
  },

  variants: {
    light: {
      background: '#FFFFFF',
      text: {
        primary: '#003D7A',
        secondary: '#555555',
        tertiary: '#999999',
      },
      components: {
        heading: {
          h1: { color: '#003D7A', fontSize: '3.5rem', fontWeight: 700 },
          h2: { color: '#003D7A', fontSize: '2.5rem', fontWeight: 700 },
          h3: { color: '#0055B8', fontSize: '1.875rem', fontWeight: 600 },
        },
        button: {
          primary: {
            background: '#FFB81C',
            color: '#003D7A',
            hover: '#FFC140',
            border: 'none',
          },
          secondary: {
            background: '#003D7A',
            color: '#FFFFFF',
            hover: '#001F3F',
            border: 'none',
          },
        },
        list: {
          color: '#555555',
          bulletColor: '#FFB81C',
          fontSize: '1.125rem',
        },
        card: {
          background: '#F0F4F8',
          border: '#CCCCCC',
          shadow: '0 2px 8px rgba(0,61,122,0.08)',
        },
        paragraph: {
          color: '#555555',
          fontSize: '1.125rem',
        },
      },
      accents: {
        border: '#003D7A',
        accent: '#FFB81C',
        line: '#0055B8',
      },
    },
    dark: {
      background: '#001F3F',
      text: {
        primary: '#FFFFFF',
        secondary: '#E0E0E0',
        tertiary: '#A0A0A0',
      },
      components: {
        heading: {
          h1: { color: '#FFFFFF', fontSize: '3.5rem', fontWeight: 700, textShadow: '0 2px 4px rgba(0,0,0,0.3)' },
          h2: { color: '#FFB81C', fontSize: '2.5rem', fontWeight: 700 },
          h3: { color: '#4DB8FF', fontSize: '1.875rem', fontWeight: 600 },
        },
        button: {
          primary: {
            background: '#FFB81C',
            color: '#001F3F',
            hover: '#FFC140',
            border: 'none',
          },
          secondary: {
            background: '#0055B8',
            color: '#FFFFFF',
            hover: '#0077DD',
            border: 'none',
          },
        },
        list: {
          color: '#E0E0E0',
          bulletColor: '#FFB81C',
          fontSize: '1.125rem',
        },
        card: {
          background: '#003D7A',
          border: '#0055B8',
          shadow: '0 4px 12px rgba(0,0,0,0.4)',
        },
        paragraph: {
          color: '#E0E0E0',
          fontSize: '1.125rem',
        },
      },
      accents: {
        border: '#0055B8',
        accent: '#FFB81C',
        line: '#4DB8FF',
      },
    },
  },
};

// Example 2: Tech Startup PowerPoint
// ============================================================================
export const startupTheme = {
  name: 'Tech Startup',

  brand: {
    primary: '#7C3AED',      // Purple (logo)
    accent: '#06B6D4',       // Cyan (accent)
    secondary: '#EC4899',    // Pink
    white: '#FFFFFF',
    darkbg: '#18181B',
  },

  variants: {
    light: {
      background: '#FFFFFF',
      text: {
        primary: '#18181B',
        secondary: '#52525B',
        tertiary: '#A1A1AA',
      },
      components: {
        heading: {
          h1: { color: '#7C3AED', fontSize: '3.5rem', fontWeight: 800 },
          h2: { color: '#7C3AED', fontSize: '2.5rem', fontWeight: 700 },
          h3: { color: '#06B6D4', fontSize: '1.875rem', fontWeight: 700 },
        },
        button: {
          primary: {
            background: '#7C3AED',
            color: '#FFFFFF',
            hover: '#6D28D9',
            border: 'none',
          },
          secondary: {
            background: '#06B6D4',
            color: '#FFFFFF',
            hover: '#0891B2',
            border: 'none',
          },
        },
        list: {
          color: '#52525B',
          bulletColor: '#06B6D4',
          fontSize: '1.125rem',
        },
        card: {
          background: '#F4F4F5',
          border: '#E4E4E7',
          shadow: '0 1px 3px rgba(124,58,237,0.1)',
        },
        paragraph: {
          color: '#52525B',
          fontSize: '1.125rem',
        },
      },
      accents: {
        border: '#7C3AED',
        accent: '#06B6D4',
        line: '#EC4899',
      },
    },
    dark: {
      background: '#18181B',
      text: {
        primary: '#FAFAFA',
        secondary: '#D4D4D8',
        tertiary: '#71717A',
      },
      components: {
        heading: {
          h1: { color: '#FAFAFA', fontSize: '3.5rem', fontWeight: 800, textShadow: '0 2px 8px rgba(124,58,237,0.3)' },
          h2: { color: '#06B6D4', fontSize: '2.5rem', fontWeight: 700 },
          h3: { color: '#EC4899', fontSize: '1.875rem', fontWeight: 700 },
        },
        button: {
          primary: {
            background: '#7C3AED',
            color: '#FAFAFA',
            hover: '#A78BFA',
            border: 'none',
          },
          secondary: {
            background: '#06B6D4',
            color: '#18181B',
            hover: '#67E8F9',
            border: 'none',
          },
        },
        list: {
          color: '#D4D4D8',
          bulletColor: '#06B6D4',
          fontSize: '1.125rem',
        },
        card: {
          background: '#27272A',
          border: '#3F3F46',
          shadow: '0 4px 12px rgba(124,58,237,0.2)',
        },
        paragraph: {
          color: '#D4D4D8',
          fontSize: '1.125rem',
        },
      },
      accents: {
        border: '#3F3F46',
        accent: '#06B6D4',
        line: '#EC4899',
      },
    },
  },
};

// Example 3: Government/Institutional PowerPoint
// ============================================================================
export const governmentTheme = {
  name: 'Government Institutional',

  brand: {
    primary: '#0D47A1',      // Navy blue
    accent: '#F57C00',       // Deep orange
    secondary: '#1565C0',    // Medium blue
    white: '#FFFFFF',
    darkbg: '#0A2540',
  },

  variants: {
    light: {
      background: '#FFFFFF',
      text: {
        primary: '#0D47A1',
        secondary: '#424242',
        tertiary: '#757575',
      },
      components: {
        heading: {
          h1: { color: '#0D47A1', fontSize: '3.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' },
          h2: { color: '#0D47A1', fontSize: '2.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' },
          h3: { color: '#F57C00', fontSize: '1.875rem', fontWeight: 600 },
        },
        button: {
          primary: {
            background: '#F57C00',
            color: '#FFFFFF',
            hover: '#E65100',
            border: 'none',
          },
          secondary: {
            background: '#0D47A1',
            color: '#FFFFFF',
            hover: '#0A2540',
            border: 'none',
          },
        },
        list: {
          color: '#424242',
          bulletColor: '#F57C00',
          fontSize: '1.125rem',
        },
        card: {
          background: '#F5F5F5',
          border: '#BDBDBD',
          shadow: '0 2px 6px rgba(13,71,161,0.12)',
        },
        paragraph: {
          color: '#424242',
          fontSize: '1.125rem',
          lineHeight: '1.8',
        },
      },
      accents: {
        border: '#0D47A1',
        accent: '#F57C00',
        line: '#1565C0',
      },
    },
    dark: {
      background: '#0A2540',
      text: {
        primary: '#FFFFFF',
        secondary: '#E0E0E0',
        tertiary: '#BDBDBD',
      },
      components: {
        heading: {
          h1: { color: '#FFFFFF', fontSize: '3.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' },
          h2: { color: '#F57C00', fontSize: '2.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' },
          h3: { color: '#4FC3F7', fontSize: '1.875rem', fontWeight: 600 },
        },
        button: {
          primary: {
            background: '#F57C00',
            color: '#0A2540',
            hover: '#FFB74D',
            border: 'none',
          },
          secondary: {
            background: '#1565C0',
            color: '#FFFFFF',
            hover: '#1976D2',
            border: 'none',
          },
        },
        list: {
          color: '#E0E0E0',
          bulletColor: '#F57C00',
          fontSize: '1.125rem',
        },
        card: {
          background: '#0D47A1',
          border: '#1565C0',
          shadow: '0 4px 10px rgba(0,0,0,0.3)',
        },
        paragraph: {
          color: '#E0E0E0',
          fontSize: '1.125rem',
          lineHeight: '1.8',
        },
      },
      accents: {
        border: '#1565C0',
        accent: '#F57C00',
        line: '#4FC3F7',
      },
    },
  },
};

// Example 4: Healthcare PowerPoint
// ============================================================================
export const healthcareTheme = {
  name: 'Healthcare Professional',

  brand: {
    primary: '#00695C',      // Dark green (health)
    accent: '#E91E63',       // Pink/red (alert)
    secondary: '#0097A7',    // Cyan blue
    white: '#FFFFFF',
    darkbg: '#004D40',
  },

  variants: {
    light: {
      background: '#FFFFFF',
      text: {
        primary: '#00695C',
        secondary: '#4A4A4A',
        tertiary: '#9E9E9E',
      },
      components: {
        heading: {
          h1: { color: '#00695C', fontSize: '3.5rem', fontWeight: 700 },
          h2: { color: '#00695C', fontSize: '2.5rem', fontWeight: 700 },
          h3: { color: '#0097A7', fontSize: '1.875rem', fontWeight: 600 },
        },
        button: {
          primary: {
            background: '#E91E63',
            color: '#FFFFFF',
            hover: '#C2185B',
            border: 'none',
          },
          secondary: {
            background: '#00695C',
            color: '#FFFFFF',
            hover: '#004D40',
            border: 'none',
          },
        },
        list: {
          color: '#4A4A4A',
          bulletColor: '#0097A7',
          fontSize: '1.125rem',
        },
        card: {
          background: '#F0F7F6',
          border: '#B2DFDB',
          shadow: '0 2px 8px rgba(0,105,92,0.1)',
        },
        paragraph: {
          color: '#4A4A4A',
          fontSize: '1.125rem',
        },
      },
      accents: {
        border: '#00695C',
        accent: '#E91E63',
        line: '#0097A7',
      },
    },
    dark: {
      background: '#004D40',
      text: {
        primary: '#FFFFFF',
        secondary: '#E0E0E0',
        tertiary: '#A0A0A0',
      },
      components: {
        heading: {
          h1: { color: '#FFFFFF', fontSize: '3.5rem', fontWeight: 700 },
          h2: { color: '#4FC3F7', fontSize: '2.5rem', fontWeight: 700 },
          h3: { color: '#E91E63', fontSize: '1.875rem', fontWeight: 600 },
        },
        button: {
          primary: {
            background: '#E91E63',
            color: '#004D40',
            hover: '#F06292',
            border: 'none',
          },
          secondary: {
            background: '#0097A7',
            color: '#FFFFFF',
            hover: '#00BCD4',
            border: 'none',
          },
        },
        list: {
          color: '#E0E0E0',
          bulletColor: '#4FC3F7',
          fontSize: '1.125rem',
        },
        card: {
          background: '#00695C',
          border: '#0097A7',
          shadow: '0 4px 12px rgba(0,0,0,0.4)',
        },
        paragraph: {
          color: '#E0E0E0',
          fontSize: '1.125rem',
        },
      },
      accents: {
        border: '#0097A7',
        accent: '#E91E63',
        line: '#4FC3F7',
      },
    },
  },
};

// Example 5: Education PowerPoint
// ============================================================================
export const educationTheme = {
  name: 'Educational Institution',

  brand: {
    primary: '#1B5E20',      // Education green
    accent: '#FDD835',       // Vibrant yellow
    secondary: '#558B2F',    // Medium green
    white: '#FFFFFF',
    darkbg: '#1B3A1B',
  },

  variants: {
    light: {
      background: '#FFFFFF',
      text: {
        primary: '#1B5E20',
        secondary: '#33691E',
        tertiary: '#827717',
      },
      components: {
        heading: {
          h1: { color: '#1B5E20', fontSize: '3.5rem', fontWeight: 700 },
          h2: { color: '#1B5E20', fontSize: '2.5rem', fontWeight: 700 },
          h3: { color: '#558B2F', fontSize: '1.875rem', fontWeight: 600 },
        },
        button: {
          primary: {
            background: '#FDD835',
            color: '#1B5E20',
            hover: '#FBC02D',
            border: 'none',
          },
          secondary: {
            background: '#1B5E20',
            color: '#FFFFFF',
            hover: '#1B3A1B',
            border: 'none',
          },
        },
        list: {
          color: '#33691E',
          bulletColor: '#FDD835',
          fontSize: '1.125rem',
        },
        card: {
          background: '#F1F8E9',
          border: '#DCEDC8',
          shadow: '0 2px 8px rgba(27,94,32,0.1)',
        },
        paragraph: {
          color: '#33691E',
          fontSize: '1.125rem',
        },
      },
      accents: {
        border: '#1B5E20',
        accent: '#FDD835',
        line: '#558B2F',
      },
    },
    dark: {
      background: '#1B3A1B',
      text: {
        primary: '#FFFFFF',
        secondary: '#E8F5E9',
        tertiary: '#C8E6C9',
      },
      components: {
        heading: {
          h1: { color: '#FFFFFF', fontSize: '3.5rem', fontWeight: 700 },
          h2: { color: '#FDD835', fontSize: '2.5rem', fontWeight: 700 },
          h3: { color: '#81C784', fontSize: '1.875rem', fontWeight: 600 },
        },
        button: {
          primary: {
            background: '#FDD835',
            color: '#1B3A1B',
            hover: '#FEE082',
            border: 'none',
          },
          secondary: {
            background: '#558B2F',
            color: '#FFFFFF',
            hover: '#7CB342',
            border: 'none',
          },
        },
        list: {
          color: '#E8F5E9',
          bulletColor: '#FDD835',
          fontSize: '1.125rem',
        },
        card: {
          background: '#1B5E20',
          border: '#558B2F',
          shadow: '0 4px 12px rgba(0,0,0,0.3)',
        },
        paragraph: {
          color: '#E8F5E9',
          fontSize: '1.125rem',
        },
      },
      accents: {
        border: '#558B2F',
        accent: '#FDD835',
        line: '#81C784',
      },
    },
  },
};

// ============================================================================
// HOW TO USE
// ============================================================================

/*
1. Pick the theme that most resembles your PowerPoint:
   - bankTheme: For financial companies
   - startupTheme: For tech/startups
   - governmentTheme: For government/institutions
   - healthcareTheme: For healthcare
   - educationTheme: For education

2. If none fit, customize by copying the structure:

   export const myCustomTheme = {
     name: 'My Company',
     brand: {
       primary: '#...', // Main color (logo)
       accent: '#...',  // Accent color
       // ... add more colors
     },
     variants: {
       light: { /* styles for light background */ },
       dark: { /* styles for dark background */ },
     },
   };

3. Use it in your SlideEditor:

   import { techCorpTheme } from './themes/techcorp';
   // or
   import { bankTheme } from './themes/bank';

4. In the markdown, use:

   {variant: light}  // Forces the light variant
   {variant: dark}   // Forces the dark variant
   {background: primary}  // Uses the brand's primary color

*/

export const RESOURCE_CREDITS = [
  {
    id: 'res-react',
    title: 'React 19 & React Router v7 Documentation',
    category: 'Framework & Routing',
    url: 'https://react.dev/',
    notes:
      'Used for Hooks (useState, useEffect, useContext, useRef, useReducer, useCallback, useMemo), Portals, Suspense, lazy loading, forwardRef, and client routing.',
  },
  {
    id: 'res-tailwind-vite',
    title: 'Vite & Tailwind CSS v4',
    category: 'Build & Styling',
    url: 'https://tailwindcss.com/',
    notes:
      'SPA bundling with GitHub Pages base path configuration alongside Tailwind utility styling, Sass variables, CSS Modules, and theme tokens.',
  },
  {
    id: 'res-github-api',
    title: 'GitHub REST API (@BluPizarra)',
    category: 'Live Data Source',
    url: 'https://api.github.com/users/BluPizarra/repos',
    notes:
      'Provides live repository descriptions, primary languages, star counts, and update timestamps for the Projects Showcase.',
  },
  {
    id: 'res-wcag',
    title: 'W3C WCAG 2.2 & MDN Web Docs',
    category: 'Accessibility & Standards',
    url: 'https://www.w3.org/TR/WCAG22/',
    notes:
      'Referenced for semantic HTML landmarks, AA color contrast verification across Light/Dark themes, focus trapping, and keyboard accessibility.',
  },
  {
    id: 'res-fonts',
    title: 'Google Fonts (Archivo, Source Sans 3, JetBrains Mono)',
    category: 'Typography',
    url: 'https://fonts.google.com/',
    notes:
      'Paired architectural headings (Archivo), editorial body text (Source Sans 3), and technical model/code tags (JetBrains Mono).',
  },
  {
    id: 'res-hardware',
    title: 'Manufacturer Hardware Specifications',
    category: 'Gear References',
    url: 'https://psref.lenovo.com/',
    notes:
      'Clean product photos and technical specs referenced from Lenovo PSREF, Apple Support & Store PH, KOORUI, AULA, Fantech PH, and UGREEN.',
  },
];

export const AI_ATTRIBUTION = {
  tool: 'Google Antigravity CLI (Gemini) & Gemini Web',
  purpose:
    'Assisted with React component scaffolding, monochrome light/dark theme tokens, accessibility contrast verification, and GitHub Pages / Vercel deployment.',
  repositoryUrl:
    'https://github.com/BluPizarra/MOBPROG-PERSONAL-PROFILE/tree/customize_my_website',
  chatLinks: [
    {
      label: 'AI Chat Link 1 (Architecture & React Hooks)',
      url: 'https://share.gemini.google/92glLV9hf9p4',
    },
    {
      label: 'AI Chat Link 2 (Debugging & Monochrome Styling)',
      url: 'https://share.gemini.google/DFaa9bBcQNOL',
    },
  ],
  promptSummary:
    'Build a multi-page React + Vite + Tailwind CSS developer portfolio SPA on branch customize_my_website of MOBPROG-PERSONAL-PROFILE using a monochrome black-and-white color scheme, side navigation with direct email link, lower-right utility dock (Back to Top above FAQ Ask Bot), clean gear imagery, 6 PDF research papers, 18 certificate previews with LinkedIn Visit links, picture gallery, and survey guestbook.',
};

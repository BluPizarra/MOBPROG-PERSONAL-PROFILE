# MOBPROG Personal Profile

[![React](https://img.shields.io/badge/React-19-404258?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-474E68?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-50577A?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Sass](https://img.shields.io/badge/Sass-1.89-6B728E?style=for-the-badge&logo=sass&logoColor=white)](https://sass-lang.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-404258?style=for-the-badge)](https://opensource.org/licenses/MIT)

> **Multi-page personal developer portfolio for Bludylan Cyrus Pizarra (`@BluPizarra`), built with React 19, Vite, Tailwind CSS, Sass, and React Router.**

## Overview

A responsive multi-page developer portfolio SPA featuring a desktop side navigation rail with direct `mailto:` contact, a compact icon-only mobile menu trigger, persistent monochrome Light/Dark mode switching, dynamic GitHub contribution and repository sync, seven downloadable academic research papers, eighteen verified certifications with preview cards and LinkedIn verification links, a clean eight-item hardware gear showcase, interactive visual gallery, session-only survey guestbook, validated email composer, and a lower-right Back to Top + FAQ Ask Bot dock.

## Features

- **Multi-Page Side Navigation**: Dedicated routes for Overview, Gear, Gallery, Research, Projects, Stack, Certifications, Experience, Guestbook, Contact, and Credits, paired with an icon-only mobile drawer toggle and direct email link in the lower rail.
- **Monochrome Light & Dark Mode**: High-contrast black-and-white theme backed by `ThemeContext` (`useReducer`), `useEffect`, and `localStorage`.
- **Live GitHub Integration**: Fetches public repository metadata and live contribution history for `@BluPizarra` with loading, error, fallback, search (`useMemo`), and transition filtering (`useTransition`).
- **Research & Certifications**: Seven academic research papers with full PDF viewers and findings modals, plus eighteen verified credentials from Microsoft Learn, LinkedIn Learning, DataCamp, and The Linux Foundation with preview certificates and direct Visit links.
- **Interactive Modules**: Portal-based lightbox `PictureGallery`, session-only `GuestbookSurvey`, lazy-loaded `ContactForm` (`React.lazy` + `Suspense`), and lower-right `FaqAskBot` drawer.

## Local Development

```bash
npm install
npm run dev
```

## Lint & Build

```bash
npm run lint
npm run build
```

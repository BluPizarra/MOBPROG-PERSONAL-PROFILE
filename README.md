# MOBPROG Personal Profile

[![React](https://img.shields.io/badge/React-19-404258?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-474E68?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-50577A?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Sass](https://img.shields.io/badge/Sass-1.89-6B728E?style=for-the-badge&logo=sass&logoColor=white)](https://sass-lang.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-404258?style=for-the-badge)](https://opensource.org/licenses/MIT)

> **Single-page personal developer portfolio for Bludylan Cyrus Pizarra (`@BluPizarra`), built with React 19, Vite, Tailwind CSS, and Sass.**

## Overview

A responsive developer portfolio SPA featuring a fixed desktop side navigation bar and mobile drawer menu, persistent Light/Dark mode switching, live GitHub repository synchronization, six academic research paper abstracts, verified technical certifications, clean hardware gear showcase, interactive visual gallery, session-only survey guestbook, validated contact form, and a right-side FAQ Ask Bot.

## Features

- **Responsive Side Navigation**: Fixed left rail on desktop and compact top bar with accessible slide-out drawer on mobile and tablet breakpoints.
- **Persistent Theme State**: Light and Dark mode backed by `ThemeContext` (`useReducer`), `useEffect`, and `localStorage`, built around the Cool Slate palette (`#2C3E50`, `#34495E`, `#7F8C8D`, `#BDC3C7`, `#ECF0F1`).
- **Live GitHub Integration**: Fetches public repository data from `api.github.com/users/BluPizarra/repos` with loading, error, fallback, search (`useMemo`), and transition filtering (`useTransition`).
- **Research & Credentials**: Six academic research papers with full abstract modals and verified certifications from LinkedIn Learning, DataCamp, and The Linux Foundation.
- **Interactive Modules**: Portal-based lightbox `PictureGallery`, session-only `GuestbookSurvey`, lazy-loaded `ContactForm` (`React.lazy` + `Suspense`), and right-side `FaqAskBot` accordion drawer.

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

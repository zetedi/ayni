# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Ayni Sanctuary is a React/TypeScript single-page application for a retreat center in Peru's Sacred Valley. The app showcases accommodations, experiences, and spiritual offerings with multi-language support (English, Spanish, Quechua).

## Development Commands

```bash
# Install dependencies
npm install

# Run development server (port 3000)
npm run dev

# Build for production
npm build

# Preview production build
npm run preview
```

## Environment Setup

The app requires a Gemini API key in `.env.local`:
```
GEMINI_API_KEY=your_api_key_here
```

The Vite config exposes this as `process.env.GEMINI_API_KEY` and `process.env.API_KEY` to the client.

## Deployment

The project deploys to Firebase Hosting. The `dist` directory is the build output configured in `firebase.json`. Deploy target is `ayni-sanctuary` project.

## Architecture & Key Patterns

### Routing Structure
Uses HashRouter (not BrowserRouter) with the following routes in App.tsx:
- `/` - Home
- `/stay` - Accommodations
- `/profile` - Profile page
- `/shop` - Gift shop
- `/experience` - Events and activities
- `/temple` - Spiritual offerings
- `/food` - Dining information

### Internationalization (i18n)
The app implements a custom translation system:
- **LanguageContext** (`context/LanguageContext.tsx`) provides `t(section, key)` function
- **TRANSLATIONS** object in `constants.ts` contains all text content
- Supports three languages via `Language` enum: EN, ES, QU
- Translation keys use dot notation for nesting (e.g., `t('hero', 'title')`)
- The `t()` function splits keys by dots to traverse nested objects

### Constants & Data
`constants.ts` is a large file (~33KB) containing:
- `TRANSLATIONS` object with all UI text in three languages
- `VALUES_LIST` array of core values with emoji icons
- All static content structured by page/section

### Styling Approach
- Tailwind CSS loaded via CDN in `index.html`
- Custom color palette: honey, shadow, turf, oxblood, chartreuse
- Custom font: "Antic Didone" serif font from Google Fonts
- Tailwind config embedded in `index.html` script tag

### Import Paths
TypeScript path alias `@/*` maps to project root (configured in `tsconfig.json` and `vite.config.ts`).

### Component Structure
- **Minimal component files**: Only `Navbar.tsx` and `Footer.tsx` in `components/`
- **Page components**: All pages are in `pages/` directory
- Most pages are self-contained with inline logic and content rendering

## Technical Notes

- Uses ES modules with import maps in `index.html` for CDN-based dependencies
- React 19.2.3 with experimental decorators enabled
- JSX transform uses `react-jsx` (no need to import React in files)
- Vite server runs on port 3000, host `0.0.0.0`
- TypeScript in strict mode with `noEmit: true` (build handled by Vite)

## Common Tasks

**Adding new translations**: Update the `TRANSLATIONS` object in `constants.ts` for all three languages (EN, ES, QU).

**Creating new pages**: Add page component in `pages/`, import in `App.tsx`, and add route to the `<Routes>` block.

**Modifying colors**: Update Tailwind config in `index.html` (inline script) or use existing palette: honey, shadow, turf, oxblood, chartreuse.

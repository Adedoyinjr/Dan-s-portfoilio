# Medical Portfolio (React + Vite)

Single-page portfolio for a medical professional, built with React (JSX) and CSS Modules. Design tokens live in `src/styles/tokens.css` for easy theming; content is separated in `src/content.js` for quick edits without touching components.

## Run locally

- Install deps: `npm install`
- Start dev server: `npm run dev` (visit the URL printed in the terminal)
- Production build: `npm run build` -> outputs to `dist/`

## Structure

- `src/content.js` — all copy, stats, links (edit here first).
- `src/styles/tokens.css` — color, type, spacing tokens.
- `src/styles/global.css` — resets + shared primitives.
- `src/components/` — section components with small CSS modules.
- `src/App.jsx` — page composition and section order.

## Updating content safely

1) Edit `src/content.js` (names, stats, cases, research, testimonials, contact links).  
2) Swap hero image URL with an optimized, royalty-free portrait.  
3) Update `contact.formspree` with your real Formspree endpoint or switch the `Contact` CTA to mailto only.  

## Accessibility & compliance notes

- All sections use semantic headings and high-contrast buttons.  
- Testimonials and cases are de-identified; avoid adding PHI to content.  
- Animations are minimal; add `prefers-reduced-motion` rules if you expand motion later.  

## Design system quick tweaks

- Colors: adjust in `tokens.css` (`--color-primary`, `--color-accent`, etc.).  
- Fonts: update the Google Fonts import at the top of `global.css`.  
- Radius/shadow: tune `--radius-*` and `--shadow-*` tokens to change the feel (clinical vs. friendly).  

## Deployment

Deploy the `dist/` folder to Netlify/Vercel/GitHub Pages. No backend is required; form posts go to Formspree.

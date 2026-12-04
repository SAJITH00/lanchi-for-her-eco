# PERFORMANCE_BASELINE.md

## Environment
- Project: `lanchi-for-her` (React 19, Vite 6.x)
- Location: `C:\Users\sajit\OneDrive\Desktop\lanchi web` (OneDrive-synced)
- Frameworks: React Router (HashRouter), GSAP + ScrollTrigger, Tailwind CSS via CDN (index.html)

## Tooling measurements (what was measured)
### Dev server startup time
- `npm run dev`: Vite ready in **651 ms**

### Production build time
- `npm run build`: built in **5.41 s**

### Bundle / asset sizes (from Vite build output)
- `dist/assets/index-BSo_8KD7.js`: **507,207 bytes** (~507 KB)
- `dist/assets/index-BIKjB5tg.css`: **9,092 bytes** (~9 KB)
- Local image assets emitted:
  - `dist/assets/mkdlanchi-CwUIJglZ.jpg`: **161,617 bytes**
  - `dist/assets/lanchibuilding-1eSzd3gn.jpg`: **271,002 bytes**
  - `dist/assets/lanchilogo-D4v4f2_D.jpeg`: **25,082 bytes**

## Key code findings (baseline)
### Routing / entry / bundles
- `src/main.jsx` uses `React.StrictMode`.
- `src/App.jsx` imports all route pages eagerly:
  - `HomePage`, `ProductPage`, `CategoryPage`, `ModelsPage`, `CartPage`, `WishlistPage`, `ContactPage`, `LoginPage`
  - `IntroScreen` is always rendered at app root.

### Tailwind setup
- `index.html` loads Tailwind via CDN: `https://cdn.tailwindcss.com`.
- Inline `tailwind.config` is provided in `index.html`.

### Fonts / external CSS overhead
- `index.html` loads multiple Google Fonts families (Cormorant Garamond, DM Sans, Playfair Display) plus Material Symbols.
- `index.html` loads Font Awesome CSS.

### GSAP + ScrollTrigger usage patterns
- `src/pages/HomePage.jsx`
  - `ScrollTrigger.refresh()` called once inside GSAP context.
  - Multiple `gsap.fromTo(...)` scroll-triggered animations using element class selectors.
  - Infinite float: `gsap.to('.hero-image', { repeat: -1, yoyo: true, duration: 3 })` (no viewport pause logic observed).
- `src/pages/CategoryPage.jsx`
  - ScrollTrigger used per-product card via `cards.forEach(...)` and builds timelines for each card.
  - Cleanup uses `ctx.revert()`.
- `src/components/IntroScreen.jsx`
  - Intro shown only on first visit via localStorage key.
  - Prefers reduced motion handled.

## Image / asset usage findings (baseline)
- Homepage uses many remote images from `lh3.googleusercontent.com` via product/category data.
- Category page includes additional remote Unsplash images.
- Images have `loading="lazy"` in several grid cards but **hero image lacks explicit lazy loading**.
- No observed `width`/`height` attributes on `<img>` in sampled components (potential CLS risk).

## External requests (baseline, expected to affect performance)
- Google Fonts CSS (multiple families)
- Material Symbols CSS
- Font Awesome CSS
- Multiple remote images (Googleusercontent + Unsplash)

## Browser console / Lighthouse
- Not run in this baseline due to tooling limits in this environment.
- No console log capture performed.

## OneDrive / file-watching impact
- Project is located under OneDrive desktop.
- This can increase Vite dev file-watching latency; no direct measurement of watcher delay was captured here.

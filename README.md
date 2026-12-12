# Gypsea Cafe — Escape the usual

Website for **Gypsea Cafe**, Airoli, Navi Mumbai — a laid-back neighbourhood café serving
Indo-Chinese, continental, American and street-food favourites.

## Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- Motion (animations) + Lenis (smooth scroll)
- React Router (hash routing)

## Getting started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The production build is emitted as a single self-contained `dist/index.html`
(via `vite-plugin-singlefile`), including optimized images and café videos.

## Pages

Home · Menu · Our Story · Gallery · Reviews · Reserve · Visit & Order

## Content

- Site details (address, links, socials): `src/lib/site.ts`
- Menu items: `src/data/menu.ts`
- Reviews: `src/data/reviews.ts`
- Café photos and videos: `src/assets/media/`

Swap the media files in `src/assets/media/` to update the real café imagery.

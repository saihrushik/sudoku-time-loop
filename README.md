# Dosa Spot — Luxury Digital Menu

A premium single-page digital menu for **Dosa Spot**, an authentic South Indian
tiffin restaurant in Jersey City, NJ.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and
**Framer Motion**.

## The experience

Everything lives on one elegant page (route `/`):

- Sticky **glass navigation** with `IntersectionObserver` scroll-spy.
- A spring-smoothed **scroll-progress bar**.
- **Category blocks** separated by elegant hairline dividers.
- **Premium menu cards** that reveal on scroll; best-sellers and chef's picks
  get a warmer, promoted treatment.
- Tap any card for the **slide-up detail sheet** — full tags, price(s), spice
  level, "served with", and add-ons, with drag-to-dismiss.
- Live **search** across every dish, **skeleton loaders** on first paint, and
  graceful **empty states**.

## Design system

- **Palette** — warm espresso base, turmeric/saffron **gold** accent, cream
  surfaces, a whisper of banana-leaf green. (`tailwind.config.ts`)
- **Type** — `Fraunces` (high-contrast serif) for appetizing food names,
  `Inter` for UI. Loaded via `next/font`.
- **Depth** — layered soft shadows, glassmorphism on nav & modal, gradient
  washes, film-grain ambience.

## Menu data model

All content lives in `lib/menu.ts` (typed by `lib/types.ts`). Every item
supports: name, description (optional), one **or many** prices (e.g. Filter
Coffee 4 oz / 8 oz), dietary + accolade **tags** (veg, vegan, jain, best-seller,
chef's pick), **spice level**, a **served-with** list, and **add-ons**.

The UI gracefully handles: long names, multi-price items, empty descriptions,
and categories ranging from 1 dish (Desserts) to 11 (Specialty Dosa).

## Component library

`Header · SearchBar · CategoryNav · MenuCard · CategoryBlock · Price · Tags ·
AddOns · SpiceLevel · ItemDetailModal · SkeletonCard · EmptyState · Logo`

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

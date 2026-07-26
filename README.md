# Dosa Spot — Luxury Digital Menu

A premium digital menu for **Dosa Spot**, an authentic South Indian tiffin
restaurant in Jersey City, NJ — presented as **two distinct experiences**
sharing one reusable component library.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and
**Framer Motion**.

## The two versions

| Route | Version | Idea |
|-------|---------|------|
| `/swipe` | **Side-Swipe Menu** | Mobile-first. Swipe horizontally through categories like a deck of premium cards, with directional transitions, a shared-layout pill nav, category progress dots, and a slide-up detail sheet. |
| `/single` | **Single-Page Menu** | Everything on one page. Sticky glass nav with scroll-spy, a scroll-progress bar, category blocks with elegant separators, and reveal-on-scroll cards. |

`/` is an elegant chooser between the two.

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

## Key interactions

- **Swipe pagination** — `drag="x"` with velocity-aware `onDragEnd` +
  directional `AnimatePresence` panel transitions.
- **Active-pill glow** — shared `layoutId` slides the gold pill between
  categories.
- **Slide-up modal** — spring sheet with backdrop blur and drag-to-dismiss.
- **Scroll-spy** — `IntersectionObserver` drives the single-page nav; a
  spring-smoothed progress bar tracks scroll.
- **Loading** — shimmering skeleton loaders on first paint.
- **Reveal** — cards fade/rise in with `whileInView` and subtle stagger.

# HalvenMotos — Premium Motorcycle E-Commerce Template

A complete frontend e-commerce template for motorcycle brands: cinematic hero carousel, shop, product pages, accessories, cart, checkout, wishlist, comparison, journal and account UI. All data is mocked locally and the architecture is ready for a real backend.





[Live Demo](https://halven-motos.vercel.app/)

![HalvenMotos preview](https://github.com/yehia-hossam/Halven-Motos/blob/main/Screen%20Shot%201.png)
![HalvenMotos preview](https://github.com/yehia-hossam/Halven-Motos/blob/main/Screen%20Shot%202.png)
![HalvenMotos preview](https://github.com/yehia-hossam/Halven-Motos/blob/main/Screen%20Shot%203.png)
![HalvenMotos preview](https://github.com/yehia-hossam/Halven-Motos/blob/main/Screen%20Shot%204.png)




## Technologies
Next.js 14 (App Router) · TypeScript · Tailwind CSS 3 · GSAP + ScrollTrigger · Zustand (persisted) · Lucide React.
Motorcycle imagery is procedurally drawn SVG (paint color is a prop), so the template ships with no binary assets and recolors instantly. Three.js was deliberately not used: the carousel is driven by GSAP and CSS transforms, which gives the same visual result at a fraction of the weight.

## Installation
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

## Project structure
```
src/
  app/            Routes (home, shop, motorcycles/[slug], accessories, cart, checkout, wishlist,
                  compare, about, contact, journal, account/*)
  components/     ui (design system) · layout (shell, footer, forms) · hero · home · products ·
                  cart · animations (Reveal, TextReveal, Counter, Parallax, ScrollProgress)
  config/         site.ts (brand, nav, contact, social, currency, coupons) · theme.ts (colors, fonts)
  data/           motorcycles, accessories, journal, categories, home content, demo orders
  services/       products / cart / journal — async functions, the only place data is read
  store/          Zustand store (cart, wishlist, compare, recently viewed, UI, toasts)
  lib/            utils, validation, storage, animations/gsap.ts
  types/          shared TypeScript types
  styles/         globals.css
```

## Customization
- **Brand, navigation, contact, social, currency, announcement bar, footer links, coupons:** edit `src/config/site.ts`.
- **Colors and fonts:** edit `src/config/theme.ts` (injected as CSS variables, consumed by Tailwind tokens `ink`, `bone`, `accent`). To use web fonts, load them with `next/font` in `app/layout.tsx` and update `fontDisplay` / `fontBody`.
- **Logo:** the `Logo` component in `components/layout/Shell.tsx`.
- **Add a motorcycle:** add a `bike(...)` entry in `src/data/motorcycles.ts`. Pages, filters, comparison and search pick it up automatically. Colors come from `paints` in `data/categories.ts`.
- **Add an accessory:** add a `gear(...)` entry in `src/data/accessories.ts` (categories live in `accessoryCategories`).
- **Real photos:** `ProductImage` in `components/products/art.tsx` is the single place that renders product imagery. Add an `images` field to the types and render `next/image` there.
- **Hero slides:** `heroSlides` in `src/data/categories.ts` (bike slug + paint).

## Replacing mock data / connecting a database
Every read goes through `src/services/*.ts`, which are already `async`. Replace function bodies with `fetch()` or ORM calls (Prisma, Drizzle, a headless CMS) and nothing else changes:
- `products.service.ts`: `getMotorcycles`, `getMotorcycleBySlug`, `getAccessories`, `getAccessoryBySlug`, `searchProducts`
- `cart.service.ts`: `getCart`, `createOrder` (add payment-intent creation here), `calcTotals` (move server-side)
- `journal.service.ts`: `getJournalArticles`, `getJournalArticleBySlug`
Note: the persisted cart/wishlist resolve products synchronously through `findProduct` in `products.service.ts`; when the catalog moves to an API, store only IDs and fetch the lines (see comments in that file). Forms (contact, checkout, newsletter, account) have marked hooks where a backend call belongs. Authentication is UI-only; see the header comment in `components/layout/AccountViews.tsx`.

## Customizing animations
- GSAP is registered once in `lib/animations/gsap.ts`, which also exports `prefersReducedMotion()` and `dur()`.
- Reusable scroll animations live in `components/animations/index.tsx`.
- The hero (`components/hero/Hero.tsx`) is driven by one progress value `p`. Tune `spread`, scale, blur and opacity inside `apply()`, autoplay delay (5500 ms) and tween duration in `goTo()`.
- All animations are cleaned up with `gsap.context().revert()` and are disabled under `prefers-reduced-motion`.

## Coupons for the demo
`HALVEN10` (10%) and `RIDE15` (15%), defined in `site.ts`.

## Features checklist
Hero carousel (autoplay, drag/swipe, keyboard, arrows, infinite, reduced motion) · filters/sort/search with mobile drawer · color configurator and zoom gallery · quick view · cart drawer + page · validated checkout with confirmation · wishlist · compare (up to 3) · recently viewed · search overlay · journal with search/categories/share · account UI · toasts · back-to-top · announcement bar · custom cursor (desktop only) · scroll progress on articles · SEO metadata, Open Graph and sitemap.
# Halven-Motos

# HalvenMotos — Premium Motorcycle E-Commerce Template.

A complete frontend e-commerce template for motorcycle brands: cinematic hero carousel, shop, product pages, accessories, cart, checkout, wishlist, comparison, journal and account UI. All data is mocked locally and the architecture is ready for a real backend..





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

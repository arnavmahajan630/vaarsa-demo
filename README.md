# Vaarsa — Heritage Landing Page

> वारसा — चव पिढ्यान पिढ्यांची™ · A taste, passed down generations.

Single-page pitch site for **Vaarsa**, the Maharashtrian heritage restaurant in Lalbaug, Mumbai. Built for a freelance pitch — story-led, conversion-pointed, ~95+ Lighthouse on 4G.

## Stack

- **Astro 6** (static, zero-JS by default)
- **Tailwind CSS v4** (theme tokens in `src/styles/global.css`)
- **GSAP 3** + ScrollTrigger (cinematic scroll animations)
- Google Fonts: Fraunces, Inter, Tiro Devanagari Marathi
- WhatsApp deeplink reservations (no backend)
- Deploys on **Vercel** out of the box

## Quick start

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
npm run preview
```

## Replacing placeholder images

The page ships with 25 SVG placeholders in `public/images/`. Drop the real photos in alongside, then update the extension references:

| Slot                         | File                          | Recommended       |
|------------------------------|-------------------------------|-------------------|
| Hero looping video           | `public/video/hero-loop.mp4`  | 8–15s, 1080p, muted, ≤3 MB |
| Hero poster (video fallback) | `public/images/hero-poster.*` | 1920×1080         |
| OG share card                | `public/images/og.*`          | 1200×630          |
| Story panels (×3)            | `public/images/story-1..3.*`  | 800×1000 portrait |
| Signature plates (×8)        | `public/images/dish-01..08.*` | 800×1000 portrait |
| Gallery tiles (×12)          | `public/images/gallery-01..12.*` | mixed            |

Two ways to swap:

1. **Quick swap (keep `.svg` paths)** — save real photos with the same exact filenames but `.svg` won't preview correctly for raster. Use option 2.
2. **Recommended** — drop `.jpg` / `.webp` files, then change the extension in three places:
   - `src/data/dishes.ts` — change `.svg` → `.jpg` on the eight dish entries
   - `src/components/Story.astro` — change `.svg` → `.jpg` on the three story entries
   - `src/components/Gallery.astro` — change `.svg` → `.jpg` in the tile generator
   - `src/components/Hero.astro` — change `hero-poster.svg` → `hero-poster.jpg`
   - `src/layouts/Base.astro` — change `og.svg` → `og.jpg`

(Project-wide find-and-replace `/images/` paths from `.svg` to `.jpg` works.)

## Reservation phone number

Edit `src/data/dishes.ts`:

```ts
export const RESERVATION_PHONE = '91XXXXXXXXXX'; // owner's WhatsApp, e164 without '+'
```

The Hero CTA, Visit section, and sticky mobile bar all read from this constant.

## Brand tokens

Defined as Tailwind v4 `@theme` variables in `src/styles/global.css`:

```
--color-ink         #1a120b   primary text / dark bg
--color-bone        #f4ecd8   page background
--color-terracotta  #a83a1f   primary CTA, accents
--color-brass       #b08d3a   gold detail
--color-sage        #5a6d4a   secondary
```

Use as `bg-[var(--color-ink)]`, `text-[var(--color-bone)]`, etc.

## Section anatomy

```
<Nav />            sticky, transparent → bone-solid after 80px scroll
<Hero />           full-bleed muted video, Devanagari mark + Fraunces tagline + WhatsApp CTA
<Story />          three-generation narrative, scroll-driven image scale + copy reveal
<SignatureDishes/> horizontal pinned scroll on desktop, stacked on mobile, 8 dishes
<Gallery />        12-tile masonry, IG link
<Visit />          address, hours, WhatsApp + tel CTA, embedded map
<Footer />
<StickyMobileCta/> fixed reserve CTA on small screens
```

## Animations

`src/scripts/scroll.ts` registers GSAP ScrollTrigger:
- Hero: scrubbed scale + fade
- Story panels: image scale (1.12 → 1) on scroll, copy stagger fade-up
- Section `<h2>`: blur-in fade-up
- Signature dishes: horizontal pin (desktop only)
- Gallery: tile stagger reveal

All animations honour `prefers-reduced-motion: reduce` (script no-ops, CSS strips transitions).

## Deploy

```sh
git init && git add . && git commit -m "Vaarsa landing page"
# push to GitHub, then connect repo to Vercel — zero config needed.
```

Or:

```sh
npx vercel --prod
```

## SEO

`src/layouts/Base.astro` emits:
- Title, description, canonical
- OpenGraph + Twitter card
- `schema.org/Restaurant` JSON-LD with address, hours, cuisine, IG sameAs

Validate at https://search.google.com/test/rich-results

## Out of scope (phase 2 pitch)

- Reservation backend / availability calendar
- Online ordering deeplinks (Zomato/Swiggy)
- Bilingual full toggle
- CMS for menu self-service
- Press / blog
- Custom domain + email

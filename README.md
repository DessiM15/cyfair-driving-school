# Marlow Lane Driving School: demo website

A design sample by [Smart Scale](https://smartscaleagent.com). **Marlow Lane Driving School is not a real business.** The name, logo, phone numbers, address, reviews, prices and course details are all sample content.

Fully bilingual (English and Spanish), mobile-first, built with Next.js 15 (app router), TypeScript and Tailwind v4.

---

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Requires Node 18+ (developed on Node 22). No environment variables are needed.

---

## What makes this a demo

- **Not indexable.** `robots.txt` disallows everything and every page carries `noindex, nofollow`.
- **Nothing is sent anywhere.** The contact form and the chat lead form validate, show a success state, and say on screen that nothing was sent. There are no API routes.
- **The chatbot is rules, not AI.** It matches keywords against `src/content/knowledge.ts` in the browser. It calls no outside service.
- **No analytics** and no third-party scripts.
- **Sample contact details.** Phone numbers use the reserved 555-01xx range, and the address is invented.
- **Sample reviews.** They are labelled as samples and carry no names.
- **Photography is stock** (Pexels licence). Nobody pictured is connected to any driving school.
- The footer states that the site is a demo and that the business is not real.

Place names such as Houston, Cypress and Katy are real places, used only as a sample service area.

---

## What's here

Every route exists in both languages; Spanish lives under `/es/...`.

| Route | Notes |
|---|---|
| `/` | Video hero, courses, stats, service-area map |
| `/teen-driving-classes` | Course breakdown and FAQ |
| `/adult-drivers-education` | Adult course, Spanish availability featured |
| `/road-tests` | Sample price, three sample locations, requirements by age |
| `/defensive-driving` | |
| `/road-test-checklist` | Interactive readiness list, printable |
| `/find-your-course` | Interactive 3-question quiz that prefills the contact form |
| `/approved-road-test-locations` | Coverage map and all 28 communities |
| `/service-areas/[city]` | 28 city landing pages |
| `/instructors`, `/careers` | |
| `/about-us`, `/meet-the-team`, `/reviews` | |
| `/contact-us`, `/online-payments`, `/privacy` | |

---

## Architecture

```
src/
  app/[lang]/          all pages; [lang] is "en" | "es"
  components/          UI, all locale-agnostic
  content/
    site.ts            sample business facts (phone, address, prices, course hours)
    en.ts / es.ts      all copy, in both languages
    cities.ts          28 service areas
    images.ts          image manifest with per-locale alt text
    knowledge.ts       chatbot knowledge base
  lib/
    i18n.ts            locale helpers
    seo.tsx            metadata and JSON-LD builders
    chat.ts            chatbot keyword matching
  middleware.ts        rewrites "/" to "/en" so English serves from the root
```

All copy is in `src/content/en.ts` and `src/content/es.ts`. `es.ts` is typed as `Dictionary` (derived from `en.ts`), so a missing translation is a compile error.

The site URL used for canonical links, the sitemap and JSON-LD is the single constant `SITE_URL` in `src/content/site.ts`.

---

## Accessibility and performance

- All motion respects `prefers-reduced-motion`
- Hero video does not load on reduced-motion, `Save-Data`, or 2G connections; the poster carries the hero instead
- Skip-to-content link, keyboard-navigable menus, focus-visible styles throughout
- Images served as AVIF/WebP via `next/image` with explicit `sizes`

See [NOTES-FOR-LAUNCH.md](./NOTES-FOR-LAUNCH.md) for what would change if this design were used for a real client.

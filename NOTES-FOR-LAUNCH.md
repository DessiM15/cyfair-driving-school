# Notes: turning this demo into a real site

This repository is a design sample for a made-up business, Marlow Lane Driving School. If the design is reused for a real client, these are the things to replace or switch on.

## 1. Identity and facts

Everything in `src/content/site.ts` is a placeholder: name, phone numbers (reserved 555-01xx range), address, founding year, prices, course hours and road test sites. Replace them with the client's confirmed facts. Add the client's TDLR licence number wherever they want it shown; the demo shows none.

The logo is drawn in `src/components/Logo.tsx`, with a standalone copy in `assets/marlow-lane-logo.svg` and the favicon in `src/app/icon.svg`.

## 2. Reviews

The three reviews in `en.ts` and `es.ts` are labelled samples with no names. Replace them with real reviews only with the reviewer's words unchanged and the source stated.

## 3. Search engines

The demo is blocked from search engines in three places. All three must change before a real launch:

- `src/app/robots.ts` (disallow all)
- `src/app/[lang]/layout.tsx` (`robots: { index: false, follow: false }`)
- `src/lib/seo.tsx` in `buildMetadata` (same setting per page)

Also set `SITE_URL` in `src/content/site.ts` to the real domain.

## 4. Contact form and chatbot

Neither sends anything. Both validate, show a success state and say on screen that nothing was sent.

- Form: `src/components/ContactForm.tsx`, `submit()`.
- Chatbot: `src/lib/chat.ts`, `findAnswer()`. It is keyword matching against `src/content/knowledge.ts`, run in the browser, with no outside service. Lead capture is in `ChatWidget.tsx`, `submitLead()`.

Before connecting either to an outside service for a client, check that service's terms on data use.

## 5. Links that go nowhere on purpose

The social icons in the footer, the "Follow us" links on the contact page and the online course buttons point to `#` or to the contact page. Point them at the client's real profiles and pages.

## 6. Photography and video

All photos are Pexels-licensed stock, and the hero video is generic street footage. Replace with the client's own. Alt text lives in `src/content/images.ts` in both languages.

## 7. Spanish

Written in neutral Latin American Spanish. Have a native speaker read `src/content/es.ts` before a real launch.

## 8. Analytics

None installed, and no cookie banner is needed.

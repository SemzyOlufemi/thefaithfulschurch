# The Faithfuls Church (Worldwide) — Website

A full multi-page church website built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

Brand: royal purple & gold, tagline **"Center for Self-Discovery. Rooted in the Word. Sent to the World."**

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> Note: this project uses `next/font/google` (Fraunces + Inter). The very first `npm run build` or `npm run dev` needs an internet connection so Next.js can download those fonts once; after that they're cached locally.

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero, quick info bar, about teaser, featured sermon, upcoming events, ministries bento grid, giving CTA |
| `/sermons` | Sermon library with filter bar (series / speaker / topic) and 8 sermon cards |
| `/give` | Online giving — fund selector, preset/custom amounts, one-time/recurring toggle, donor form, trust badges |
| `/ministries-events` | Ministry cards + full events list (anchor `#events`) |
| `/contact` | Contact form, address, phone, email, service times, embedded map |

## Structure

```
app/                 Route segments (one folder per page)
components/          Navbar, Footer, Button, ArchFrame, Eyebrow, LogoMark, icons
lib/data.ts          All church content (sermons, events, ministries, service times, address)
lib/format.ts        Date formatting helper
app/globals.css      Brand color tokens (--color-purple-deep, --color-gold, etc.) & fonts
```

## Editing content

All copy — sermons, events, ministries, address, service times — lives in `lib/data.ts`. Update that one file to change content across the whole site.

## Brand tokens (app/globals.css)

- `--color-purple-deep` `#330B57` — primary royal purple
- `--color-purple-bright` `#6B21A8` — secondary purple
- `--color-purple-mist` `#F3EAFB` — pale purple section wash
- `--color-gold` `#C9A227` — primary gold accent
- `--color-gold-light` `#E8C766` — hover/highlight gold
- Fonts: **Fraunces** (display/headings), **Inter** (body)

## Notes

- The "Give" and "Contact" forms are front-end only (no backend wired up). Hook them up to a payment processor (Stripe/Paystack) and an email/CRM endpoint respectively for production use.
- Sermon/event/ministry images are placeholder stock photography from Unsplash — swap in real church photography via `lib/data.ts` before launch.
- The Contact page map is an embedded Google Maps iframe centered on Ikorodu Road, Maryland, Lagos — replace with the exact pinned coordinates once available.

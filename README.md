# Cadiz City Visitor Guide

A responsive visitor guide to Cadiz City, Negros Occidental, featuring local landmarks, festivals, and practical trip-planning information.

## Links

- **Live site:** [cadiz-city.vercel.app](https://cadiz-city.vercel.app)
- **Source repository:** [c20245469dipol-dotcom/cadiz-city](https://github.com/c20245469dipol-dotcom/cadiz-city)

## Features

- Home, landmarks, festivals, and visit-planning pages.
- Data-driven landmark and festival listings with local images.
- Persistent light/dark theme toggle, initialized from the saved preference or system theme.
- GSAP entrance timelines and `.reveal` scroll animations using ScrollTrigger.
- Scroll-linked progress bar.
- Responsive layouts and reduced-motion handling.
- Contact form UI preview; it does not send or store submissions.

## Tech stack

- Astro 7
- Astro Vercel adapter
- GSAP 3 with ScrollTrigger
- Tailwind CSS 4
- Node.js `>=22.23.4`

## Run locally

```sh
npm install
npm run dev
```

Astro serves the site at `http://localhost:4321` by default.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the site and Vercel server functions |
| `npm run preview` | Preview the production build locally |
| `npm run astro -- --help` | Show Astro CLI help |

## Routes

| Path | Page |
| --- | --- |
| `/` | Discover Cadiz City |
| `/landmarks` | Landmarks and nature |
| `/festivals` | Festivals and cultural calendar |
| `/visit` | Visitor information and contact form |

## Project structure

```text
public/
  images/                 Site photography and other public assets
src/
  components/             Shared cards, page headers, layout components, and form
  data/destination.js     Landmark and festival content
  layouts/BaseLayout.astro
  pages/                  Astro route pages
  scripts/animations.js   GSAP timelines, ScrollTrigger reveals, and progress bar
  styles/global.css       Theme tokens, shared layout, and dark mode
```

## Deployment

The production site is hosted on Vercel at [cadiz-city.vercel.app](https://cadiz-city.vercel.app). Push changes to the Vercel-connected repository branch to trigger deployment. Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in the Vercel project's environment variables to enable contact email delivery. `RESEND_FROM_EMAIL` is optional and defaults to Resend's onboarding sender; for production, configure a sender address on a domain verified with Resend. After changing environment variables, redeploy the site.

## Verification

- `npm run build` completes with the Astro Vercel adapter configured.
- Live smoke checks returned HTTP 200 for `/`, `/landmarks`, `/festivals`, and `/visit`.
- Dark mode persisted when navigating from the home page to `/landmarks`.
- The Vercel deployment has not yet been updated with the latest local scroll-progress fix. Deploy the current workspace before checking the scrub bar on the live site; reduced-motion mode no longer disables the scroll-linked bar.

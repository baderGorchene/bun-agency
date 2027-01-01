<div align="center">

<img src="./public/logo-aapit.png" alt="Aapit logo" width="120" />

# Aapit

Website of Aapit, a creative and digital agency for small businesses in France and Tunisia.

[www.aapit.com](https://www.aapit.com/) · [hello@aapit.com](mailto:hello@aapit.com) · [WhatsApp](https://wa.me/21627152129) · [Instagram](https://www.instagram.com/aapit.agency/)

</div>

## Services

1. Websites
2. Short videos
3. Marketing strategy
4. Automation
5. SEO
6. AI visibility (AEO and GEO)
7. Logo and brand identity
8. Print design

There are also three packs: Launch, Growth and Autopilot. All prices, in euros and dinars, are in `src/data/prices.ts`.

## How it works

- React 19, React Router, Tailwind CSS 4, Motion and i18next, built with Vite.
- Three languages: French at `/`, English at `/en`, Arabic (right to left) at `/ar`. Visitors download only the one they read.
- `npm run build` writes one full HTML page per route and language, plus the sitemap, the 404 page and the trailing-slash redirects.
- Hosted on Cloudflare Workers static assets (`wrangler.jsonc`). `worker/index.ts` answers the chat at `/api/chat` with Workers AI; every other address is a static file.

## Getting started

```bash
npm ci
npm run dev    # http://localhost:3000
```

The chat needs the Worker, so the dev server shows its written replies instead.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site |
| `npm run lint` | Type-checks with TypeScript |
| `npm test` | Tests the chat Worker |
| `npm run seo:check` | Checks the built pages: titles, links, images, icons, translations |

## Where things are

| Path | Contents |
| --- | --- |
| `src/data/prices.ts` | Every price |
| `src/data/site.ts` | Contact details, services, country pages, list of routes |
| `src/locales/` | All text, one file per language with the same keys |
| `src/pages/`, `src/components/` | Pages and shared parts |
| `src/lib/schema.ts` | Structured data (JSON-LD) |
| `src/lib/images.ts` | Real size of each drawing; update it when you replace one |
| `scripts/` | Page generation and SEO checks |
| `public/_headers`, `public/_redirects` | Caching, security headers and redirects on Cloudflare |
| `public/llms.txt` | Summary for AI tools. Its prices are written by hand: update them with `prices.ts` |

Working rules are in `CLAUDE.md`.

© Aapit. All rights reserved.

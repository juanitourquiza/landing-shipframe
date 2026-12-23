# ShipFrame — Landing Page

Marketing landing page for **[ShipFrame](https://github.com/juanitourquiza/shipframe)**, the open-source AI coding workflow toolkit for teams that _plan, prove & ship_.

🌐 **Live:** https://shipframe.hackeruna.com

Built with **Angular 22** (standalone, signals, zoneless), **Tailwind CSS v4**, and prerendered to **static HTML (SSG)** for fast, SEO-friendly hosting.

---

## ✨ Features

- **Bilingual** — English (`/`) and Spanish (`/es`) on separate, indexable URLs with `hreflang` alternates. `/en` remains a legacy redirect to `/`.
- **Guide pages** — `/quickstart/`, `/agents/` and `/compare/` (plus `/es/…`) are prerendered with their own title, description, canonical, `hreflang` and Open Graph tags. Page copy lives in `src/app/core/i18n/pages.{en,es}.ts`.
- **Referral attribution** — outbound links to `github.com/juanitourquiza/*` get `utm_source=shipframe-landing&utm_medium=referral&utm_campaign=<section>` via `withUtm()` in `site.config.ts`.
- **Dark & light mode** — respects `prefers-color-scheme`, persists choice in `localStorage`, and supports a `?theme=dark|light` deep-link override.
- **Fully responsive** — mobile-first, no horizontal overflow.
- **SEO / AEO / GEO optimized:**
  - Per-locale `<title>`, meta description, keywords, canonical and `hreflang`.
  - Open Graph + Twitter Card metadata with a generated OG image.
  - JSON-LD structured data: `SoftwareApplication`, `Organization` and a full `FAQPage` (great for answer/generative engines).
  - `sitemap.xml`, `robots.txt` (explicitly allowing AI crawlers: GPTBot, ClaudeBot, PerplexityBot, etc.).
  - Prerendered static HTML so crawlers and LLMs get complete content with zero JS.
- **Accessible** — semantic landmarks, skip link, keyboard-friendly, reduced-motion aware, native `<details>` FAQ.
- **Zero external runtime deps in the UI** — icons are inline SVGs; only Google Fonts is loaded.

---

## 🧱 Tech stack

| Area      | Choice                                                        |
| --------- | ------------------------------------------------------------- |
| Framework | Angular 22 (standalone components, signals, zoneless, OnPush) |
| Styling   | Tailwind CSS v4 + CSS custom-property design tokens           |
| Rendering | Static Site Generation (prerender, `outputMode: "static"`)    |
| i18n      | Signal-based dictionaries + canonical routes (`/`, `/es`)     |
| Fonts     | Inter + JetBrains Mono                                        |

---

## 🚀 Local development

```bash
npm install
npm start          # dev server at http://localhost:4200 (English)
```

Available locales while developing: `http://localhost:4200/` and `http://localhost:4200/es`.

## 🏗️ Production build (static)

```bash
npm run build
```

The prerendered site is emitted to:

```
dist/landing-shipframe/browser/
├── index.html          # English home (prerendered)
├── quickstart/ agents/ compare/   # English guide pages (index.html each)
├── es/index.html       # Spanish home (prerendered)
├── es/quickstart/ es/agents/ es/compare/   # Spanish guide pages
├── og-image.png
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── .htaccess           # Apache routing + caching
└── *.js / *.css        # hashed assets
```

Preview the exact static output locally:

```bash
npm run preview        # builds and serves at http://localhost:4300
```

---

## ☁️ Deploy (`shipframe.hackeruna.com`)

The site is static, so no Node runtime is required on the server.

Every push to `main` builds the site and publishes it to a DigitalOcean droplet via GitHub Actions
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)), with automatic rollback if the
production check fails. Secrets, server layout and manual rollback are in **[DEPLOY.md](DEPLOY.md)**.

> Tip: after DNS resolves, validate rich results with Google's [Rich Results Test](https://search.google.com/test/rich-results) and submit `https://shipframe.hackeruna.com/sitemap.xml` in Google Search Console.

---

## 📁 Project structure

```
src/
├── app/
│   ├── core/
│   │   ├── i18n/        # content.model + content.en + content.es + i18n.service
│   │   ├── seo/         # SeoService (meta, canonical, hreflang, JSON-LD)
│   │   └── theme/       # ThemeService (dark/light)
│   ├── layout/          # header, footer, logo
│   ├── sections/        # hero, trust, lifecycle, problem, features, install, audience, faq, cta
│   ├── shared/          # icon, copy-button, reveal directive
│   └── pages/           # home (all sections) + quickstart, agents, compare guides
├── index.html
└── styles.scss          # global tokens + theme variables
design/og-image.svg      # source for the Open Graph image
```

To edit copy, change [`src/app/core/i18n/content.en.ts`](src/app/core/i18n/content.en.ts) and [`content.es.ts`](src/app/core/i18n/content.es.ts) — both share the `Content` interface so translations stay in sync.

---

## 📄 License

MIT © [hackeruna](https://hackeruna.com) — contact: **j@hackeruna.com**

Landing for [ShipFrame](https://github.com/juanitourquiza/shipframe) (also MIT).

# Globalcorp Company — public site

Static site (HTML + CSS + vanilla JS, no build step) for **Globalcorp Company**, a private
software company in Bogotá, Colombia that builds and sells its own data products.

## Live

**https://globalcorpcompany.com/**

Canonical domain: `globalcorpcompany.com` (live, HTTPS enforced). All internal links are
relative, so a domain switch only touches `canonical`, `og:url`, `og:image` and the future
`sitemap.xml`.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: positioning, paid instruments, publications, free perimeter, doctrine, synergy, position |
| `productos.html` | Paid instruments: SLS Sabermetrics and All Football Soccer Info API — coverage, endpoints, limits, price tiers |
| `books.html` | The two books, with author, imprint, price and Hotmart checkout links |
| `tools.html` | The free perimeter: 12 live tools, no account, no paywall |
| `contacto.html` | Contact form. Generates a reference (`GRC-YYYYMMDD-HHMM`) and opens the visitor's own mail client. Nothing is stored server-side |
| `servicios.html` | Retired page. Meta-refresh stub to `productos.html`, `noindex` |
| `404.html` | Standalone error page, `noindex` |

## Structure

```
assets/css/styles.css    Design system — tokens, layout, components
assets/css/fonts.css     @font-face for the three self-hosted families
assets/fonts/            3 variable woff2 files (58 KB total, latin subset)
assets/js/main.js        Header, mobile nav, reveal, reference number, mailto composer
assets/img/              Mark, favicon, app icons, OG card, book covers
.github/workflows/       GitHub Pages deployment
```

## Deploy

Push to `main`. `.github/workflows/pages.yml` builds and publishes automatically.

```
checkout@v7 → configure-pages@v6 → upload-pages-artifact@v5 → deploy-pages@v5
```

Settings → Pages → Source must be **GitHub Actions**. There is nothing to compile: no npm,
no bundler, no `node_modules`. `.nojekyll` is present.

Older action majors (checkout v4 / configure-pages v5 / upload-pages-artifact v3 /
deploy-pages v4) fail silently at the deploy step. Keep them current.

## Preview locally

Any static server works, because there is no build:

```bash
npx serve .
# or
python -m http.server 8000
```

Opening `index.html` over `file://` also renders, but fonts and relative paths behave better
over HTTP.

## Design rules

- **Mark:** a wireframe globe compressed between two closing jaws. Official since 2026-11-30.
  `assets/img/mark.svg` for the header, `favicon.svg` for the tab, PNG icons for devices.
- **Emblem:** two hands cradling the globe (`assets/img/emblem-hands.png`). Large use only —
  Synergy section and social cards. Never a favicon: below 48 px it turns to mud.
- **Palette:** `#050605` void, `#0A0C0A` panel, `#1E221E` hairline, `#F4F6F2` white,
  `#8B948B` dim, **`#A8FF00` acid**. One accent, used in three to five places per page.
- No shadows, no gradients, no rounded corners. Hairlines only.
- **Type:** Space Grotesk 600 (display, tracking −0.04em), Instrument Sans 400/500 (body),
  JetBrains Mono 400 (labels, figures, metadata). All self-hosted — the site makes **zero
  third-party requests**.
- Sections are numbered `01 — …` and carry a monospace label with a rule to the right edge.

## Content rules

- The tone is deliberate: declarative, cold, no adjectives, no exclamation marks, no emoji.
- **Facts do not bend for tone.** Every figure on the site must be verifiable against RapidAPI
  or Hotmart. A limit is published, never smoothed over.
- Forbidden words: *empower, seamless, cutting-edge, unlock, journey, solutions, passionate,
  elevate, in the ever-evolving landscape*.

## Adding a product

There is no CMS and no generator. A product is a card; a product page is a file.

1. **Paid instrument or free tool:** copy an `<article class="card">` block in
   `productos.html` or `tools.html`, change title, description, price and link.
2. **Publication:** copy a `<div class="book">` block in `books.html`.
3. **New page:** copy an existing page, keep the header/footer markup, change the
   `<title>`, `<meta name="description">`, `canonical`, `og:*` tags and the section number.

`shortcut: one HTML file per product, migrate to a generator past ~10 product pages.`

## Links that must stay correct

| Product | Destination |
|---|---|
| SLS Sabermetrics | `rapidapi.com/Cha0smagick/api/sls-sabermetrics/pricing` |
| All Football Soccer Info API | `rapidapi.com/Cha0smagick/api/all-football-soccer-info-api/pricing` |
| Poker 52 | `pay.hotmart.com/N108724985G` |
| The Response Gap | `pay.hotmart.com/V106730857R` |

RapidAPI has no public per-plan checkout URL (`/checkout` returns 404); `/pricing` is the
deepest public purchase link. Hotmart links go straight to the checkout, never to the
marketplace page — the producer account also sells unrelated titles that must not appear.

## Not done yet

- Legal pages (privacy policy, terms, cookies, accessibility) — required before the site can
  be considered compliant.
- `contacto@globalcorpcompany.com` has no mailbox yet: the domain is live but no email
  service is attached. Until one exists the contact form opens a mail client with a
  non-delivering recipient.
- `sitemap.xml`, `robots.txt` `Sitemap:` line, per-page canonical audit.
- Two repositories are not deployed and therefore absent from `/tools.html`:
  `Aprende-a-jugar-poker-web` (Pages disabled, needs an Astro build) and `Donkey-punch`
  (Pages disabled).

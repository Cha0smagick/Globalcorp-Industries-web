# Globalcorp Company — public site

Static site for **Globalcorp Company**, a private software company in Bogotá, Colombia that
builds and sells its own data products: two RapidAPI data instruments and five books sold
through Hotmart.

**Live:** https://globalcorpcompany.com/

No build step, no framework, no package manager. HTML, one stylesheet, one script.

## Hosting

GitHub Pages serves the `main` branch directly.

| File | Purpose |
|---|---|
| `CNAME` | Pins the custom domain |
| `.nojekyll` | Disables Jekyll. Everything committed is published, including folders starting with a dot — so internal notes must not live in this repo |
| `robots.txt` | Crawl rules and the sitemap reference |
| `sitemap.xml` | Five indexable URLs, updated by hand when pages are added |

Pushing to `main` publishes. GitHub Pages caches assets for 10 minutes, so a change can take
that long to appear even after the push succeeds.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: positioning, paid instruments, publications, free perimeter, doctrine, synergy |
| `productos.html` | Paid instruments: SLS Sabermetrics and All Football Soccer Info API — coverage, endpoints, limits |
| `books.html` | The five books: author, imprint, price, Hotmart checkout, bundle offer |
| `tools.html` | The free perimeter: 13 live tools, no account, no paywall |
| `contacto.html` | Contact form. Builds a reference (`GRC-YYYYMMDD-HHMM`) and opens the visitor's mail client. Nothing is stored server-side |
| `privacy.html` | Privacy notice: controller, what is collected, cookies, purchases, rights |
| `servicios.html` | Retired URL. Meta-refresh stub to `productos.html`, `noindex` |
| `404.html` | Standalone error page, `noindex` |

Pages sit at the repository root on purpose: every URL has already been indexed, and moving
them into folders would force a reindex for nothing.

## Structure

```
index.html               Home
productos.html           Instruments
books.html               Publications
tools.html               Free perimeter
contacto.html            Contact
servicios.html           Retired-URL stub
404.html                 Error page
robots.txt               Crawl rules + sitemap pointer
sitemap.xml              Indexable URLs
CNAME                    Custom domain
.nojekyll                Disable Jekyll

assets/css/styles.css    Design system: tokens, layout, components
assets/css/fonts.css     @font-face for the three self-hosted families
assets/fonts/            3 woff2 files, latin subset
assets/js/main.js        Catalogue figures, consent, analytics, header, nav, reveal, mailto
assets/img/              Mark, favicon, app icons, OG card, book covers
assets/img/books/        Cover art
assets/img/marks/        Product marks
assets/img/banners/      Campaign creatives for Hotmart ads — not referenced by the site

docs/architecture.md     How the pieces fit and why
docs/seo-baseline.md     Measured search baseline and open items
```

## Idiomas

| Idioma | Ruta | `lang` | hreflang |
|---|---|---|---|
| Inglés | `/` | `en` | `en` + `x-default` |
| Español | `/es/` | `es` | `es` |
| Portugués (Brasil) | `/pt/` | `pt-BR` | `pt-BR` |

Las tres versiones se enlazan entre sí con `hreflang` recíproco y viven en el `sitemap.xml`
con `xhtml:link`. Los precios se mantienen en USD; Hotmart convierte en el checkout.

`/es/` y `/pt/` se generan con `tools/build-i18n.js`. El texto de las dos ediciones está
escrito a mano en `tools/i18n-native*.json`: son la fuente de verdad. Google Translate solo
cubre lo que falte, y `FIXES` corrige fragmentos que la máquina parte mal. No forma parte del
despliegue: el sitio sigue siendo archivos estáticos.

Si cambias el copy inglés, regenera **solo la página que tocaste** y lee el recuento que imprime:

```
node tools/build-i18n.js . run tools.html
```

El generador no reescribe las páginas inglesas y no acepta una tanda sin páginas: una
regeneración completa (`--all`) vuelve a traducir a máquina cualquier cadena de `es/` o `pt/`
que no esté en los JSON nativos, y eso ya borró copy escrito a mano una vez. Cada archivo se
reporta con las líneas añadidas y quitadas (`+n -m`); `+0 -0` es lo que quieres ver cuando el
cambio ya está aplicado a mano. Toda cadena nueva va primero al JSON nativo.

El selector de idioma está en la cabecera, con banderas en SVG inline y `aria-current`. Es
HTML puro: funciona sin JavaScript.

## Conventions

- **Catalogue facts live in one place.** `CATALOG` at the top of `assets/js/main.js` holds the
  instrument count, the free-tool count, the bundle price and every book price. The markup
  carries `data-figure` slots with the current value as a no-JS fallback; the script corrects
  them on load and derives the bundle arithmetic. Never retype a count into a page.
- **Structured data is static.** `index.html`, `productos.html` and `books.html` carry JSON-LD
  in the head. A new book needs a matching `Book` entry there; that is deliberate, because
  schema injected by JavaScript is not reliably read by crawlers.
- **Analytics is consent-gated.** GA4 loads only after the visitor accepts; declining stores
  nothing and loads nothing. The measurement ID is `GA_ID` in `assets/js/main.js`.
- All internal links are relative, so a domain change only touches `canonical`, `og:url`,
  `og:image` and the JSON-LD URLs.
- UTF-8, LF, two-space indent (see `.editorconfig`).

## Campaign assets

`assets/img/banners/` holds 114 ad creatives (19 products × 6 sizes) that are pasted into
Hotmart ad panels. They are not site assets and account for roughly 80% of the repository
weight. Their URLs are already distributed, so they stay put; do not treat that folder as part
of the site.

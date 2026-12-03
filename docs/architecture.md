# Architecture

## Shape

A five-page static site served straight from `main` by GitHub Pages. There is no build, no
bundler, no dependency and no CI workflow. The previous Actions deploy was removed (`e012437`)
because the branch already serves the site; a workflow only added a failure mode.

That constraint drives everything else: whatever ships must work as written in the repository.

## The three layers

**Markup** — `index`, `productos`, `books`, `tools`, `contacto`. Each is a standalone document:
own `<title>`, description, canonical, Open Graph tags, JSON-LD where it applies, and the same
header and footer. The duplication is intentional. A shared include would need a build step,
which would cost more than it saves at this size.

**Design system** — `assets/css/styles.css`. Tokens in `:root` (`--void`, `--acid`, `--paper`
scale, three font families), then layout and components. One file, so there is no cascade split
to reason about and no request waterfall.

**Behaviour** — `assets/js/main.js`, one IIFE, no dependencies. Sections, in order:

1. `CATALOG` — the single source of catalogue facts, and the `data-figure` renderer.
2. Consent gate and GA4 loader.
3. Header scroll state and mobile navigation.
4. Current year.
5. Reveal-on-scroll.
6. Reference number and mailto composer for the contact form.

Everything degrades: with JavaScript disabled the pages still read correctly, because every
dynamic figure carries its last known value as static text.

## Catalogue figures

Counts and prices used to be typed into each page. Adding a product meant editing five files
and the bundle arithmetic by hand. Now:

```js
var CATALOG = {
  instruments: 2,
  freeTools: 12,
  bundle: 59,
  books: [ { id: "poker52", price: 24.99 }, ... ]
};
```

Markup holds a slot and a fallback: `<span data-figure="booksCap">Five</span>`. On load the
script writes `Six`, `$93.87`, `$34.87` — whatever follows. Verified by adding a sixth book and
reloading: every figure moved without touching a page.

Two exceptions, both deliberate:

- **Meta descriptions** carry no counts. Crawlers may not run scripts, so a count there would
  go stale silently. The copy avoids the number instead.
- **JSON-LD** is static, including the five `Book` entries. JavaScript-injected schema is not
  reliably indexed.

## Analytics and consent

GA4 is loaded only after an explicit accept. The banner is injected by the same script so the
five pages share one implementation. The choice is persisted in `localStorage` under
`gc-consent`. Declining loads no Google script and stores no cookie.

No consent banner appears while `GA_ID` is empty — the code is inert until an ID is set.

## What is not here, and why

- **No framework.** Five pages of static markup do not justify a runtime or a hydration pass.
- **No CSS preprocessor.** `styles.css` uses custom properties; a preprocessor would add a tool
  for variables that already exist natively.
- **No module split in `main.js`.** It is 7 KB and its sections are independent. Splitting it
  into ES modules would add requests and a load-order question for no maintenance gain.
- **No web manifest.** Icons and theme colour are declared in the head; a manifest would add a
  file that changes nothing measurable at this size.

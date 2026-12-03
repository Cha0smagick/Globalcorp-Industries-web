# Search baseline

Measured on 2026-12-03, after the technical cleanup. Treat this as the number to beat, not as
a score to admire.

## Verified

| Check | Result | How |
|---|---|---|
| W3C Nu, all 5 pages | 0 errors, 0 warnings | `validator.w3.org/nu` |
| Schema.org | Organization, WebSite, ItemList (5 × Book), Product (bundle), ItemList (2 × SoftwareApplication) — 0 errors | `validator.schema.org` |
| Heading hierarchy | One `h1` per page, no skipped levels | DOM audit |
| Canonical | Present on all 5 pages | — |
| Open Graph + Twitter card | Present on all 5 pages | — |
| `robots.txt` | Allows all, disallows `404.html` and `servicios.html`, points to the sitemap | Live |
| `sitemap.xml` | 5 URLs. Search Console: **Correcto**, 5 discovered | Search Console |
| Indexing | Domain property verified by DNS TXT; URL-prefix property by meta tag | Search Console |
| Images | All have `alt`, `width`, `height`; covers lazy-loaded | DOM audit |
| Mixed content | 0 `http://` references | — |
| Contrast | `--paper-dim` on `--void` = 6.48:1 (AA needs 4.5) | Computed |
| Weight | HTML 17–26 KB, CSS 21 KB, JS 7 KB, fonts 84 KB | Live fetch |
| TTFB | 106–236 ms from Colombia | Live fetch |

No Lighthouse score: PageSpeed Insights returned HTTP 429 without an API key. Raw weights and
timings above are the substitute.

## Open, ranked by impact

1. **Content depth.** `productos.html` is 448 words. Ranking for "football API" or "sabermetrics
   API" needs documentation on the page: endpoints, sample responses, limits, comparisons.
2. **Authority.** No external links point at the domain. Competitors (RapidAPI, API-Football,
   Sportmonks) have thousands. No code change fixes this.
3. **No privacy page.** GA4 is live, so a privacy notice is legally expected under Ley 1581 and
   GDPR, and it is a trust signal.
4. **Entity conflict.** Books sell under the Hotmart producer "Magia Caotica", the same account
   that sells unrelated esoteric titles. It tells Google two entities are one.

## Rules that keep the baseline from decaying

- Do not retype catalogue counts into pages; use `data-figure`. See `architecture.md`.
- A new book needs a `Book` entry in the JSON-LD of `books.html`, or the schema lies.
- Update `sitemap.xml` `lastmod` when a page's content actually changes.
- Any new page gets: `title`, description, canonical, OG tags, one `h1`, and a sitemap entry.
- Re-run the Nu validator after structural edits. It caught two real heading errors that no
  amount of eyeballing would have.

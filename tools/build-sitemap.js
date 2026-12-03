const fs = require("fs");
const dir = process.argv[2];
const SITE = "https://globalcorpcompany.com";
const PAGES = ["index.html", "productos.html", "books.html", "tools.html", "contacto.html", "privacy.html"];
const LAST = "2026-12-03";
const urlFor = (lang, page) => lang === "en"
  ? (page === "index.html" ? "/" : "/" + page)
  : "/" + lang + "/" + (page === "index.html" ? "" : page);
const PR = { "index.html": "1.0", "productos.html": "0.9", "books.html": "0.9", "tools.html": "0.7", "contacto.html": "0.4", "privacy.html": "0.3" };

const out = ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];

for (const page of PAGES) {
  for (const lang of ["en", "es", "pt"]) {
    const loc = SITE + urlFor(lang, page);
    out.push("  <url>");
    out.push("    <loc>" + loc + "</loc>");
    for (const l of ["en", "es", "pt"]) {
      out.push('    <xhtml:link rel="alternate" hreflang="' + (l === "pt" ? "pt-BR" : l) + '" href="' + SITE + urlFor(l, page) + '"/>');
    }
    out.push('    <xhtml:link rel="alternate" hreflang="x-default" href="' + SITE + urlFor("en", page) + '"/>');
    out.push("    <lastmod>" + LAST + "</lastmod>");
    out.push("    <changefreq>" + (page === "index.html" || page === "productos.html" || page === "books.html" ? "weekly" : "monthly") + "</changefreq>");
    out.push("    <priority>" + (lang === "en" ? PR[page] : (Number(PR[page]) * 0.9).toFixed(1)) + "</priority>");
    out.push("  </url>");
  }
}
out.push("</urlset>");
fs.writeFileSync(dir + "/sitemap.xml", out.join("\n") + "\n");
console.log("urls written: " + PAGES.length * 3);

// Genera kits.html: una ficha por producto con sus seis banners para afiliados.
// Sin dependencias. Ejecutar desde la raíz del sitio:
//   node tools/gen-kits.mjs
import { readdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const SIZES = ["728x90", "468x60", "336x280", "300x250", "250x250", "160x600"];
const BANNERS = "assets/img/banners";

// prefijo del archivo -> producto de Hotmart
const PRODUCTS = [
  { prefix: "money", id: "9184234", title: "Money Magick — Pricing Is the Ritual", price: "27.00", slug: "money-magick" },
  { prefix: "op", id: "9137590", title: "The Operator's Library — 5 titles", price: "59.00", slug: "operators-library" },
  { prefix: "pk", id: "9108389", title: "Poker 52 — The Statistical Method", price: "24.99", slug: "poker-52" },
  { prefix: "responsegap", id: "8121868", title: "The Response Gap", price: "9.99", slug: "response-gap" },
  { prefix: "tb", id: "9135192", title: "The Tribe Already Decided", price: "19.00", slug: "tribe" },
  { prefix: "da", id: "9135703", title: "Dark Anthropology", price: "19.90", slug: "dark-anthropology" },
  { prefix: "hundredmonth", id: "9135352", title: "How to Build a $100-a-Month Business", price: "9.99", slug: "hundred-a-month" },
  { prefix: "allpdfen", id: "8785404", title: "Bundle: All PDFs in English", price: "29.99", slug: "all-pdfs-en" },
  { prefix: "catholicon", id: "8664102", title: "Catholiconomicon", price: "19.99", slug: "catholiconomicon" },
  { prefix: "cm", id: "8285438", title: "Chaos Magick Library — 10 titles", price: "67.00", slug: "chaos-magick-library" },
  { prefix: "beginners", id: "8954232", title: "Chaos Magick for Absolute Beginners", price: "19.99", slug: "beginners" },
  { prefix: "codex", id: "8059331", title: "Codex Chaoticus", price: "19.99", slug: "codex-chaoticus" },
  { prefix: "goetia", id: "9079189", title: "Goetia: The 72 Spirits", price: "19.99", slug: "goetia" },
  { prefix: "liberlvp", id: "7144915", title: "Liber Lvpinux", price: "19.99", slug: "liber-lvpinux" },
  { prefix: "servidores", id: "7144586", title: "Manual de servidores mágicos", price: "19.99", slug: "servidores" },
  { prefix: "servitors", id: "8751184", title: "Magical Servitors", price: "19.99", slug: "servitors" },
  { prefix: "sigil", id: "9134929", title: "Sigil Magic: The Complete Method", price: "19.99", slug: "sigil-magic" },
  { prefix: "technomancy", id: "9049229", title: "Technomancy", price: "19.99", slug: "technomancy" },
  { prefix: "chaostarot", id: "8060689", title: "The Chaos Tarot", price: "9.99", slug: "chaos-tarot" },
  { prefix: "um", id: "9085288", title: "Urban Magick", price: "19.90", slug: "urban-magick" }
];

const present = new Set(readdirSync(BANNERS));
const missing = [];
PRODUCTS.forEach(p => SIZES.forEach(s => {
  if (!present.has(`${p.prefix}-${s}.png`)) missing.push(`${p.prefix}-${s}.png`);
}));
if (missing.length) {
  console.error("Faltan banners:", missing.join(", "));
  process.exit(1);
}

const nav = PRODUCTS.map(p => `<a href="#${p.slug}">${p.title}</a>`).join("\n      ");

const sections = PRODUCTS.map(p => {
  const imgs = SIZES.map(s => {
    const url = `assets/img/banners/${p.prefix}-${s}.png`;
    return `        <figure>
          <img src="${url}" alt="${p.title} — banner ${s}" width="${s.split("x")[0]}" height="${s.split("x")[1]}" loading="lazy">
          <figcaption><span class="mono">${s}</span><a href="${url}" download>descargar</a></figcaption>
        </figure>`;
  }).join("\n");

  return `    <section class="kit" id="${p.slug}">
      <h2>${p.title}</h2>
      <p class="mono">Producto ${p.id} · $${p.price} USD · comisión 60% · cupón <code>LISTA20</code> (20%)</p>
      <div class="grid">
${imgs}
      </div>
    </section>`;
}).join("\n\n");

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Materiales para afiliados | Globalcorp Company</title>
<meta name="description" content="Banners listos para usar de los 19 productos: seis tamaños por título, con la comisión y el cupón de cada uno.">
<meta name="robots" content="noindex">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/css/fonts.css">
<link rel="stylesheet" href="assets/css/styles.css">
<style>
  .kit { padding: 34px 0; border-bottom: 1px solid var(--line-soft); }
  .kit h2 { font-size: clamp(1.2rem, 2.4vw, 1.6rem); margin: 0 0 8px; }
  .kit .mono { color: var(--dim); font-size: .78rem; letter-spacing: .06em; }
  .kit code { color: var(--acid); }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 22px; margin-top: 22px; align-items: start; }
  figure { margin: 0; }
  figure img { width: 100%; height: auto; max-height: 210px; object-fit: contain; border: 1px solid var(--line); background: #0b0d0b; }
  figcaption { display: flex; justify-content: space-between; margin-top: 8px; font-size: .74rem; color: var(--dim); }
  figcaption a { color: var(--white); border-bottom: 1px solid var(--line); }
  .nav-kits { display: flex; flex-wrap: wrap; gap: 8px 16px; margin-top: 20px; font-size: .82rem; }
  .nav-kits a { color: var(--dim); }
  .nav-kits a:hover { color: var(--acid); }
</style>
</head>
<body>
<div class="classbar"><div class="wrap"><span class="mono">Globalcorp Company · Private Holdings</span><span class="mono">Affiliate kit · Rev. 2026-12</span></div></div>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="Globalcorp Company - inicio">
      <span class="brand-word"><b>Globalcorp</b><span>Company</span></span>
    </a>
  </div>
</header>
<main class="wrap">
  <section class="band">
    <h1 class="h-section" style="max-width:24ch">Banners para afiliados</h1>
    <p class="lede" style="max-width:56ch;margin-top:14px">Seis tamaños por producto. Comisión del 60% y cupón <code>LISTA20</code> en todos. Copia la imagen o descárgala; el enlace ya está en Hotmart.</p>
    <nav class="nav-kits">
      ${nav}
    </nav>
  </section>
${sections}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-bottom"><span class="mono">© <span data-year>2026</span> Globalcorp Company</span></div>
  </div>
</footer>
<script src="assets/js/main.js" defer></script>
</body>
</html>
`;

writeFileSync("kits.html", html, "utf8");
console.log(`kits.html escrito: ${PRODUCTS.length} productos, ${PRODUCTS.length * SIZES.length} banners.`);

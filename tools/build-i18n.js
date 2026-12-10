/* Builds /es/ and /pt/ from the English pages. The English pages are the input
   and are never written: an earlier version also rewrote them, which added a
   blank line per run and grew the files. A run must name the pages it may
   touch, because a full rebuild re-translates hand-written copy that is not
   recorded in the native JSON. `--all` is the deliberate override. */
const fs = require("fs");
const path = require("path");

const DIR = process.argv[2];
const MODE = process.argv[3] || "dry"; // dry | run
const SITE = "https://globalcorpcompany.com";
const ALL_PAGES = ["index.html", "productos.html", "books.html", "tools.html", "contacto.html", "privacy.html"];
const ALL = process.argv.includes("--all");
const PAGES = ALL ? ALL_PAGES : process.argv.slice(4).filter((a) => !a.startsWith("--"));
if (MODE === "run" && !PAGES.length) {
  console.error("Usage: node tools/build-i18n.js . run <page.html> [another.html] [--all]");
  console.error("Pages: " + ALL_PAGES.join(", "));
  process.exit(1);
}
const TARGETS = { es: "es", pt: "pt" };

/* Native rewrite, written by hand. Takes priority over the machine for every
   string it covers; anything missing still falls back to Google. */
const NATIVE = {};
for (const file of fs.readdirSync(__dirname).filter((f) => /^i18n-native.*\.json$/.test(f))) {
  const part = JSON.parse(fs.readFileSync(path.join(__dirname, file), "utf8"));
  for (const lang of Object.keys(part)) {
    NATIVE[lang] = Object.assign(NATIVE[lang] || {}, part[lang]);
  }
}
const NATIVE_IDX = {};
for (const l of Object.keys(NATIVE)) {
  NATIVE_IDX[l] = {};
  for (const k of Object.keys(NATIVE[l])) NATIVE_IDX[l][k.replace(/\s+/g, " ").trim()] = NATIVE[l][k];
}

/* Strings the machine gets wrong or that carry the brand. Never sent to Google. */
const OVERRIDES = {
  es: {
    "Instruments": "Instrumentos",
    "Free": "Gratis",
    "Publications": "Publicaciones",
    "Synergy": "Sinergia",
    "Position": "Postura",
    "Contact": "Contacto",
    "We do not sell answers. We sell the right to check them.": "No vendemos respuestas. Vendemos el derecho a comprobarlas.",
    "Five books. All systems, not encouragement.": "Cinco libros. Sistemas, no ánimos.",
    "All systems, not encouragement.": "Sistemas, no ánimos.",
    "Two instruments. Each one refuses to guess.": "Dos instrumentos. Ninguno se permite adivinar.",
    "Two are live. The rest are being built in the order they deserve.": "Dos están en vivo. El resto se construye en el orden que merece.",
    "Twelve instruments are free. That is not generosity — it is recruitment.": "Doce instrumentos son gratis. No es generosidad: es reclutamiento.",
    "The same price for everyone. That is the point.": "El mismo precio para todos. De eso se trata.",
    "Direct answers, before you subscribe.": "Respuestas directas, antes de suscribirte.",
    "Before you pay.": "Antes de pagar.",
    "Inspect the instruments": "Ver los instrumentos",
    "Read the doctrine": "Leer la doctrina",
    "Not a studio. Not an agency. Not available for hire.": "No es un estudio. No es una agencia. No acepta encargos.",
    "Products only": "Solo productos",
    "One substrate": "Un sustrato",
    "Every domain": "Todos los dominios",
    "No exceptions": "Sin excepciones",
    "Provenance over volume": "Procedencia sobre volumen",
    "Gaps are stated": "Los vacíos se declaran",
    "Nothing is customised": "Nada se personaliza",
    "Status": "Estado",
    "Live": "En vivo",
    "Free": "Gratis",
    "Inspect": "Ver ficha",
    "Subscribe": "Suscribirse",
    "Buy the library": "Comprar la biblioteca",
    "Buy on Hotmart": "Comprar en Hotmart",
    "Open the bundle": "Abrir el pack",
    "Globalcorp Company — data instruments with provenance": "Globalcorp Company — instrumentos de datos con procedencia",
    "Data instruments — football & sabermetrics APIs": "Instrumentos de datos — APIs de fútbol y sabermetría",
    "Books by Alejandro Quintero Ruiz": "Libros de Alejandro Quintero Ruiz",
    "Free instruments — thirteen tools, no sign-up": "Instrumentos gratis — trece herramientas, sin registro",
    "Contact — Globalcorp Company": "Contacto — Globalcorp Company",
    "Written by Alejandro Quintero Ruiz. Each one replaces an opinion with a procedure you can run again tomorrow.": "Escritos por Alejandro Quintero Ruiz. Cada uno sustituye una opinión por un procedimiento que puedes repetir mañana.",
    "Do not take our word for it. Take the record's.": "No nos creas a nosotros. Créale al registro.",
    "We do not sell answers. We sell the right to": "No vendemos respuestas. Vendemos el derecho a",
    "check": "comprobarlas",
    "them.": "",
    "are live. The rest are being built in the order they deserve.": "están en vivo. El resto se construye en el orden que merece.",
    "books. All systems, not encouragement.": "libros. Sistemas, no ánimos.",
    "instruments are free. That is not generosity — it is recruitment.": "instrumentos son gratis. No es generosidad: es reclutamiento.",
    "are shipping. More are in construction. The catalogue grows when a product is finished — not when a quarter ends.": "están en marcha. Hay más en construcción. El catálogo crece cuando un producto está terminado, no cuando termina un trimestre.",
    "instruments. Each one refuses to guess.": "instrumentos. Ninguno se permite adivinar.",
    "Three rules. They are not negotiable, and they are the reason the numbers hold.": "Tres reglas. No son negociables, y son la razón por la que las cifras se sostienen."
  },
  pt: {
    "Instruments": "Instrumentos",
    "Free": "Grátis",
    "Publications": "Publicações",
    "Synergy": "Sinergia",
    "Position": "Posição",
    "Contact": "Contato",
    "We do not sell answers. We sell the right to check them.": "Não vendemos respostas. Vendemos o direito de conferi-las.",
    "Five books. All systems, not encouragement.": "Cinco livros. Sistemas, não motivação.",
    "All systems, not encouragement.": "Sistemas, não motivação.",
    "Two instruments. Each one refuses to guess.": "Dois instrumentos. Nenhum se permite adivinhar.",
    "Two are live. The rest are being built in the order they deserve.": "Dois estão no ar. O resto é construído na ordem que merece.",
    "Twelve instruments are free. That is not generosity — it is recruitment.": "Doze instrumentos são grátis. Não é generosidade: é recrutamento.",
    "The same price for everyone. That is the point.": "O mesmo preço para todos. É exatamente esse o ponto.",
    "Direct answers, before you subscribe.": "Respostas diretas, antes de assinar.",
    "Before you pay.": "Antes de pagar.",
    "Inspect the instruments": "Ver os instrumentos",
    "Read the doctrine": "Ler a doutrina",
    "Not a studio. Not an agency. Not available for hire.": "Não é um estúdio. Não é uma agência. Não aceita encomendas.",
    "Products only": "Só produtos",
    "One substrate": "Um substrato",
    "Every domain": "Todos os domínios",
    "No exceptions": "Sem exceções",
    "Provenance over volume": "Procedência sobre volume",
    "Gaps are stated": "As lacunas são declaradas",
    "Nothing is customised": "Nada é personalizado",
    "Status": "Status",
    "Live": "No ar",
    "Inspect": "Ver ficha",
    "Subscribe": "Assinar",
    "Buy the library": "Comprar a biblioteca",
    "Buy on Hotmart": "Comprar na Hotmart",
    "Open the bundle": "Abrir o pacote",
    "Globalcorp Company — data instruments with provenance": "Globalcorp Company — instrumentos de dados com procedência",
    "Data instruments — football & sabermetrics APIs": "Instrumentos de dados — APIs de futebol e sabermetria",
    "Books by Alejandro Quintero Ruiz": "Livros de Alejandro Quintero Ruiz",
    "Free instruments — thirteen tools, no sign-up": "Instrumentos grátis — treze ferramentas, sem cadastro",
    "Contact — Globalcorp Company": "Contato — Globalcorp Company",
    "Written by Alejandro Quintero Ruiz. Each one replaces an opinion with a procedure you can run again tomorrow.": "Escritos por Alejandro Quintero Ruiz. Cada um substitui uma opinião por um procedimento que você pode repetir amanhã.",
    "Do not take our word for it. Take the record's.": "Não acredite na nossa palavra. Acredite no registro.",
    "We do not sell answers. We sell the right to": "Não vendemos respostas. Vendemos o direito de",
    "check": "conferi-las",
    "them.": "",
    "are live. The rest are being built in the order they deserve.": "estão no ar. O resto é construído na ordem que merece.",
    "books. All systems, not encouragement.": "livros. Sistemas, não motivação.",
    "instruments are free. That is not generosity — it is recruitment.": "instrumentos são grátis. Não é generosidade: é recrutamento.",
    "are shipping. More are in construction. The catalogue grows when a product is finished — not when a quarter ends.": "estão no ar. Há mais em construção. O catálogo cresce quando um produto fica pronto, não quando termina um trimestre.",
    "instruments. Each one refuses to guess.": "instrumentos. Nenhum se permite adivinhar.",
    "Three rules. They are not negotiable, and they are the reason the numbers hold.": "Três regras. Não são negociáveis, e são a razão pela qual os números se sustentam."
  }
};

/* Never translated: proper names, codes, units. */
const KEEP = new Set([
  "Globalcorp Company", "Globalcorp", "Company", "Hotmart", "RapidAPI", "Google",
  "SLS Sabermetrics", "All Football Soccer Info API", "The Operator's Library",
  "Poker 52 — The Statistical Method", "The Response Gap — The 0.3 Seconds That Control Your Life",
  "The Tribe Already Decided — Anthropology Applied to Marketing",
  "How to Build a $100-a-Month Business on Autopilot",
  "Dark Anthropology: The 12 Laws of Social Power",
  "CARTAS", "RITE", "RENTA", "EN", "ES", "PT", "USD", "J1–J5", "PDF", "EPUB", "Basic", "Pro", "Ultra", "Mega"
]);

const cacheFile = path.join(process.env.TEMP || ".", "gc-i18n-cache.json");
let cache = {};
if (fs.existsSync(cacheFile)) { try { cache = JSON.parse(fs.readFileSync(cacheFile, "utf8")); } catch (e) { cache = {}; } }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clean = (s) => s.replace(/[\u200b\u200c\u200d\ufeff]/g, "").replace(/[ \t]+([.,;:!?])/g, "$1");

async function api(text, lang) {
  const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=" +
    lang + "&dt=t&q=" + encodeURIComponent(text);
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(url);
      if (res.status === 429) { await sleep(2500 * (attempt + 1)); continue; }
      if (!res.ok) { await sleep(800); continue; }
      const data = await res.json();
      return data[0].map((chunk) => chunk[0]).join("");
    } catch (e) { await sleep(800); }
  }
  return null;
}

let calls = 0;
async function tr(text, lang) {
  if (!text || !/[A-Za-z]/.test(text)) return text;
  if (KEEP.has(text.trim())) return text;
  const nat = NATIVE_IDX[lang] && NATIVE_IDX[lang][text.replace(/\s+/g, " ").trim()];
  if (nat) return nat;
  const ov = OVERRIDES[lang] && OVERRIDES[lang][text];
  if (ov !== undefined) return ov;
  const key = lang + "|" + text;
  if (cache[key]) return clean(cache[key]);
  if (MODE === "dry") { calls++; return text; }
  let out = await api(text, lang);
  if (!out) { console.log("  !! untranslated: " + text.slice(0, 60)); return text; }
  out = clean(out);
  cache[key] = out;
  calls++;
  if (calls % 25 === 0) { fs.writeFileSync(cacheFile, JSON.stringify(cache)); await sleep(200); }
  await sleep(110);
  return out;
}

/* ---- page surgery ------------------------------------------------------- */

function splitTags(html) {
  return html.split(/(<[^>]+>)/);
}

async function translateText(html, lang) {
  const parts = splitTags(html);
  let inSkip = 0;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (p.startsWith("<")) {
      if (/^<(script|style|code)\b/i.test(p)) inSkip++;
      else if (/^<\/(script|style|code)>/i.test(p)) inSkip = Math.max(0, inSkip - 1);
      continue;
    }
    if (inSkip) continue;
    const raw = p.trim();
    if (raw.length < 2 || raw.includes("&")) continue;   // entities and fragments: leave alone
    if (!/[A-Za-z]/.test(raw)) continue;
    if (/^\/[A-Za-z0-9_{}\/.-]+(\s*·\s*\/[A-Za-z0-9_{}\/.-]*)+$/.test(raw)) continue; // API paths
    const out = await tr(raw, lang);
    if (out !== raw) parts[i] = p.replace(raw, out);
  }
  return parts.join("");
}

async function translateAttrs(html, lang) {
  const jobs = [
    /(<meta name="description" content=")([^"]*)(">)/g,
    /(<meta property="og:title" content=")([^"]*)(">)/g,
    /(<meta property="og:description" content=")([^"]*)(">)/g,
    /(<img\b[^>]*\balt=")([^"]*)(")/g,
    /(\baria-label=")([^"]*)(")/g
  ];
  for (const re of jobs) {
    const found = [...html.matchAll(re)];
    for (const m of found) {
      const out = await tr(m[2], lang);
      if (out !== m[2]) html = html.replace(m[0], m[1] + out + m[3]);
    }
  }
  return html;
}

function localizedJsonLd(html, lang) {
  return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (all, a, body, c) => {
    let json;
    try { json = JSON.parse(body); } catch (e) { return all; }
    const walk = (node) => {
      if (Array.isArray(node)) return node.forEach(walk);
      if (!node || typeof node !== "object") return;
      for (const key of Object.keys(node)) {
        if (["name", "description", "jobTitle"].includes(key) && typeof node[key] === "string") {
          const ov = OVERRIDES[lang] && OVERRIDES[lang][node[key]];
          node[key] = ov || cache[lang + "|" + node[key]] || node[key];
        } else if (key === "inLanguage") {
          node[key] = lang === "pt" ? "pt-BR" : lang;
        } else if (typeof node[key] === "string" && node[key].startsWith(SITE)) {
          node[key] = node[key].replace(SITE + "/", SITE + "/" + lang + "/");
        } else {
          walk(node[key]);
        }
      }
    };
    walk(json);
    return a + "\n" + JSON.stringify(json, null, 2) + "\n" + c;
  });
}

function rewritePaths(html, lang) {
  return html.replace(/\b(href|src)="([^"]+)"/g, (all, attr, value) => {
    if (/^(https?:|mailto:|#|data:)/.test(value)) return all;
    if (value.startsWith("assets/")) return ` ${attr}="/${value}"`;
    if (value.startsWith("index.html")) return ` ${attr}="/${lang}/${value.slice("index.html".length)}"`;
    if (/^[\w.-]+\.html/.test(value)) return ` ${attr}="/${lang}/${value}"`;
    return all;
  });
}

const URL_FOR = null;

/* Page titles carry entities, so they bypass the text-node pipeline and are set here. */
const TITLES = {
  en: {
    "index.html": "Globalcorp Company — data instruments with provenance",
    "productos.html": "Data instruments — football &amp; sabermetrics APIs",
    "books.html": "Books by Alejandro Quintero Ruiz",
    "tools.html": "Free instruments — thirteen tools, no sign-up",
    "contacto.html": "Contact — Globalcorp Company",
    "privacy.html": "Privacy — Globalcorp Company"
  },
  es: {
    "index.html": "Globalcorp Company — instrumentos de datos con procedencia",
    "productos.html": "Instrumentos de datos — APIs de fútbol y sabermetría",
    "books.html": "Libros de Alejandro Quintero Ruiz",
    "tools.html": "Instrumentos gratis — trece herramientas, sin registro",
    "contacto.html": "Contacto — Globalcorp Company",
    "privacy.html": "Privacidad — Globalcorp Company"
  },
  pt: {
    "index.html": "Globalcorp Company — instrumentos de dados com procedência",
    "productos.html": "Instrumentos de dados — APIs de futebol e sabermetria",
    "books.html": "Livros de Alejandro Quintero Ruiz",
    "tools.html": "Instrumentos grátis — treze ferramentas, sem cadastro",
    "contacto.html": "Contato — Globalcorp Company",
    "privacy.html": "Privacidade — Globalcorp Company"
  }
};

const urlFor = (lang, page) => lang === "en"
  ? (page === "index.html" ? "/" : "/" + page)
  : "/" + lang + "/" + (page === "index.html" ? "" : page);

/* Figures are written by the script at runtime: money and counts must not be
   translated by the machine, only the counter words. */
const NUMERIC_FIGURES = ["listTotal", "bundle", "bundleUsd", "saving", "titles", "freeToolsNum"];

function alignFigures(html, source) {
  const esc = (k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const val = (h, key) => {
    const m = h.match(new RegExp('data-figure="' + esc(key) + '"[^>]*>([^<]*)<'));
    return m ? m[1] : null;
  };
  const setValue = (h, key, v) => h.replace(
    new RegExp('(data-figure="' + esc(key) + '"[^>]*>)[^<]*(<)', "g"),
    (all, pre, post) => pre + v + post
  );
  for (const k of NUMERIC_FIGURES) {
    const v = val(source, k);
    if (v != null) html = setValue(html, k, v);
  }
  const priceKeys = [...source.matchAll(/data-figure="(price:[^"]+)"/g)].map((m) => m[1]);
  for (const k of priceKeys) {
    const v = val(source, k);
    if (v != null) html = setValue(html, k, v);
  }
  return html;
}

/* Fragment translation breaks articles and deixis. These are the exact repairs,
   each justified by the Spanish or Portuguese of the surrounding sentence. */
const FIXES = {
  es: [
    ["La biblioteca del operador: todo ", "La Biblioteca del Operador: los "],
    ["<p>El <span data-figure=\"books\">cinco</span> títulos juntos", "<p>Los <span data-figure=\"books\">cinco</span> títulos juntos"],
    ["El <span data-figure=\"books\">cinco</span> libros en esta página", "Los <span data-figure=\"books\">cinco</span> libros en esta página"],
    ["los <span data-figure=\"books\">cinco</span> los títulos cuestan", "los <span data-figure=\"books\">cinco</span> títulos cuestan"],
    ["</strong>. la biblioteca es", "</strong>. La biblioteca es"],
    ["Manojo · ", "Pack · "],
    [" vivir · 0 con un muro de pago", " en vivo · 0 con paywall"],
    ["Every market is full of people mid-passage. El marketing llega con un folleto; La antropología llega con un método.", "Todo mercado está lleno de gente a mitad de un tránsito. El marketing llega con un folleto; la antropología llega con un método."],
    ["No 10.000 dólares. 103,73 dólares en 28 días", "No 10.000 dólares al mes. 103,73 dólares en 28 días"],
    ["viaja con cada disco. Puede volver a derivar el número sin preguntarnos.", "viajan con cada registro. Puedes volver a derivar el número sin preguntarnos."],
    ["el resto estan marcados", "el resto está marcado"],
    ["No conlleva probabilidades reales ni objetivos esperados.", "No incluye cuotas en vivo ni goles esperados."],
    ["Verifique la fecha antes de suscribirse; si es viejo no pagues.", "Comprueba la fecha antes de suscribirte; si está desactualizada, no pagues."],
    ["la junta pública de SLS API", "el tablero público de la API de SLS"],
    ["Sin cuenta, no se puede subir a un servidor.", "Sin cuenta y sin subir nada a un servidor."],
    ["quince días naturales", "quince días calendario"],
    ["Poker 52 · La tribu ya ha decidido · La brecha de respuesta", "Poker 52 · The Tribe Already Decided · The Response Gap"],
    ["El negocio de 100 dólares al mes · Antropología oscura", "How to Build a $100-a-Month Business · Dark Anthropology"],
    ["USD 59,00 frente a USD 83,87", "USD 59.00 frente a USD 83.87"],
    ["puede verificar usted mismo", "puedes verificar tú mismo"],
    ["Los niveles SLS son $0, $9,99, $49 y $199; Los niveles de fútbol cuestan $0, $29,99, $79 y $199.", "Los niveles de SLS son $0, $9.99, $49 y $199; los de fútbol, $0, $29.99, $79 y $199."],
    ["Veinticinco puntos finales.", "25 endpoints."],
    ["en 25 puntos finales", "en 25 endpoints"],
    ["Se publica ahora. Hasta que esté completo", "En publicación. Hasta que esté completo"]
  ],
  pt: [
    ["A Biblioteca do Operador - tudo ", "A Biblioteca do Operador: os "],
    ["<p>O <span data-figure=\"books\">cinco</span> títulos juntos", "<p>Os <span data-figure=\"books\">cinco</span> títulos juntos"],
    ["O <span data-figure=\"books\">cinco</span> livros nesta página", "Os <span data-figure=\"books\">cinco</span> livros nesta página"],
    ["Comprei um por um, o <span data-figure=\"books\">cinco</span> custo dos títulos", "Comprados um por um, os <span data-figure=\"books\">cinco</span> títulos custam"],
    [" ao vivo · 0 com acesso pago", " no ar · 0 com paywall"],
    ["O desporto foi o primeiro", "O esporte foi o primeiro"],
    ["não faz licitações para obras", "não faz propostas para projetos"],
    ["viajar com cada registro. Você pode derivar novamente o número sem nos perguntar.", "viajam com cada registro. Você pode derivar o número de novo sem nos perguntar."],
    ["Não carrega probabilidades ao vivo e nem gols esperados.", "Não inclui odds ao vivo nem gols esperados."],
    ["se for antigo, não pague", "se estiver desatualizada, não pague"],
    ["Não $ 10.000.", "Não US$ 10.000."],
    ["Poker 52 · A tribo já decidiu · A lacuna de resposta", "Poker 52 · The Tribe Already Decided · The Response Gap"],
    ["O negócio de US$ 100 por mês · Antropologia obscura", "How to Build a $100-a-Month Business · Dark Anthropology"],
    ["US$ 59,00 contra US$ 83,87", "USD 59.00 contra USD 83.87"],
    ["RITO – reconhecer", "RITE — reconhecer"],
    ["Sendo publicado agora.", "Em publicação."],
    ["Vinte e cinco pontos finais.", "25 endpoints."],
    ["em 25 endpoints", "em 25 endpoints"],
    ["Uma bela superfície sobre um conjunto de dados fino", "Uma bela superfície sobre dados rasos"]
  ]
};


const FLAGS = {
  es: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="3" height="1" fill="#FCD116"/><rect y="1" width="3" height=".5" fill="#003893"/><rect y="1.5" width="3" height=".5" fill="#CE1126"/></svg>',
  pt: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="3" height="2" fill="#009C3B"/><path d="M1.5 .18 L2.82 1 L1.5 1.82 L.18 1Z" fill="#FFDF00"/><circle cx="1.5" cy="1" r=".44" fill="#002776"/></svg>',
  en: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="3" height="2" fill="#fff"/><g fill="#B22234"><rect width="3" height=".154"/><rect y=".308" width="3" height=".154"/><rect y=".615" width="3" height=".154"/><rect y=".923" width="3" height=".154"/><rect y="1.231" width="3" height=".154"/><rect y="1.538" width="3" height=".154"/><rect y="1.846" width="3" height=".154"/></g><rect width="1.2" height="1.077" fill="#3C3B6E"/></svg>'
};
const LABEL = { es: "Español", pt: "Português", en: "English" };
const HREFLANG = { es: "es", pt: "pt-BR", en: "en" };

function switcher(page, current) {
  return ["es", "pt", "en"].map((l) => {
    const href = urlFor(l, page);
    const active = l === current ? ' aria-current="page"' : "";
    return '<a href="' + href + '" hreflang="' + HREFLANG[l] + '" lang="' + HREFLANG[l] + '" title="' + LABEL[l] + '"' + active + ">" + FLAGS[l] + "<span>" + l.toUpperCase() + "</span></a>";
  }).join("");
}

function hreflangLinks(page) {
  return ["en", "es", "pt"].map((l) => {
    const hl = HREFLANG[l];
    return '<link rel="alternate" hreflang="' + hl + '" href="' + SITE + urlFor(l, page) + '">';
  }).concat(['<link rel="alternate" hreflang="x-default" href="' + SITE + urlFor("en", page) + '">']).join("\n");
}

function withCommon(html, page, lang) {
  // idempotent: drop anything a previous run added
  html = html.replace(/\n<link rel="alternate" hreflang="[^"]*" href="[^"]*">/g, "");
  html = html.replace(/\n<meta property="og:locale" content="[^"]*">/g, "");
  html = html.replace(/\n[ \t]*<div class="lang-switch">[\s\S]*?<\/div>/g, "");
  // language attribute
  html = html.replace(/<html lang="[^"]*">/, '<html lang="' + (lang === "pt" ? "pt-BR" : lang === "es" ? "es" : "en") + '">');
  // canonical
  html = html.replace(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + SITE + urlFor(lang, page) + '">');
  // og:url + og:locale
  html = html.replace(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + SITE + urlFor(lang, page) + '">');
  html = html.replace(/(<\/head>)/, '<meta property="og:locale" content="' + (lang === "es" ? "es_CO" : lang === "pt" ? "pt_BR" : "en_US") + '">\n' + hreflangLinks(page) + "\n$1");
  // titles: entities keep them out of the translation pipeline
  const title = TITLES[lang] && TITLES[lang][page];
  if (title) {
    html = html.replace(/<title>[\s\S]*?<\/title>/, "<title>" + title + "</title>");
    html = html.replace(/(<meta property="og:title" content=")[^"]*(">)/, (all, a, b) => a + title + b);
  }
  // switcher inside the nav
  html = html.replace(/(<\/nav>)/, '<div class="lang-switch">' + switcher(page, lang) + "</div>\n    $1");
  return html;
}

/* Lines added and removed against what is already committed. A rebuild that
   touches a page must say how much it rewrote, so a regression is visible in
   the console instead of only in `git diff`. */
function changeStats(next, prev) {
  if (!fs.existsSync(prev)) return " (new file)";
  const count = (text) => {
    const m = new Map();
    for (const line of text.split(/\r?\n/)) m.set(line, (m.get(line) || 0) + 1);
    return m;
  };
  const a = count(fs.readFileSync(prev, "utf8"));
  const b = count(next);
  let added = 0, removed = 0;
  for (const [line, n] of b) added += Math.max(0, n - (a.get(line) || 0));
  for (const [line, n] of a) removed += Math.max(0, n - (b.get(line) || 0));
  return " (+" + added + " -" + removed + ")";
}

(async () => {
  for (const page of PAGES) {
    const src = fs.readFileSync(path.join(DIR, page), "utf8");
    for (const lang of Object.keys(TARGETS)) {
      let html = await translateText(src, lang);
      html = await translateAttrs(html, lang);
      html = rewritePaths(html, lang);
      html = withCommon(html, page, lang);
      html = localizedJsonLd(html, lang);
      html = alignFigures(html, src);
      for (const [from, to] of FIXES[lang] || []) html = html.split(from).join(to);
      html = html.replace(/[\u200b\u200c\u200d\ufeff]/g, "");
      const out = path.join(DIR, lang, page);
      if (MODE !== "dry") {
        fs.mkdirSync(path.join(DIR, lang), { recursive: true });
        const stats = changeStats(html, out);
        fs.writeFileSync(out, html);
        console.log(`${lang}/${page}: written${stats}`);
      } else {
        console.log(`${lang}/${page}: dry`);
      }
    }
  }
  if (MODE !== "dry") fs.writeFileSync(cacheFile, JSON.stringify(cache));
  console.log("calls: " + calls + ", cached entries: " + Object.keys(cache).length);
})();

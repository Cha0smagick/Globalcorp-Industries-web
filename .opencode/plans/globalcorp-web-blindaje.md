# Plan atómico — Globalcorp Industries: publicar, blindar y posicionar

Slug: `globalcorp-web-blindaje`
Repo: `Cha0smagick/Globalcorp-Industries-web` (público, rama `main`, HTML estático sin build)
Fecha: 2026-11-30
Jurisdicción: **Colombia** (confirmada por los precios en COP de Hotmart)

---

## 0. Estado verificado (ejecutado, no supuesto)

| Comprobación | Fuente | Resultado real |
|---|---|---|
| Sitio en vivo | `GET cha0smagick.github.io/Globalcorp-Industries-web/` | **200** (desde 2026-11-30 16:06 UTC) |
| Workflow de despliegue | `api.github.com/.../actions/runs` | **`Deploy to GitHub Pages` → success** |
| Rutas | `GET` de 5 rutas | 4×200 + 1×404 propio |
| `globalcorp.solutions` | `Resolve-DnsName` | **NXDOMAIN** |
| `sls-sabermetrics.dev` | `Resolve-DnsName` | **NXDOMAIN → el correo rebota** |
| `sls-sabermetrics.onrender.com/docs` | `GET` | **200 en 17.392 ms** |
| API 1 `sls-sabermetrics` | ficha RapidAPI | Popularity 8.6 · 272 ms · **Test N/A** · **Documentation: not set** · **1 suscriptor** |
| API 2 `all-football-soccer-info-api` | ficha RapidAPI | Popularity 9.1 · **1591 ms** · **Test 29%** · **1 suscriptor** |
| Libro 1 | `pay.hotmart.com/N108724985G` | **POKER 52 — The Statistical Method** · $ 92.169 COP |
| Libro 2 | `hotmart.com/.../V106730857R` | **THE RESPONSE GAP — The 0.3 Seconds That Control Your Life** · $ 36.847 COP · garantía 7 días |
| Productor en Hotmart | checkout de POKER 52 | **"Magia Caotica: Magia del Caos Práctica"** — no Globalcorp |
| Otros productos del mismo productor | bloque "Other products" | Goetia · The Chaos Tarot · Codex Chaoticus · TECHNOMANCY · Manual de servidores mágicos |
| Terceros en el sitio | grep de `<link>`/`<script>` | Google Fonts (2 hosts) |

**Diagnóstico del 404:** Pages está en *Source = GitHub Actions* y no hay ningún workflow. No se publica nada. Los archivos sí están subidos.

---

## 1. Corrección de alcance (el plan anterior quedó obsoleto)

Cuatro respuestas del cliente invalidan la base del sitio actual:

1. **No es una agencia.** No se venden servicios de desarrollo a terceros. La empresa crea y vende **sus propios productos**. `servicios.html` entero y los 4 packs de `productos.html` describen un negocio que no existe.
2. **El catálogo real** son 2 APIs en RapidAPI, 2 libros en Hotmart, y apps en Play Store cuando existan.
3. **Idioma:** todo en inglés, con widget de Google Translate y banderas para el resto.
4. **País:** Colombia. Se cae todo el aparato RGPD/LSSI y entra el Estatuto del Consumidor.

> Consecuencia: no es una corrección de 40 tareas sobre el sitio. Es **rehacer el contenido conservando el sistema visual**, que sí es válido (paleta oscura `#08090C` / `#FF5522`, tipografía, componentes).

---

## 2. Supuestos

| # | Supuesto | Comprobación | Si falla |
|---|---|---|---|
| S1 | Hay admin del repo | T01 en verde | Sin admin no hay despliegue |
| S2 | La empresa es una persona jurídica colombiana con NIT | El cliente aporta RUT/Cámara de Comercio | Si es persona natural, el aviso legal cambia de razón social a nombre y cédula |
| S3 | El dominio se compra más adelante en Hostinger (`globalcorpindustries.com` o `globalcorp.com`) | El cliente confirma cuál | Se queda en `cha0smagick.github.io/...` y todas las URLs absolutas se reescriben |
| S4 | Los 2 libros son de la misma empresa que la web | El cliente confirma | Si no, los libros salen del sitio y la línea de negocio "libros" desaparece |
| S5 | Las 2 APIs son propias, no reventa | El cliente confirma | Cambia el `author`/`provider` de los datos estructurados |
| S6 | No se procesan pagos en el sitio | Revisión del código | Si se añaden, entran PCI-DSS y pasarela propia |
| S7 | Hay correo corporativo operativo | Enviar y recibir una prueba | Sin correo no se publica |
| S8 | El widget de traducción se acepta como tercero | Decisión del cliente | Alternativa: solo inglés + español estático |

---

## 3. Hallazgos

### P0 — Bloqueantes

- **H01** Sitio en 404: falta el workflow de despliegue.
- **H02** Dos correos publicados rebotan: `contacto@globalcorp.solutions` (12 `mailto:` en 4 páginas) y `soporte@sls-sabermetrics.dev`.
- **H03** El sitio describe una agencia de servicios. La empresa vende productos propios. Toda la propuesta de valor es falsa.
- **H04** **Conflicto de marca:** los 2 libros se venden bajo el productor Hotmart *"Magia Caotica: Magia del Caos Práctica"*, la misma cuenta que vende Goetia, The Chaos Tarot y Codex Chaoticus. Enlazar desde un sitio corporativo de software expone al visitante a ese catálogo en el bloque "Other products from the creator".
- **H05** `sls-sabermetrics` tiene **"Documentation is not set"**. RapidAPI avisa en la ficha de que eso frena la suscripción. Es el mayor bloqueante de conversión del negocio, por encima de la web.
- **H06** La API de fútbol muestra **Test 29%** y **1591 ms** en su ficha pública.
- **H07** No hay canal de atención con **número de radicado, fecha, hora y seguimiento**, exigido por el art. 50 lit. g) de la Ley 1480 de 2011 tal como lo modificó la **Ley 2439 de 2024** (vigente desde 18-abr-2025). Un `mailto:` no cumple.
- **H08** `og:image` con ruta relativa: Open Graph exige URL absoluta.

### P1 — Legal (Colombia)

- **H09** No existe **Política de Tratamiento de Datos Personales** (Ley 1581 de 2012 y Decreto 1377 de 2013). Es obligatoria y debe estar publicada y enlazada.
- **H10** No hay **Registro Nacional de Bases de Datos (RNBD)** ante la SIC. Si se recolecta cualquier dato personal, es obligatorio inscribir la base.
- **H11** No existe aviso de identificación del proveedor (nombre o razón social, NIT, domicilio, correo, teléfono).
- **H12** No se informa el **derecho de retracto**: 5 días hábiles (art. 47 Ley 1480), con devolución del dinero en máximo **15 días calendario** para comercio electrónico (Ley 2439/2024, confirmado por Corte Constitucional C-192 de 2026). El art. 46.4 obliga a informarlo **antes** de la compra.
- **H13** No se declara la garantía de 7 días que Hotmart ya ofrece en THE RESPONSE GAP.
- **H14** No hay términos y condiciones de uso del sitio ni de los productos digitales.
- **H15** No hay declaración de cookies, y el widget de traducción de Google introduce cookies de terceros.
- **H16** No hay declaración de accesibilidad.
- **H17** **Google Fonts por CDN**: transmite IP a EE. UU. en cada visita. Para visitantes de la UE es el riesgo documentado (LG München I, 3 O 17493/20). Autoalojar lo elimina y además quita el único tercero actual.
- **H18** No se informa que Hotmart y Google son los vendedores y quién factura.

### P1 — E-E-A-T y entidad

- **H19** JSON-LD `Organization` sin `url`, `logo`, `sameAs`, `address`, `foundingDate`, `@id`.
- **H20** Sin `WebSite`, `BreadcrumbList`, `Product`, `Offer` ni `FAQPage`.
- **H21** No hay página de empresa: quién está detrás, qué construye, con qué criterio. Sin autor, sin credenciales, sin historial.
- **H22** Sin `sameAs` verificable: ni RapidAPI, ni Hotmart, ni Play Store, ni GitHub.
- **H23** Cero páginas de contenido citable.
- **H24** **Dos nombres para un producto:** "All Football Soccer Info API" en el título, "OpenFootball API" en el cuerpo.
- **H25** Sin `author` ni `dateModified`.
- **H26** No se declara que es una **empresa privada**, que el cliente pidió explícitamente.

### P1 — SEO técnico

- **H27** Sin `sitemap.xml`.
- **H28** `robots.txt` sin línea `Sitemap:`.
- **H29** Cero `rel="canonical"`.
- **H30** Sin `og:url`, sin `twitter:title/description/image`, sin `og:image:width/height/alt`.
- **H31** URLs con `.html`. Cambiar slugs ahora cuesta 4 archivos; después cuesta redirects.
- **H32** Una sola imagen OG para todo el sitio.
- **H33** Sin `manifest.webmanifest`, sin `apple-touch-icon`, sin iconos 192/512.
- **H34** Cero enlaces a los productos reales: ni RapidAPI, ni Hotmart, ni Play Store. Un visitante no puede comprar nada.

### P1 — AEO / GEO

- **H35** Los H2 son lemas ("Tres formas de resolverlo"), no preguntas. Estudio U. Toronto 2026 (158.099 respuestas): coincidencia título↔pregunta **+14,1%** de citas; mejor párrafo↔pregunta **+15,5%**.
- **H36** Cero contenido definicional citable.
- **H37** Cero menciones de terceros. La mayoría de citas de motores generativos vienen de medios ganados.
- **H38** **Los precios existen y son públicos** ($92.169 y $36.847 COP; $0/9,99/49/199 y $0/29,99/79/199 USD) y el sitio no los muestra: dice "A cotización" cuatro veces.

### P2 — UX y estética

- **H39** CTA principal = `mailto:`; en móvil sin cliente de correo no hace nada.
- **H40** `action="mailto:"` como fallback: si JS falla, el envío es errático.
- **H41** Cero prueba social verificable.
- **H42** Contraste de `--muted` sobre `#08090C` sin verificar contra WCAG AA 4,5:1.
- **H43** `color-scheme: dark` solo en `404.html`.
- **H44** 404 con navegación incompleta.
- **H45** No hay selector de idioma, pese a que el sitio se vende como internacional.

### P3 — Operación

- **H46** Sin CI: nada valida HTML, enlaces ni Lighthouse en cada push.
- **H47** `README.md` desactualizado (dice que el sitemap "aún no se ha creado").
- **H48** Sin `security.txt`.
- **H49** GitHub Pages no permite cabeceras HTTP personalizadas (CSP, HSTS, X-Frame-Options). Limitación estructural a documentar.

### P4 — Producto

- **H50** **1 suscriptor** en cada API. El problema no es la web: es el producto y su presentación.
- **H51** Cold start de 17,4 s en la documentación de SLS (plan gratuito de Render).
- **H52** `sls-sabermetrics` arrastra un plan `BASIC Deprecated` en su tabla de precios: confunde y parece abandono.
- **H53** Ninguna de las dos APIs tiene changelog, página de estado ni ejemplo de respuesta publicado.

---

## 4. Decisiones de diseño (y lo que se descarta a propósito)

| Descartado | Motivo |
|---|---|
| `llms.txt` | Google lo ignora por documentación propia (dic-2025). Ahrefs midió 137.210 dominios: 97% reciben 0 lecturas. |
| Framework, CMS o generador | El sitio es HTML plano y funciona. `shortcut: una carpeta por producto, migrar a generador a partir de ~10 productos.` |
| Pasarela de pago propia | RapidAPI, Hotmart y Google ya cobran, facturan y gestionan devoluciones. Añadir Stripe obligaría a PCI-DSS y a facturación propia. |
| Blog | No. 4–6 páginas que responden preguntas reales, reutilizando el CSS. |
| Schema como truco GEO | Ahrefs diff-in-diff (1.885 páginas): −4,6% citas en AI Overviews, sin efecto en el resto. Se implementa por rich results y desambiguación de entidad. |
| Banner de cookies "por si acaso" | Sin analítica ni fuentes de Google no hay cookies. El banner se añade **solo** si entra el widget de traducción, y entonces es un gate previo, no un aviso. |
| Servicios de agencia | El negocio no los vende. `servicios.html` se retira entero. |
| Separar los libros en otra web | Duplica mantenimiento y mata la señal de entidad. Se resuelve con la decisión de marca (T17). |

---

## 4b. Dirección visual y de voz (decidida 2026-11-30)

**Paleta**: `#050605` (void), `#0A0C0A` (panel), `#1E221E` (hairline), `#F4F6F2` (white), `#8B948B` (dim), **`#A8FF00` (acid)**. Un solo acento, usado en 3–5 puntos por página. Sin sombras, sin degradados, sin bordes redondeados.

**Marca**: **oficial desde 2026-11-30** — globo de meridiano y paralelo comprimido entre dos mordazas que se cierran desde izquierda y derecha. `assets/img/mark.svg` (36 px de cabecera), `favicon.svg` (globo sólido sobre negro), iconos 180/192/512 y `og.jpg`.

**Emblema**: globo terráqueo cernido por dos manos, `assets/img/emblem-hands.png`. Solo uso grande — sección Synergy, tarjetas sociales, cubiertas. Nunca como favicon: a menos de 48 px se convierte en mancha.

*Se descartaron 8 variantes geométricas de manos dibujadas a mano y 4 generadas con Flux: las geométricas leen como maquinaria y las generadas tienen ruido de hatching que sobrevive al umbral. La mano funciona como ilustración, el glifo como marca.*

**Tipografía**: Space Grotesk 600 (display, tracking −0,04 em), Instrument Sans 400/500 (cuerpo), JetBrains Mono 400 (etiquetas, cifras, metadatos). Autoalojadas: 3 archivos variables, 58 KB totales, cero peticiones a Google.

**Componentes**: barra de clasificación superior; cabecera sticky con hairlines; rejilla vertical de fondo al 3%; secciones numeradas `01 — …`; estadísticas con cifras tabulares; cinta de doctrina en movimiento; tarjetas sin radio; listas de doctrina con numeral ácido.

**Voz**: declarativa, presente, sin adjetivos. Segunda persona fría. Cifras en lugar de elogios. La limitación se publica como característica. Prohibido: "empower", "seamless", "cutting-edge", "unlock", "journey", "solutions", "passionate", "elevate", "in the ever-evolving landscape", signos de exclamación, emoji.

**Regla dura de la voz**: el tono puede ser hostil; **los hechos no cambian**. Cada cifra publicada es verificable contra RapidAPI o Hotmart. Ninguna promesa que no se pueda sostener.

---

## 4c. El perímetro gratuito (auditado 2026-11-30)

14 repositorios declarados por el cliente. Verificado contra la API de GitHub y contra la URL en vivo:

| Repo | En vivo | Estado |
|---|---|---|
| `sls-sabermetrics-dashboard` | 200 | Publicado |
| `professor-pig-sabermetrics-website` | 200 | Publicado |
| `Baloto-oracle` | 200 | Publicado |
| `adsense-potential-money-web` | 200 | Publicado — **su canónica apunta a `adsense-auditor-3kh.pages.dev`, no a github.io** |
| `aprende-estadistica-online-gratis-web` | 200 | Publicado |
| `Chesslord-aprende-a-jugar-ajedrez-web` | 200 | Publicado |
| `web-matematica-basica-y-pensamiento-matematico` | 200 | Publicado |
| `Curso-completo-de-matematica-avanzada-web` | 200 | Publicado |
| `beat-the-dealer-web-learn-poker-for-free` | 200 | Publicado — **`<title>` y publisher dicen `cha0smagicklabs.com`** |
| `free-image-tools-web` | 200 | Publicado — **schema `publisher: Cha0smagickLabs`** |
| `free-video-downloader-web` | 200 | Publicado |
| `union-tecnocratica-colombiana` | 200 | Publicado |
| `Aprende-a-jugar-poker-web` | **404** | **Pages desactivado** (`/pages` → 404, sin workflows, rama `main`, lenguaje Astro) |
| `Donkey-punch` | **404** | **Pages desactivado** (`has_pages: false`, sin workflows) |

**Tareas derivadas:**

- [ ] **T55 · Publicar los 2 repositorios apagados**
  `Aprende-a-jugar-poker-web` necesita build de Astro → workflow de Pages. `Donkey-punch` necesita Pages activado y una salida estática. Hasta entonces no aparecen en el catálogo: un enlace muerto rompe la doctrina "los huecos se publican".
  *Aceptación:* ambas URLs responden 200 y entran en `tools.html`.

- [ ] **T56 · Unificar la canónica del auditor AdSense**
  `github.io/adsense-potential-money-web` y `adsense-auditor-3kh.pages.dev` sirven lo mismo con canónicas cruzadas. Elegir una y redirigir la otra.
  *Aceptación:* una sola URL canónica responde y la otra redirige.

- [ ] **T57 · Quitar la marca ajena de 2 herramientas**
  `beat-the-dealer` y `free-image-tools` publican `ChaosmagickLabs` / `cha0smagicklabs.com` en `<title>` y en el schema `publisher`. Sustituir por `Globalcorp Industries` para no romper la desambiguación de entidad — el mismo problema que H04 con Hotmart.
  *Aceptación:* cero ocurrencias de `ChaosmagickLabs` en el `<head>` de las dos páginas.

- [ ] **T58 · Idioma del perímetro**
  10 de las 12 herramientas están solo en español, con una web en inglés. Se marcan con chip `ES` para que nadie aterrice engañado. Traducir las 3 de mayor tráfico (Jackpot Estadístico, PixelLibre, AdSense Auditor) si el mercado anglófono responde.
  *Aceptación:* cada herramienta declara su idioma en la tarjeta.

---

## 5. Fases atómicas

Cada tarea es verificable por sí sola. Ninguna se da por hecha sin su criterio de aceptación ejecutado.

### FASE A — Publicar

- [x] **T01 · Workflow de despliegue** — **HECHO** (`f2117d3`, run en verde a las 16:06 UTC)
  `.github/workflows/pages.yml`: `on.push[main]` + `workflow_dispatch`; permisos `contents:read`, `pages:write`, `id-token:write`; environment `github-pages`; `checkout@v4` → `configure-pages@v5` → `upload-pages-artifact@v3` con `path: '.'` → `deploy-pages@v4`.
  *Aceptación:* run en verde y `GET` devuelve **200**. ✅

- [x] **T02 · Verificar las rutas** — **HECHO**
  *Aceptación:* `index`, `servicios`, `productos`, `contacto` → 200; ruta inexistente → 404 propio. ✅

> **Estado transitorio:** el sitio ya responde, pero su contenido sigue describiendo una agencia. Publicado pero incorrecto hasta T20–T26. No compartir la URL todavía.

### FASE B — Idioma e identidad

- [ ] **T03 · Base de URLs única**
  Destino: `https://globalcorp.com/`. Mientras no exista, `https://cha0smagick.github.io/Globalcorp-Industries-web/`. Todos los enlaces internos **relativos**. Absolutas solo en `canonical`, `og:url`, `og:image` y `sitemap.xml`.
  *Aceptación:* al cambiar de dominio solo hay que tocar esos cuatro tipos de etiqueta, no los enlaces del cuerpo.

- [ ] **T04 · Idioma base: inglés**
  Traducir todo el copy a inglés, con `<html lang="en">`. `hreflang` solo cuando existan versiones reales.
  *Aceptación:* ningún texto visible en español fuera de las páginas legales en español (T14).

- [ ] **T05 · Selector de idioma con carga diferida**
  Banderas visibles; el script de Google Translate **no se carga hasta que el usuario elige un idioma**. Así no hay cookies de terceros por defecto y no hace falta banner.
  *Aceptación:* en una carga limpia, DevTools → Network no muestra `translate.google.com`; tras elegir idioma, sí.

- [ ] **T06 · Páginas legales en español**
  Las obligaciones de información al consumidor son para consumidores colombianos: se publican en español y en inglés, con el español como versión prevalente.
  *Aceptación:* las dos versiones existen y el enlace "Versión en español" está en cada una.

- [ ] **T07 · Correo operativo**
  Sustituir los dos correos muertos por un buzón real del dominio. Mientras el dominio no exista, `globalcorp.industries@gmail.com` o el que el cliente designe.
  *Aceptación:* correo de prueba enviado y recibido.

- [ ] **T08 · Canal de atención con radicado**
  Formulario que genera un **número de radicado**, con fecha y hora, y mecanismo de seguimiento, conforme al art. 50 lit. g) Ley 1480 modificado por Ley 2439/2024.
  Sin backend propio en GitHub Pages: `mailto:` **no** cumple. Opción mínima: formulario a un endpoint sin cookies (Formspree/Netlify Forms) que devuelva radicado, o instrucción explícita de que el radicado se emite por correo con copia al usuario.
  *Aceptación:* un envío de prueba produce un identificador que el usuario puede citar y consultar.

### FASE C — Privacidad

- [ ] **T09 · Autoalojar las 3 familias tipográficas**
  Space Grotesk 500/600, Instrument Sans 400/500, JetBrains Mono 400 en `assets/fonts/*.woff2`, con `@font-face` y `font-display: swap`. Eliminar los `<link>` a `fonts.googleapis.com`/`fonts.gstatic.com` y los 2 `preconnect` de las 5 páginas.
  *Aceptación:* DevTools no muestra ninguna petición a Google; el render es idéntico.

- [ ] **T10 · `preload` de la fuente del H1**
  Un `<link rel="preload" as="font" type="font/woff2" crossorigin>` por página.
  *Aceptación:* Lighthouse mobile Performance ≥ 95 y CLS < 0,05.

- [ ] **T11 · Auditoría de terceros**
  Grep de `<link>`, `<script>`, `<img>`, `@import` y `url()` en CSS.
  *Aceptación:* lista de dominios externos **vacía** en carga inicial.

### FASE D — Blindaje legal (Colombia)

> Borradores técnicos con todos los campos obligatorios. **Deben pasar por abogado antes de publicar.** Este plan no sustituye asesoría jurídica.

- [ ] **T12 · Identificación del proveedor**
  Razón social o nombre, NIT, domicilio, correo, teléfono, y la condición de **empresa privada**. En el pie de todas las páginas y en la página legal.
  *Aceptación:* los 6 campos aparecen y coinciden con el RUT.

- [ ] **T13 · Política de Tratamiento de Datos Personales**
  Responsable, finalidades, derechos del titular (conocer, actualizar, rectificar, suprimir, revocar), procedimiento de consulta y reclamo con plazos legales (15 y 15 días hábiles), autorización, y remisión a la SIC.
  *Aceptación:* cumple los apartados del Decreto 1377 de 2013 y está enlazada desde el formulario y el pie.

- [ ] **T14 · Registro Nacional de Bases de Datos (RNBD)**
  Inscribir ante la SIC la base de datos de contacto si se recolecta cualquier dato personal.
  *Aceptación:* número de radicado del registro incorporado al texto legal.

- [ ] **T15 · Política de cookies**
  Declaración de cero cookies por defecto. Si se activa el traductor, sección específica con `googtrans` y consentimiento previo.
  *Aceptación:* el texto coincide con lo verificado en T11.

- [ ] **T16 · Retracto, garantía y vendedor**
  En cada ficha de producto: quién vende (Hotmart B.V. / Google / RapidAPI), derecho de retracto de **5 días hábiles**, devolución en **15 días calendario**, y garantía voluntaria de **7 días** de Hotmart.
  *Aceptación:* ninguna ficha queda sin vendedor, plazo y procedimiento.

- [ ] **T17 · Migrar los libros a una cuenta de productor propia** — **decisión tomada: (a); publicación provisional activa**
  Los 2 títulos son de Globalcorp (la portada de POKER 52 lleva el sello "GLOBAL-CORP INDUSTRIES"). Se publican ya en `books.html` con enlace al **checkout directo** de Hotmart (`pay.hotmart.com/...`), no a la página de marketplace. Verificado: el checkout no muestra el bloque "Other products from the creator" (0 coincidencias de Goetia, Tarot, Chaoticus, Technomancy). Crear cuenta de productor propia y migrar; después basta cambiar 2 URLs.
  *Aceptación:* cada enlace de compra abre un checkout cuyo catálogo ajeno es cero — cumplido hoy con el checkout directo; definitivo tras la migración.

- [ ] **T18 · Términos y condiciones**
  Uso del sitio, licencia de las APIs (uso permitido, límites, SLA), licencia de los libros (personal, no reventa), PI, límite de responsabilidad, ley aplicable y jurisdicción colombiana.
  *Aceptación:* las promesas de las fichas tienen cláusula que las respalda.

- [ ] **T19 · Declaración de accesibilidad**
  Nivel WCAG 2.2 AA, limitaciones conocidas, vía de contacto.
  *Aceptación:* coherente con la auditoría de T36.

### FASE E — Contenido y catálogo

- [ ] **T20 · Retirar el contenido de agencia**
  Eliminar `servicios.html` y los 4 packs de `productos.html`. Reescribir el hero: la empresa construye y vende sus propios productos.
  *Aceptación:* ninguna página promete servicios a terceros ni "a cotización".

- [ ] **T21 · `/` (home)**
  Qué es la empresa, qué construye, los 3 productos vivos con su precio, y a dónde ir. Una sola propuesta de valor.
  *Aceptación:* un visitante nuevo entiende en 5 segundos qué se vende y a qué precio.

- [ ] **T22 · `/products/`**
  Listado: APIs (2), Libros (2), Apps (oculto hasta que exista una).
  *Aceptación:* cada tarjeta enlaza a una ficha que responde 200; no hay bloques vacíos.

- [ ] **T23 · Ficha `sls-sabermetrics`**
  Qué resuelve, cobertura (44 eventos 2018–2026, 60.548 puntuaciones J1–J5, 330 atletas canónicos, 282 métricas con intervalos), endpoints, tiers reales, ejemplo de respuesta con `data_hash`, límites honestos, enlace a RapidAPI.
  *Aceptación:* las cifras coinciden con la ficha de RapidAPI.

- [ ] **T24 · Ficha `all-football-soccer-info-api`**
  Cobertura (168.868 partidos, 19.512 equipos, 585 competiciones, 35.601 jugadores, 1872–2028), 25 endpoints agrupados, tiers, `/health` con `last_sync`, límites (sin live, sin xG, sin cuotas).
  *Aceptación:* igual que T23.

- [ ] **T25 · Fichas de los 2 libros**
  Portada, qué resuelve, precio real en COP, formato, garantía de 7 días, enlace de compra.
  *Aceptación:* cada enlace abre el checkout real con el precio publicado.

- [ ] **T26 · `/company/`**
  Misión, visión y metas, en concreto: qué problema resuelve cada producto, qué se construirá después, con qué criterio se elige. Sin adjetivos vacíos y sin credenciales inventadas.
  *Aceptación:* cada afirmación es comprobable o está declarada como intención.

- [ ] **T27 · Página citable #1**
  "What API gives individual Street League judge scores?" — pregunta real, competencia casi nula, respuesta = tu producto.
  *Aceptación:* la pregunta está en el `<title>` y respondida en el primer párrafo con cifras.

- [ ] **T28 · Página citable #2**
  "How far back does football data go?" con la cobertura 1872–2028 y los límites del dataset.
  *Aceptación:* igual que T27.

- [ ] **T29 · Prueba social verificable**
  Métricas propias (2 APIs publicadas, 2 libros, uptime declarado, cobertura de datos). Nada inventado.
  *Aceptación:* cada cifra es comprobable por un tercero.

- [ ] **T30 · Patrón de ficha reutilizable**
  Plantilla comentada + checklist de 12 campos obligatorios.
  *Aceptación:* crear la ficha de un producto #5 cuesta menos de 20 minutos sin tocar el CSS.

### FASE F — SEO técnico

- [ ] **T31 · Slugs limpios**
  `/`, `/products/`, `/products/<slug>/`, `/company/`, `/legal/...` con carpetas + `index.html`. Sin `.html` en URLs públicas.
  *Aceptación:* todas las rutas nuevas responden 200; las viejas redirigen.

- [ ] **T32 · `sitemap.xml`**
  URLs absolutas con `lastmod` real.
  *Aceptación:* XML válido y todas las `<loc>` responden 200.

- [ ] **T33 · `robots.txt`**
  `User-agent: *`, `Allow: /`, `Sitemap: <absoluta>`.
  *Aceptación:* la línea `Sitemap:` existe y apunta al XML de T32.

- [ ] **T34 · Canónicas**
  `rel="canonical"` absoluta y autorreferente en todas las páginas.
  *Aceptación:* ninguna canónica apunta a otra página por error.

- [ ] **T35 · Open Graph y Twitter**
  `og:url`, `og:image` absoluta y propia por página, `og:image:width/height/alt`, `twitter:title/description/image`.
  *Aceptación:* el validador de Open Graph no da errores; cada URL muestra su imagen.

- [ ] **T36 · Accesibilidad WCAG 2.2 AA**
  Contraste 4,5:1 en cuerpo y 3:1 en texto grande, foco visible, orden de tabulación, `aria-current`, labels reales, `color-scheme: dark` en el CSS global.
  *Aceptación:* axe sin violaciones críticas ni serias.

- [ ] **T37 · Iconos y manifest**
  `apple-touch-icon.png` 180×180, `icon-192.png`, `icon-512.png`, `manifest.webmanifest`.
  *Aceptación:* añadir a pantalla de inicio muestra el logo, no un icono genérico.

- [ ] **T38 · 404 completo**
  Navegación a todas las secciones y buscador interno mínimo o enlaces a productos.
  *Aceptación:* desde la 404 se llega a cualquier página en un clic.

### FASE G — Datos estructurados y entidad

- [ ] **T39 · `Organization` completo**
  `@id`, `url`, `logo`, `email`, `address` (`PostalAddress`, Colombia), `foundingDate`, `founder`, `sameAs` (RapidAPI, Hotmart, GitHub, Play Store cuando exista), `knowsAbout`, `taxID`.
  *Aceptación:* Rich Results sin errores; `sameAs` con ≥ 3 URLs que responden 200.

- [ ] **T40 · `WebSite`**
  `@id`, `url`, `name`, `inLanguage`, `publisher` → `@id` de T39.
  *Aceptación:* los nodos se referencian por `@id` sin duplicarse.

- [ ] **T41 · `Product` + `Offer` de cada API y cada libro**
  `name`, `description`, `brand`, `offers` con `price`, `priceCurrency` y `url` al vendedor real.
  *Aceptación:* cada `price` coincide con la ficha de RapidAPI o de Hotmart en la fecha de publicación.

- [ ] **T42 · `BreadcrumbList`**
  En todas las páginas internas.
  *Aceptación:* la miga visible y la marcada coinciden.

- [ ] **T43 · `FAQPage`**
  Sobre las preguntas ya respondidas en las fichas.
  *Aceptación:* el marcado reproduce literalmente el texto visible.

- [ ] **T44 · `author` y `dateModified`**
  Persona o entidad real detrás de cada página, con fecha de última revisión.
  *Aceptación:* ninguna página queda sin autor declarado.

### FASE H — Calidad de producto (las APIs)

> Esto no es web. Es lo que hace que la web sirva de algo.

- [ ] **T45 · Unificar el nombre de la API de fútbol**
  "All Football Soccer Info API" en título, documento y web (el slug público ya es `/all-football-soccer-info-api`). La atribución al dataset `openfootball` (CC0) se mantiene como crédito, no como marca.
  *Aceptación:* cero ocurrencias de "OpenFootball API" como nombre propio del producto.

- [ ] **T46 · Documentación de `sls-sabermetrics` en RapidAPI** ← *mayor palanca del negocio*
  OpenAPI 3.1, guía de inicio, 3 ejemplos (`curl`, JS, Python), tabla de campos (`source`, `data_hash`, `n`, intervalos), límites, changelog.
  *Aceptación:* la ficha deja de mostrar "Documentation is not set" y un tercero completa su primera llamada sin hablar contigo.

- [ ] **T47 · Test 29% y 1591 ms**
  Diagnosticar los fallos de test y la latencia de la API de fútbol.
  *Aceptación:* Test ≥ 90% y latencia declarada < 500 ms, sostenido 7 días.

- [ ] **T48 · Cold start de 17,4 s**
  Plan de pago en Render o host con keep-alive.
  *Aceptación:* 10 `GET /docs` consecutivos; el peor por debajo de 2 s.

- [ ] **T49 · Limpiar la tabla de planes de SLS**
  Eliminar el plan `BASIC Deprecated` que sigue visible.
  *Aceptación:* 4 planes, todos vigentes.

- [ ] **T50 · Changelog y página de estado**
  Una página por API con versión, fecha y cambios; y `last_sync` expuesto.
  *Aceptación:* la fecha del changelog es posterior a la última modificación real.

### FASE I — Operación

- [ ] **T51 · CI de validación**
  Segundo workflow en cada push: validador HTML, comprobador de enlaces internos y Lighthouse CI (Performance ≥ 90, SEO = 100, Accessibility ≥ 95).
  *Aceptación:* un push con un enlace roto pone el check en rojo.

- [ ] **T52 · `security.txt`**
  Contacto para reporte de vulnerabilidades.
  *Aceptación:* `GET /.well-known/security.txt` responde 200.

- [ ] **T53 · `README.md` actualizado**
  Estructura real, workflow, dominio y procedimiento de publicación.
  *Aceptación:* no menciona nada que no exista.

- [ ] **T54 · Baseline y release**
  Tag `v1.0` tras T01–T53 en verde.
  *Aceptación:* el tag apunta a un commit cuyo despliegue responde 200.

---

## 6. Orden de ejecución

```
T01 → T02                        publicar (nada más importa hasta aquí)
T03 → T04 → T05 → T06 → T07 → T08   idioma, identidad y canal de atención
T09 → T10 → T11                  privacidad real
T12…T19                          legal
T45 → T46 → T47 → T48 → T49 → T50   producto: el negocio antes que la web
T20 → T21 → T22 → T23 → T24 → T25 → T26 → T30   catálogo
T27 → T28 → T29                  contenido citable
T31…T38                          SEO técnico
T39…T44                          datos estructurados
T51…T54                          operación
```

**Dependencias duras:** T03 antes de T32/T34/T35. T11 antes de T15. T17 antes de T25. T07 antes de T08. T22/T23/T24/T25 antes de T41. T26 antes de T39 y T44. T46 antes de T23.

---

## 7. Criterio de aceptación global

El proyecto está terminado cuando, en una sola pasada:

1. `https://<base>/` responde 200 con certificado válido.
2. Ninguna página promete servicios a terceros.
3. Cero peticiones a dominios de terceros en carga inicial.
4. Cero cookies antes de una acción explícita del usuario.
5. Política de tratamiento, cookies, términos y accesibilidad existen y están enlazadas desde el pie.
6. El canal de atención emite un radicado con fecha y hora, y permite seguimiento.
7. Cada ficha de producto declara vendedor, precio, retracto y garantía.
8. `sitemap.xml` y `robots.txt` son coherentes y absolutos.
9. Rich Results valida `Organization`, `WebSite`, `Product` y `BreadcrumbList` sin errores.
10. axe sin violaciones críticas ni serias.
11. Lighthouse mobile: Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices 100.
12. Cada enlace de compra abre un checkout real con el precio publicado.
13. Ninguna de las dos APIs muestra "Documentation is not set" ni un Test por debajo del 90%.
14. Ningún correo publicado rebota.

---

## 8. Datos que faltan del cliente

| Dato | Bloquea |
|---|---|
| Razón social o nombre, NIT, domicilio, teléfono | T12, T13, T39 |
| Correo operativo real | T07, T08 (todo) |
| URLs nuevas de Hotmart tras la migración | T25 |
| Portadas y descripciones de los 2 libros | T25 |
| ¿Hay contrato o autorización para revender las APIs? | T41 |
| Rangos de uso de las APIs (requests/mes por tier) | T23, T24 |
| ¿Las páginas legales van solo en español o bilingües? (T06 las pone bilingües por defecto) | T06 |
| ¿Hay ya apps publicadas en Play Store? | T22 |
| Identidad pública: ¿nombre del fundador o empresa anónima? | T26, T39, T44 |
| ¿Qué no debe publicarse por privacidad? | Todas las legales |

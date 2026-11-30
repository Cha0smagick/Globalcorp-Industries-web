# Globalcorp Solutions — web corporativa

Sitio estático (HTML + CSS + JS, sin build) listo para GitHub Pages.

## Estructura

```
index.html        Portada: servicios, proceso, misión y visión, principios
servicios.html    Detalle de las tres líneas + condiciones + FAQ
productos.html    Catálogo de packs (crece aquí)
contacto.html     Datos de contacto y formulario (compone un correo)
404.html          Página de error autónoma
assets/css        Sistema de diseño
assets/js         Navegación, reveals, formulario
assets/img        Favicon y tarjeta social (og.jpg)
```

## Publicar en GitHub Pages

1. Crea un repositorio y sube el contenido de esta carpeta a la raíz.
2. Settings → Pages → Source: `Deploy from a branch` → branch `main`, folder `/ (root)`.
3. Sin build: no hay Actions ni `npm`. `.nojekyll` ya está incluido.

Las rutas son relativas, así que funciona tanto en `usuario.github.io` como en
`usuario.github.io/repositorio/`. `404.html` es autónomo (estilos en línea) para
sobrevivir en ambos casos.

## Datos que hay que sustituir antes de publicar

| Qué | Dónde |
|---|---|
| Correo real | `contacto@globalcorp.solutions` en las 4 páginas y en el JSON-LD |
| Dominio | etiqueta `og:image` (hoy relativa) y `sitemap.xml` (aún no creado) |
| Textos de plazos | `servicios.html` (FAQ) y `productos.html` (duraciones) |

Para usar un correo real, busca y reemplaza `contacto@globalcorp.solutions`.

## Añadir un producto

En `productos.html`, duplica un bloque `<article class="product">…</article>` y cambia
categoría, nombre, descripción, lista y precio. No hay nada que compilar ni registrar.

## Imágenes

El sitio no carga fotos: la identidad se resuelve con SVG y CSS (ligero y nítido a
cualquier resolución). `assets/img/og.jpg` es la tarjeta para redes sociales; para
regenerarla, edita `assets/og-card.html` del proyecto y captúralo a 1200×630.

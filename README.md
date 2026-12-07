# La Criolla · Cocina Argentina

Maqueta del sitio web de **La Criolla** (empanadas y facturas argentinas, Bogotá y Medellín).
Sitio estático (HTML + CSS + JS, sin instalar nada), listo para GitHub Pages y pensado primero para celular.

## Publicar en GitHub Pages

1. Crea un repositorio público (por ejemplo `la-criolla`).
2. Sube a la raíz: `index.html`, `styles.css`, `script.js`, `README.md` y la carpeta `img/` (con `logo.jpg`).
3. Settings → Pages → Branch `main` / carpeta `/ (root)` → Save.
4. En 1 o 2 minutos queda en `https://TU-USUARIO.github.io/la-criolla/`.

## Fotos

Esta maqueta carga fotos de referencia desde internet (Unsplash y Wikimedia Commons), con créditos en el pie de página.
Cuando publiques la web definitiva, reemplázalas por tus fotos: guárdalas en `img/` y cambia la ruta en
`index.html` (portada, mosaico, eventos) y en `PRODUCTS` de `script.js` (cartas de producto).

## Qué se edita y dónde (script.js, al inicio)

- `CONFIG.whatsapp`: número de WhatsApp (hoy `573022574270`).
- `CONFIG.discounts`: descuentos por volumen (24+, 50+, 100+ unidades).
- `PRODUCTS`: nombre, descripción, precio (COP) y foto de cada producto.
- `PRESETS`: atajos del pedido (docena mixta, merienda, etc.).

Los precios son **estimativos** y deben validarse antes de publicar.

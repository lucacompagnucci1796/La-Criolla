# La Criolla · Cocina Argentina

Maqueta del sitio web de **La Criolla** (empanadas y facturas argentinas, Bogotá y Medellín).
Es un sitio estático (HTML + CSS + JS, sin dependencias), listo para GitHub Pages.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `la-criolla`).
2. Sube estos archivos a la raíz: `index.html`, `styles.css`, `script.js`, `README.md` y la carpeta `img/`.
3. En el repositorio: **Settings → Pages → Build and deployment**.
   - Source: *Deploy from a branch*
   - Branch: `main` / carpeta `/ (root)`
4. En uno o dos minutos el sitio queda en `https://TU-USUARIO.github.io/la-criolla/`.

## Carpeta `img/`

- `img/logo.jpg`: pon aquí el logo (el de la gama burdeos, celeste y dorado). El encabezado lo usa automáticamente; si no existe, muestra una versión provisional con el sol.
- `img/empanada-caprese.jpg` y `img/empanada-vegetariana.jpg`: fotos de esas dos empanadas. Mientras no existan, se muestra una tarjeta de respaldo con la marca.

Las fotos de las empanadas de carne y de las facturas se cargan desde Wikimedia Commons (licencias Creative Commons, con créditos en el pie de página). Para una versión definitiva, lo ideal es usar fotos propias de tus productos y guardarlas en `img/`.

## Qué se edita y dónde

Todo en `script.js`, al inicio:

- `CONFIG.whatsapp`: número de WhatsApp (hoy `573022574270`).
- `CONFIG.discounts`: descuentos por volumen (24+, 50+, 100+ unidades).
- `PRODUCTS`: nombre, descripción, precio (COP) y foto de cada producto.
- `PRESETS`: los atajos del pedido (docena mixta, merienda, etc.).

## Qué incluye

- Carta interactiva con filtro por categoría (empanadas / facturas)
- Pedido por cantidades con descuento por volumen, guardado en el navegador
- Pedido enviado ya armado por WhatsApp
- Calculadora y cotización para eventos
- Cobertura Bogotá y Medellín
- Botón flotante de WhatsApp, menú móvil, preguntas frecuentes

Los precios son **estimativos** y deben validarse antes de publicar.

# La Criolla · Cocina Argentina (sitio web)

Sitio estático (HTML + CSS + JS), sin instalar nada. Pensado primero para celular.

## Cómo publicarlo / actualizarlo en GitHub Pages
No necesitas crear un repositorio nuevo: usa el mismo que ya tienes.
1. Entra a tu repositorio → **Add file → Upload files**.
2. Arrastra el **contenido** de esta carpeta: `index.html`, `styles.css`, `script.js`, `config.js`, `README.md` y la carpeta `public` (con `images` dentro).
3. Escribe un mensaje (por ejemplo "Nuevo diseño") y pulsa **Commit changes**.
4. Borra la carpeta antigua `img/` (ya no se usa): ábrela → ⋯ → Delete directory.
5. Espera 1–2 minutos y recarga tu enlace de GitHub Pages. Se actualiza solo.

## Qué se edita (todo en `config.js`)
- Números de WhatsApp de Bogotá y Medellín.
- Productos, mínimos por categoría y precios (`price: null` = "valor por confirmar"; escribe un número en COP y se mostrará).
- Plazos (3 días pedidos pequeños / 7 días grandes), fechas bloqueadas y capacidad por fecha.
- `largeOrderUnits`: cantidad desde la cual un pedido es "grande" (hoy sin definir).

## Pendiente de definir (no se inventó)
Precios · pedido mínimo de focaccia, sándwiches y raspaditas · desde cuántas unidades es un pedido grande · capacidad diaria · zonas, costos y horarios de entrega · métodos de pago.

## Fotos
Son referencias provisionales (se ven suaves en pantallas grandes). Reemplázalas por tus fotos en `public/images/` usando el mismo nombre de archivo.

## Límite importante
GitHub Pages es un sitio sin servidor: las reglas (mínimo de 6, plazos) se validan en el navegador y cada pedido se confirma por WhatsApp. No hay validación en servidor.

## Banner de la bandera
Están los 4 banners en `public/banners/`. El que se usa es el 1. Para cambiarlo, en `styles.css` busca `banner-1` (aparece dos veces, la versión de celular `-m` y la de computador) y cambia el número por 2, 3 o 4.

---

## Actualización: catálogo con precios y mínimos flexibles

Todo se edita en **`config.js`** (un solo archivo):

- **Precios (COP):** en cada categoría, `price` (1 unidad o preparación completa) y `packs` (presentaciones de 6 y 12). Para cambiar un precio, cambia el número y guarda.
- **Mínimos:** `min: 6` es **orientativo**, no bloquea el pedido. `min: null` = se pide por unidad o completa.
- **Fechas bloqueadas:** `rules.blockedDates: ["2026-12-25"]`. Anticipación: `leadDaysSmall` (3) y `leadDaysLarge` (7).
- **WhatsApp:** `cities.bogota` y `cities.medellin` (cada ciudad tiene su número).
- **Textos informativos:** `texts` (mínimos, producción limitada, nota de precios).
- **Fotos:** reemplaza el archivo en `public/images/` con el mismo nombre y cambia `photo: "ilustrativa"` por `photo: "real"` para quitar la etiqueta "Foto ilustrativa".

Los totales son **estimados**: combinan automáticamente las presentaciones (por ejemplo, 12 empanadas = $84.000; 7 = $45.000 + $8.000). El pedido siempre queda pendiente de confirmación manual.

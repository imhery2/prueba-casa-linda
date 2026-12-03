# Casa Linda — E-Commerce (MVP)

Tienda web de Acabados Casa Linda E.I.R.L. (proyecto universitario E-Business).
Sitio estático: HTML + CSS + JS, sin build.

## Subir a Vercel
**Opción A (sin código):** entra a vercel.com → Add New → Project → arrastra esta carpeta (o súbela a GitHub e impórtala). Framework: **Other**. Deploy.
**Opción B (CLI):** `npm i -g vercel` y luego `vercel --prod` dentro de la carpeta.

## Qué incluye
- Selector de moneda S/ | USD (clientes de Lima y Ecuador)
- Categorías, buscador, filtros y orden
- Stock visible por producto
- "Agregar a cotización" (sin pago en línea, como el MVP del proyecto)
- Panel "Mi cotización" con tipo de cliente, Incoterm, destino y forma de pago (Yape, Plin, transferencia, carta de crédito)
- "Solicitar proforma" (genera N° de proforma) y "Hablar por WhatsApp" (envía el pedido al 981 185 581)
- Pie con seguimiento, políticas, Libro de Reclamaciones y certificado de origen
- La cotización se guarda en el navegador (localStorage)

Productos y precios son ficticios. Edítalos en `app.js` (arreglo `PRODUCTS`).

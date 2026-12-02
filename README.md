# ASTA AROMA — Catálogo

Catálogo estático en español para ASTA AROMA. Los productos se mantienen en `src/data/products.json`; no se requiere editar componentes para actualizar el inventario público.

## Mantener el catálogo
Cada producto tiene arriba los campos **manuales** (`id` … `variants`) y abajo los que llena **Fragella** (`image`, `notes`, `accords`, `year`, `perfumers`, `longevity`, `sillage`, `rating`, `popularity`).

- **Agregar:**
  1. Busca el perfume y copia su `id`: `python3 fragella.py search "Marca Nombre"`.
  2. Agrega el objeto a `products.json` usando ese `id` (tipo en `src/types/product.ts`).
  3. Agrega su texto de búsqueda en `fragranceQueries` de `scripts/sync-perfume-images.mjs` y corre `pnpm sync:perfume-images`.
  Si Fragella no lo tiene, usa un `id` propio y llena notas/imagen a mano.
- **Quitar u ocultar:** elimina el objeto o cambia `visible` a `false`.
- **Presentaciones (`variants`):** una entrada por tamaño con `sizeMl`, `stockQuantity`, `price` y `salePrice`. Con varias, la tarjeta muestra "Desde $X" y el detalle un selector de tamaño.
- **Precios:** `price` es el precio regular en MXN. Para promoción pon `salePrice` menor que `price`; el precio anterior, porcentaje y etiqueta Oferta se calculan solos.
- **Disponibilidad:** se calcula con `stockQuantity` (0 agotado · 1–2 últimas piezas · 3+ disponible). Para "Próximamente" agrega `"status": "coming_soon"` a la presentación.
- **Fotografía:** la descarga el sync. Para usar otra, reemplaza el archivo bajo `public/images/products/` o cambia `image`.

## Fragella
- La clave va en `.env` o `.env.development.local`: `FRAGELLA_API_KEY=...`
- `pnpm sync:perfume-images` completa los campos de Fragella y descarga fotos; nunca toca precios, stock ni tamaños.
- `python3 fragella.py --help` para consultar la API (buscar, ficha, similares, marcas, notas, acordes).
- **WhatsApp y redes:** configura `whatsappNumber` (con código de país, solo números) y URLs sociales en `src/data/store.json`. Los enlaces no configurados se ocultan.

## Desarrollo y despliegue
Requiere Node.js y pnpm. Instala dependencias con `pnpm install`, ejecuta `pnpm dev` para desarrollo y `pnpm build` para verificar la compilación. El proyecto configura `output: 'export'`; publica el directorio `out` en Vercel. No hay base de datos ni pasos de backend.

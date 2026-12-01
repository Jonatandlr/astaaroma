# ASTA AROMA — Catálogo

Catálogo estático en español para ASTA AROMA. Los productos se mantienen en `src/data/products.json`; no se requiere editar componentes para actualizar el inventario público.

## Mantener el catálogo
- **Agregar:** agrega un objeto siguiendo el tipo `src/types/product.ts`, con `id` único y ruta local en `image`.
- **Quitar u ocultar:** elimina el objeto o cambia `visible` a `false`.
- **Precios:** usa `price` para el precio regular en MXN. Para promoción, agrega `salePrice` menor que `price`; el precio anterior, porcentaje y etiqueta Oferta se calculan automáticamente.
- **Disponibilidad:** ajusta `status` a `available`, `low_stock`, `out_of_stock` o `coming_soon`.
- **Fotografía:** reemplaza el archivo bajo `public/images/products/` conservando su ruta/nombre (o actualiza `image`). Usa una foto correcta del producto; se muestra contenida en un fondo neutro.
- **WhatsApp y redes:** configura `whatsappNumber` (con código de país, solo números) y URLs sociales en `src/data/store.json`. Los enlaces no configurados se ocultan.

## Desarrollo y despliegue
Requiere Node.js y pnpm. Instala dependencias con `pnpm install`, ejecuta `pnpm dev` para desarrollo y `pnpm build` para verificar la compilación. El proyecto configura `output: 'export'`; publica el directorio `out` en Vercel. No hay base de datos ni pasos de backend.

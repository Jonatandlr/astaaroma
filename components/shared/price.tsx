import type { Product, ProductVariant } from '@/src/types/product'
import { currentPrice, discountPercent, formatPrice, lowestPrice } from '@/src/lib/catalog'

/** Precio de una presentación; si hay oferta muestra también el precio anterior tachado. */
export function VariantPrice({ variant }: { variant: ProductVariant }) {
  const price = currentPrice(variant)
  if (price === null) return <span className="price-consult">Consultar precio</span>

  const discount = discountPercent(variant)
  return (
    <div className="price-wrap">
      {discount !== null && <span className="old-price">{formatPrice(variant.price!)}</span>}
      <span className={discount !== null ? 'price-sale' : 'price-current'}>{formatPrice(price)}</span>
    </div>
  )
}

/** Precio resumido de un producto: el de su única presentación, o "Desde $X" si tiene varias. */
export function Price({ product }: { product: Product }) {
  if (product.variants.length === 1) return <VariantPrice variant={product.variants[0]} />

  const price = lowestPrice(product)
  if (price === null) return <span className="price-consult">Consultar precio</span>
  return (
    <div className="price-wrap">
      <span className="price-from">Desde</span>
      <span className="price-current">{formatPrice(price)}</span>
    </div>
  )
}

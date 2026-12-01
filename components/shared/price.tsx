import type { Product } from '@/src/types/product'
import { currentPrice, discountPercent, formatPrice } from '@/src/lib/catalog'

/** Precio actual; si hay oferta muestra también el precio anterior tachado. */
export function Price({ product }: { product: Product }) {
  const price = currentPrice(product)
  if (price === null) return <span className="price-consult">Consultar precio</span>

  const discount = discountPercent(product)
  return (
    <div className="price-wrap">
      {discount !== null && <span className="old-price">{formatPrice(product.price!)}</span>}
      <span className={discount !== null ? 'price-sale' : 'price-current'}>{formatPrice(price)}</span>
    </div>
  )
}

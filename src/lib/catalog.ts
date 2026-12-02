import type { Availability, Product, ProductVariant } from '@/src/types/product'

export const visibleProducts = (products: Product[]) => products.filter((product) => product.visible)

// ───────────── Por presentación ─────────────

export const currentPrice = (variant: ProductVariant) =>
  variant.salePrice && variant.price && variant.salePrice > 0 && variant.salePrice < variant.price
    ? variant.salePrice
    : variant.price

export const discountPercent = (variant: ProductVariant) => {
  const price = currentPrice(variant)
  return price !== null && variant.price !== null && price < variant.price
    ? Math.round((1 - price / variant.price) * 100)
    : null
}

/** 0 → agotado · 1–2 → últimas piezas · 3+ → disponible. `status` manual tiene prioridad. */
export const variantStatus = (variant: ProductVariant): Availability => {
  if (variant.status) return variant.status
  if (variant.stockQuantity <= 0) return 'out_of_stock'
  if (variant.stockQuantity <= 2) return 'low_stock'
  return 'available'
}

// ───────────── Por producto (resumen de todas sus presentaciones) ─────────────

const statusPriority: Availability[] = ['available', 'low_stock', 'coming_soon', 'out_of_stock']

/** El mejor estado entre sus presentaciones: agotado solo si se acabaron todas. */
export const productStatus = (product: Product): Availability =>
  statusPriority.find((status) => product.variants.some((variant) => variantStatus(variant) === status)) ?? 'out_of_stock'

/** Precio más bajo entre presentaciones (null si ninguna tiene precio). */
export const lowestPrice = (product: Product) => {
  const prices = product.variants.map(currentPrice).filter((price): price is number => price !== null)
  return prices.length ? Math.min(...prices) : null
}

/** Mayor descuento entre presentaciones (null si ninguna está en oferta). */
export const bestDiscount = (product: Product) => {
  const discounts = product.variants.map(discountPercent).filter((discount): discount is number => discount !== null)
  return discounts.length ? Math.max(...discounts) : null
}

/** Presentaciones ordenadas de menor a mayor tamaño; con el mismo tamaño, la normal antes que el tester. */
export const sortedVariants = (product: Product) =>
  [...product.variants].sort((a, b) => a.sizeMl - b.sizeMl || Number(Boolean(a.tester)) - Number(Boolean(b.tester)))

/** "100 ml" o "100 ml · Tester" */
export const variantLabel = (variant: ProductVariant) => `${variant.sizeMl} ml${variant.tester ? ' · Tester' : ''}`

export const formatPrice = (price: number) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(price)

export const availabilityLabel: Record<Availability, string> = {
  available: 'Disponible',
  low_stock: 'Últimas piezas',
  out_of_stock: 'Agotado',
  coming_soon: 'Próximamente',
}

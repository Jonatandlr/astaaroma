import type { Product } from '@/src/types/product'

export const visibleProducts = (products: Product[]) => products.filter((product) => product.visible)

export const currentPrice = (product: Product) =>
  product.salePrice && product.price && product.salePrice > 0 && product.salePrice < product.price
    ? product.salePrice
    : product.price

export const discountPercent = (product: Product) => {
  const price = currentPrice(product)
  return price !== null && product.price !== null && price < product.price
    ? Math.round((1 - price / product.price) * 100)
    : null
}

export const formatPrice = (price: number) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(price)

export const availabilityLabel: Record<Product['status'], string> = {
  available: 'Disponible',
  low_stock: 'Últimas piezas',
  out_of_stock: 'Agotado',
  coming_soon: 'Próximamente',
}

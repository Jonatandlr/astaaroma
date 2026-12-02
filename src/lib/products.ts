import productsJson from '@/src/data/products.json'
import storeJson from '@/src/data/store.json'
import type { Product, Store } from '@/src/types/product'
import { bestDiscount, sortedVariants, visibleProducts } from '@/src/lib/catalog'

/** Datos estáticos del catálogo, ya filtrados por `visible`. */
export const products = visibleProducts(productsJson as Product[])
export const store = storeJson as Store

export const featuredProducts = products.filter((product) => product.featured)
export const offerProducts = products.filter((product) => bestDiscount(product) !== null)
export const brands = [...new Set(products.map((product) => product.brand))].sort((a, b) => a.localeCompare(b, 'es'))

export const productFullName = (product: Product) => `${product.brand} ${product.name}`

/** "60 · 100 ml" */
export const sizesLabel = (product: Product) => {
  const sizes = [...new Set(sortedVariants(product).map((variant) => variant.sizeMl))]
  return sizes.length ? `${sizes.join(' · ')} ml` : null
}

/** "Eau de Parfum · 60 · 100 ml" (cadena vacía si no hay datos). */
export const productMeta = (product: Product) =>
  [product.concentration, sizesLabel(product)].filter(Boolean).join(' · ')

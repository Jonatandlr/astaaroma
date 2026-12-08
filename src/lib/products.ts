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

/** "Jean Paul Gaultier Le Male Le Parfum" → "jean-paul-gaultier-le-male-le-parfum" */
export const slugify = (value: string) =>
  value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

/** Slug de la página propia del perfume (/perfumes/[slug]), a partir de marca + nombre. */
export const productSlug = (product: Product) => slugify(productFullName(product))
export const productPath = (product: Product) => `/perfumes/${productSlug(product)}`

// Dos perfumes con el mismo slug pisarían su página: mejor fallar al compilar.
const slugCounts = new Map<string, string[]>()
for (const product of products) slugCounts.set(productSlug(product), [...(slugCounts.get(productSlug(product)) ?? []), product.id])
for (const [slug, ids] of slugCounts) {
  if (ids.length > 1) throw new Error(`Slug repetido "${slug}" en products.json: ${ids.join(', ')}. Cambia el nombre de uno de ellos.`)
}

export const productBySlug = (slug: string) => products.find((product) => productSlug(product) === slug)

/** "60 · 100 ml" */
export const sizesLabel = (product: Product) => {
  const sizes = [...new Set(sortedVariants(product).map((variant) => variant.sizeMl))]
  return sizes.length ? `${sizes.join(' · ')} ml` : null
}

/** "Eau de Parfum · 60 · 100 ml" (cadena vacía si no hay datos). */
export const productMeta = (product: Product) =>
  [product.concentration, sizesLabel(product)].filter(Boolean).join(' · ')

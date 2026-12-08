import type { Product } from '@/src/types/product'
import { currentPrice, sortedVariants, variantLabel, variantStatus } from '@/src/lib/catalog'
import { genderNames } from '@/src/lib/labels'
import { productFullName, productPath, store } from '@/src/lib/products'
import { SITE_URL, absoluteUrl } from '@/src/lib/site'

/**
 * JSON-LD solo con datos que ya existen en store.json / products.json.
 * Sin calle, horario ni reseñas: no están en los datos y no se deben inventar.
 * La valoración de Fragella NO se usa como aggregateRating (no son reseñas de la tienda).
 */

const schemaAvailability = {
  available: 'https://schema.org/InStock',
  low_stock: 'https://schema.org/LimitedAvailability',
  out_of_stock: 'https://schema.org/OutOfStock',
  coming_soon: 'https://schema.org/PreOrder',
} as const

const storeId = `${SITE_URL}/#store`

export function storeJsonLd() {
  const sameAs = [store.instagramUrl, store.facebookUrl, store.tiktokUrl].filter(Boolean)
  return {
    '@context': 'https://schema.org',
    '@type': 'Store',
    '@id': storeId,
    name: store.name,
    url: `${SITE_URL}/`,
    logo: absoluteUrl('/images/brand/logo.svg'),
    image: absoluteUrl('/images/brand/og-image.png'),
    description: 'Perfumería de diseñador y nicho en Monterrey, Nuevo León.',
    address: { '@type': 'PostalAddress', addressLocality: 'Monterrey', addressRegion: 'N.L.', addressCountry: 'MX' },
    areaServed: 'Monterrey, Nuevo León',
    currenciesAccepted: 'MXN',
    ...(sameAs.length ? { sameAs } : {}),
  }
}

export function productJsonLd(product: Product) {
  const url = absoluteUrl(productPath(product))
  const offers = sortedVariants(product)
    .map((variant) => ({ variant, price: currentPrice(variant) }))
    .filter(({ price }) => price !== null)
    .map(({ variant, price }) => ({
      '@type': 'Offer',
      name: `${productFullName(product)} ${variantLabel(variant)}`,
      url,
      price,
      priceCurrency: product.currency,
      availability: schemaAvailability[variantStatus(variant)],
      seller: { '@id': storeId },
    }))

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: productFullName(product),
    brand: { '@type': 'Brand', name: product.brand },
    image: absoluteUrl(product.image),
    url,
    category: `Perfumes > ${genderNames[product.gender]}`,
    ...(product.description ? { description: product.description } : {}),
    ...(offers.length ? { offers } : {}),
  }
}

export function breadcrumbJsonLd(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Catálogo', item: `${SITE_URL}/#catalogo` },
      { '@type': 'ListItem', position: 3, name: productFullName(product), item: absoluteUrl(productPath(product)) },
    ],
  }
}

/** `<script type="application/ld+json">`: escapa "<" para que el texto no pueda cerrar la etiqueta. */
export const jsonLdHtml = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') })

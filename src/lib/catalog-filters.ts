import type { Availability, Category, Gender, Product } from '@/src/types/product'
import { bestDiscount, lowestPrice, productStatus } from '@/src/lib/catalog'

export type SortOption = 'brand' | 'featured' | 'price-asc' | 'price-desc' | 'alphabetical'

export interface CatalogFilters {
  query: string
  gender: 'all' | Gender
  brand: string
  category: 'all' | Category
  availability: 'all' | Availability
  offersOnly: boolean
  sort: SortOption
}

export const defaultFilters: CatalogFilters = {
  query: '',
  gender: 'all',
  brand: 'all',
  category: 'all',
  availability: 'all',
  offersOnly: false,
  sort: 'brand',
}

function matchesSearch(product: Product, query: string) {
  const searchQuery = query.trim().toLocaleLowerCase('es-MX')
  return [`${product.brand} ${product.name} ${product.concentration ?? ''}`, `${product.name} ${product.brand}`]
    .some((candidate) => candidate.toLocaleLowerCase('es-MX').includes(searchQuery))
}

function matchesFilters(product: Product, filters: CatalogFilters) {
  return matchesSearch(product, filters.query)
    && (filters.gender === 'all' || product.gender === filters.gender)
    && (filters.brand === 'all' || product.brand === filters.brand)
    && (filters.category === 'all' || product.category === filters.category)
    && (filters.availability === 'all' || productStatus(product) === filters.availability)
    && (!filters.offersOnly || bestDiscount(product) !== null)
}

const byBrandThenName = (a: Product, b: Product) =>
  a.brand.localeCompare(b.brand, 'es') || a.name.localeCompare(b.name, 'es')

const sorters: Record<SortOption, (a: Product, b: Product) => number> = {
  /** Agrupa por marca (A–Z) y dentro de cada marca por nombre, sin importar el orden del JSON. */
  brand: byBrandThenName,
  'price-asc': (a, b) => (lowestPrice(a) ?? Infinity) - (lowestPrice(b) ?? Infinity),
  'price-desc': (a, b) => (lowestPrice(b) ?? -Infinity) - (lowestPrice(a) ?? -Infinity),
  alphabetical: (a, b) => a.name.localeCompare(b.name, 'es'),
  featured: (a, b) => Number(b.featured) - Number(a.featured) || byBrandThenName(a, b),
}

/** Función pura: aplica búsqueda + filtros + orden. */
export function filterAndSortProducts(products: Product[], filters: CatalogFilters) {
  return products.filter((product) => matchesFilters(product, filters)).sort(sorters[filters.sort])
}

'use client'

import { useCallback, useMemo, useState } from 'react'
import type { Product } from '@/src/types/product'
import { defaultFilters, filterAndSortProducts, type CatalogFilters } from '@/src/lib/catalog-filters'

export type SetFilter = <K extends keyof CatalogFilters>(key: K, value: CatalogFilters[K]) => void

/** Estado de filtros del catálogo + lista resultante. */
export function useCatalogFilters(products: Product[]) {
  const [filters, setFilters] = useState<CatalogFilters>(defaultFilters)

  const setFilter: SetFilter = useCallback((key, value) => {
    setFilters((previous) => ({ ...previous, [key]: value }))
  }, [])

  const resetFilters = useCallback(() => setFilters(defaultFilters), [])

  const filtered = useMemo(() => filterAndSortProducts(products, filters), [products, filters])

  return { filters, setFilter, resetFilters, filtered }
}

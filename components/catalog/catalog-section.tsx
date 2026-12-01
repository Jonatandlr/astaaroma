'use client'

import { useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import type { Product } from '@/src/types/product'
import type { CatalogFilters } from '@/src/lib/catalog-filters'
import type { SetFilter } from '@/src/hooks/use-catalog-filters'
import { genderNames } from '@/src/lib/labels'
import { Eyebrow } from '@/components/shared/eyebrow'
import { ProductCard } from '@/components/product/product-card'
import { EmptyState } from './empty-state'
import { FilterControls } from './filter-controls'
import { FilterDrawer } from './filter-drawer'

interface CatalogSectionProps {
  filters: CatalogFilters
  setFilter: SetFilter
  resetFilters: () => void
  products: Product[]
  onSelectProduct: (product: Product) => void
}

const genderTabs = ['all', 'men', 'women', 'unisex'] as const

/** Catálogo: encabezado con contador, pestañas de género, buscador, filtros y cuadrícula. */
export function CatalogSection({ filters, setFilter, resetFilters, products, onSelectProduct }: CatalogSectionProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const filterControls = <FilterControls filters={filters} setFilter={setFilter} />

  return (
    <section className="catalog-section" id="catalogo" data-reveal>
      <div className="section-heading catalog-heading">
        <div>
          <Eyebrow>NUESTRA SELECCIÓN</Eyebrow>
          <h2>El catálogo<span>.</span></h2>
          <p>Encuentra esa fragancia que se siente como tú.</p>
        </div>
        <div className="catalog-count">
          <strong>{products.length.toString().padStart(2, '0')}</strong>
          <span>fragancias<br />encontradas</span>
        </div>
      </div>

      <div className="catalog-controls">
        <div className="gender-tabs" role="group" aria-label="Filtrar por género">
          {genderTabs.map((gender) => (
            <button key={gender} className={filters.gender === gender ? 'active' : ''} onClick={() => setFilter('gender', gender)}>
              {gender === 'all' ? 'Todas' : genderNames[gender]}
            </button>
          ))}
        </div>

        <div className="search-field">
          <Search size={16} />
          <input
            aria-label="Buscar fragancia o marca"
            placeholder="Buscar fragancia o marca"
            value={filters.query}
            onChange={(event) => setFilter('query', event.target.value)}
          />
          {filters.query && <button aria-label="Limpiar búsqueda" onClick={() => setFilter('query', '')}><X size={14} /></button>}
        </div>

        <button className="filter-mobile-button" onClick={() => setMobileFiltersOpen(true)}><SlidersHorizontal size={16} /> Filtros</button>
      </div>

      <div className="desktop-filters">{filterControls}</div>

      {mobileFiltersOpen && (
        <FilterDrawer resultCount={products.length} onClose={() => setMobileFiltersOpen(false)}>
          {filterControls}
        </FilterDrawer>
      )}

      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />)}
        </div>
      ) : (
        <EmptyState onReset={resetFilters} />
      )}
    </section>
  )
}

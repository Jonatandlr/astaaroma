import type { ReactNode } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import type { Availability, Category } from '@/src/types/product'
import type { CatalogFilters, SortOption } from '@/src/lib/catalog-filters'
import type { SetFilter } from '@/src/hooks/use-catalog-filters'
import { brands } from '@/src/lib/products'

interface FilterControlsProps {
  filters: CatalogFilters
  setFilter: SetFilter
}

/** Selects de marca/categoría/disponibilidad/orden + toggle de ofertas. Se usa en escritorio y en el drawer móvil. */
export function FilterControls({ filters, setFilter }: FilterControlsProps) {
  return (
    <>
      <FilterSelect label="Marca" value={filters.brand} onChange={(value) => setFilter('brand', value)}>
        <option value="all">Todas las marcas</option>
        {brands.map((brand) => <option key={brand}>{brand}</option>)}
      </FilterSelect>

      <FilterSelect label="Categoría" value={filters.category} onChange={(value) => setFilter('category', value as 'all' | Category)}>
        <option value="all">Todas</option>
        <option value="designer">Diseñador</option>
        <option value="niche">Nicho</option>
        <option value="arabic">Árabe</option>
      </FilterSelect>

      <FilterSelect label="Disponibilidad" value={filters.availability} onChange={(value) => setFilter('availability', value as 'all' | Availability)}>
        <option value="all">Todas</option>
        <option value="available">Disponible</option>
        <option value="low_stock">Últimas piezas</option>
        <option value="out_of_stock">Agotado</option>
        <option value="coming_soon">Próximamente</option>
      </FilterSelect>

      <FilterSelect label="Ordenar" className="sort-select" value={filters.sort} onChange={(value) => setFilter('sort', value as SortOption)}>
        <option value="brand">Marca (A–Z)</option>
        <option value="featured">Destacados</option>
        <option value="price-asc">Precio: menor a mayor</option>
        <option value="price-desc">Precio: mayor a menor</option>
        <option value="alphabetical">Alfabético</option>
      </FilterSelect>

      <label className="offer-toggle">
        <input type="checkbox" checked={filters.offersOnly} onChange={(event) => setFilter('offersOnly', event.target.checked)} />
        <span className="toggle-check"><Check size={12} /></span> En oferta
      </label>
    </>
  )
}

interface FilterSelectProps {
  label: string
  value: string
  onChange: (value: string) => void
  className?: string
  children: ReactNode
}

function FilterSelect({ label, value, onChange, className, children }: FilterSelectProps) {
  return (
    <label className={`filter-select${className ? ` ${className}` : ''}`}>
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>{children}</select>
      <ChevronDown size={14} />
    </label>
  )
}

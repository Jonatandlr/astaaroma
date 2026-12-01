import type { ReactNode } from 'react'
import { ArrowRight, X } from 'lucide-react'

interface FilterDrawerProps {
  resultCount: number
  onClose: () => void
  children: ReactNode
}

/** Panel de filtros a pantalla completa para móvil. */
export function FilterDrawer({ resultCount, onClose, children }: FilterDrawerProps) {
  return (
    <div className="modal-backdrop filter-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="filter-drawer" role="dialog" aria-modal="true" aria-labelledby="filters-title">
        <div className="filter-drawer-heading">
          <h2 id="filters-title">Filtros</h2>
          <button className="modal-close" onClick={onClose} aria-label="Cerrar filtros"><X size={18} /></button>
        </div>
        <div className="drawer-filters">{children}</div>
        <button className="button-primary drawer-apply" onClick={onClose}>Ver {resultCount} fragancias <ArrowRight size={16} /></button>
      </section>
    </div>
  )
}

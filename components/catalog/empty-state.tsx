import { ArrowRight, Search } from 'lucide-react'

export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="empty-state">
      <span className="empty-icon"><Search size={19} /></span>
      <h3>No encontramos fragancias</h3>
      <p>Prueba con otra búsqueda o ajusta los filtros.</p>
      <button onClick={onReset}>Limpiar filtros <ArrowRight size={14} /></button>
    </div>
  )
}

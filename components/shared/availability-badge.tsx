import type { Availability } from '@/src/types/product'
import { availabilityLabel } from '@/src/lib/catalog'

/** Punto de color + texto: Disponible / Últimas piezas / Agotado / Próximamente. */
export function AvailabilityBadge({ status }: { status: Availability }) {
  return <span className={`availability availability-${status}`}><i />{availabilityLabel[status]}</span>
}

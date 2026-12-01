import type { ReactNode } from 'react'

/** Pequeño rótulo en mayúsculas con una línea a la izquierda, usado encima de los títulos. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow"><span className="eyebrow-rule" /> {children}</span>
}

import type { MouseEvent } from 'react'

/**
 * Para enlaces que también abren un modal: con clic normal ejecuta `action` y evita la navegación;
 * con Ctrl/Cmd/Shift/clic medio deja que el navegador abra la página como siempre.
 */
export const openUnlessModified = (action: () => void) => (event: MouseEvent<HTMLAnchorElement>) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  action()
}

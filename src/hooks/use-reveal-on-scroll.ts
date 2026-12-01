'use client'

import { useEffect } from 'react'

/**
 * Anima con fade-in todo elemento con `data-reveal` cuando entra en pantalla.
 * Se re-ejecuta cuando cambia `trigger` (p. ej. la lista filtrada) para observar tarjetas nuevas.
 */
export function useRevealOnScroll(trigger: unknown) {
  useEffect(() => {
    const revealTargets = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach((target) => { target.dataset.revealVisible = 'true' })
      return
    }

    document.documentElement.dataset.revealReady = 'true'
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const target = entry.target as HTMLElement
        target.dataset.revealVisible = 'true'
        currentObserver.unobserve(target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })

    revealTargets.forEach((target) => {
      if (target.dataset.revealVisible !== 'true') observer.observe(target)
    })

    return () => observer.disconnect()
  }, [trigger])
}

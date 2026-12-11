/**
 * Nieve decorativa de temporada.
 * Usa un PRNG de enteros (mulberry32) y valores redondeados en string para que
 * servidor y navegador generen exactamente el mismo HTML (sin errores de hidratación).
 */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rand = mulberry32(2026)
const FLAKES = Array.from({ length: 36 }, () => {
  const size = `${(3 + rand() * 5).toFixed(1)}px`
  return {
    left: `${(rand() * 100).toFixed(1)}%`,
    width: size,
    height: size,
    animationDuration: `${(11 + rand() * 14).toFixed(1)}s`,
    animationDelay: `${(-rand() * 25).toFixed(1)}s`,
    opacity: (0.35 + rand() * 0.45).toFixed(2),
    '--drift': `${((rand() - 0.5) * 80).toFixed(0)}px`,
  } as React.CSSProperties
})

export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {FLAKES.map((style, i) => <span key={i} className="snowflake" style={style} />)}
    </div>
  )
}

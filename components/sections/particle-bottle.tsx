'use client'

import { useEffect, useRef } from 'react'

/**
 * Colección de tres frascos de perfume hechos de partículas conectadas (un grafo).
 * Al acercar el cursor (o tocar en móvil) las partículas se dispersan como un aroma
 * y, al alejarse, vuelven a su lugar. La "A" de ASTA queda como hueco en el frasco principal.
 *
 * Color: toma `color` del CSS del canvas, así respeta el tema claro/oscuro.
 * Con "reducir movimiento" activado se dibuja quieto.
 */

type Particle = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number; phase: number; group: number }

const REPEL_RADIUS = 95
const SPRING = 0.045
const DAMPING = 0.86
const LINK_DISTANCE = 21
const MAX_LINKS = 3

/**
 * Frascos de la colección, cada uno en su propio lienzo (unidades libres; se escalan juntos).
 * Inspirados en el carácter de frascos clásicos, no copias: estoperoles, vidrio grueso y pirámide.
 * `detail` dibuja relieves y líneas internas (en unidades del frasco) que reciben más partículas.
 */
interface BottleShape {
  width: number
  height: number
  path: () => Path2D
  detail?: (ctx: CanvasRenderingContext2D) => void
  /** Parte de las partículas que va a los detalles (por defecto 0.2). */
  detailShare?: number
  letter?: { x: number; y: number; size: number }
}

/** Polígono con esquinas redondeadas. */
function roundedPolygon(path: Path2D, points: [number, number][], radius: number) {
  const last = points[points.length - 1]
  const first = points[0]
  path.moveTo((last[0] + first[0]) / 2, (last[1] + first[1]) / 2)
  points.forEach((point, index) => {
    const next = points[(index + 1) % points.length]
    path.arcTo(point[0], point[1], next[0], next[1], radius)
  })
  path.closePath()
}

/** Pirámide con la punta recortada, para que la tapa se asiente derecha. */
const pyramid: [number, number][] = [[8, 282], [232, 282], [140, 72], [100, 72]]

const collection: BottleShape[] = [
  { // Estoperoles: hombros redondos y retícula de relieves
    width: 150, height: 250,
    path: () => { const p = new Path2D(); p.roundRect(52, 0, 46, 60, 6); p.rect(60, 60, 30, 10); p.roundRect(5, 70, 140, 180, [44, 44, 18, 18]); return p },
    detail: (ctx) => {
      const stud = (x: number, y: number, size: number) => { ctx.beginPath(); ctx.moveTo(x, y - size); ctx.lineTo(x + size, y); ctx.lineTo(x, y + size); ctx.lineTo(x - size, y); ctx.closePath(); ctx.fill() }
      for (let row = 0, y = 98; y < 236; row++, y += 22) {
        if (y > 134 && y < 176) continue // franja de la etiqueta
        for (let x = 26 + (row % 2) * 11; x < 128; x += 22) stud(x, y, 6)
      }
      for (let y = 14; y < 56; y += 16) for (let x = 66; x < 90; x += 16) stud(x, y, 4) // tapa
      ctx.lineWidth = 1.5; ctx.strokeRect(24, 140, 102, 30)
    },
    detailShare: 0.32,
  },
  { // Principal: vidrio grueso, tapa cúbica y la "A" de ASTA
    width: 210, height: 330,
    path: () => { const p = new Path2D(); p.roundRect(66, 0, 78, 66, 3); p.rect(80, 66, 50, 14); p.roundRect(5, 80, 200, 250, 8); return p },
    detail: (ctx) => {
      ctx.lineWidth = 1.5
      ctx.beginPath(); ctx.roundRect(19, 94, 172, 200, 4); ctx.stroke() // grosor del vidrio, base pesada
      ctx.beginPath(); ctx.moveTo(66, 14); ctx.lineTo(144, 14); ctx.stroke() // bisel de la tapa
    },
    letter: { x: 105, y: 196, size: 112 },
  },
  { // Pirámide de vidrio con tapa alta
    width: 240, height: 282,
    path: () => {
      const p = new Path2D()
      p.roundRect(96, 0, 48, 56, 4) // tapa
      p.rect(104, 56, 32, 16) // cuello
      roundedPolygon(p, pyramid, 9)
      return p
    },
    detail: (ctx) => {
      // Pirámide interior (grosor del vidrio), reducida hacia el centro y apoyada en la base.
      const inner = pyramid.map(([x, y]) => [120 + (x - 120) * 0.76, 282 - (282 - y) * 0.8 - 16] as [number, number])
      const p = new Path2D(); roundedPolygon(p, inner, 7)
      ctx.lineWidth = 1.5; ctx.stroke(p)
      ctx.beginPath(); ctx.moveTo(96, 18); ctx.lineTo(144, 18); ctx.stroke() // bisel de la tapa
    },
  },
]
const GAP = 16

function pixelsOf(draw: (ctx: CanvasRenderingContext2D) => void, width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  draw(ctx)
  const data = ctx.getImageData(0, 0, width, height).data
  const points: [number, number][] = []
  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) if (data[(y * width + x) * 4 + 3] > 128) points.push([x, y])
  }
  return points
}

const pick = <T,>(items: T[], count: number) => {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, count)
}

/** Puntos de un frasco: contorno más denso, relleno, y la letra (si tiene) como hueco con borde. */
function sampleBottle(shape: BottleShape, scale: number, count: number) {
  const w = Math.ceil(shape.width * scale)
  const h = Math.ceil(shape.height * scale)
  const path = shape.path()
  const letter = (ctx: CanvasRenderingContext2D, mode: 'fill' | 'stroke') => {
    if (!shape.letter) return
    ctx.font = `400 ${Math.round(shape.letter.size * scale)}px "Cormorant Garamond", Georgia, serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.lineWidth = 1.5
    if (mode === 'fill') ctx.fillText('A', shape.letter.x * scale, shape.letter.y * scale)
    else ctx.strokeText('A', shape.letter.x * scale, shape.letter.y * scale)
  }

  const fill = pixelsOf((ctx) => {
    ctx.scale(scale, scale); ctx.fill(path); ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.globalCompositeOperation = 'destination-out'; letter(ctx, 'fill')
  }, w, h)
  const outline = pixelsOf((ctx) => { ctx.scale(scale, scale); ctx.lineWidth = 2 / scale; ctx.stroke(path) }, w, h)
  const details = shape.detail ? pixelsOf((ctx) => { ctx.scale(scale, scale); shape.detail!(ctx) }, w, h) : []
  const letterEdge = shape.letter ? pixelsOf((ctx) => letter(ctx, 'stroke'), w, h) : []

  const edgeShare = 0.32
  const detailShare = shape.detail ? shape.detailShare ?? 0.2 : 0
  const letterShare = shape.letter ? 0.12 : 0
  return [
    ...pick(outline, Math.round(count * edgeShare)),
    ...pick(details, Math.round(count * detailShare)),
    ...pick(letterEdge, Math.round(count * letterShare)),
    ...pick(fill, Math.round(count * (1 - edgeShare - detailShare - letterShare))),
  ]
}

function buildParticles(width: number, height: number) {
  const unitsWide = collection.reduce((sum, shape) => sum + shape.width, 0) + GAP * (collection.length - 1)
  const unitsTall = Math.max(...collection.map((shape) => shape.height))
  const scale = Math.min((height * 0.8) / unitsTall, (width * 0.94) / unitsWide)
  const baseline = height * 0.5 + (unitsTall * scale) / 2
  const areas = collection.map((shape) => shape.width * shape.height)
  const totalArea = areas.reduce((a, b) => a + b, 0)
  const total = Math.round(Math.min(1400, Math.max(520, (totalArea * scale * scale) / 90)))

  let left = (width - unitsWide * scale) / 2
  const particles: Particle[] = []
  collection.forEach((shape, group) => {
    const offsetX = left
    const offsetY = baseline - shape.height * scale
    left += (shape.width + GAP) * scale
    for (const [px, py] of sampleBottle(shape, scale, Math.round((total * areas[group]) / totalArea))) {
      particles.push({
        hx: offsetX + px + (Math.random() - 0.5) * 2,
        hy: offsetY + py + (Math.random() - 0.5) * 2,
        // Entrada: empiezan dispersas y se juntan en su frasco.
        x: Math.random() * width, y: Math.random() * height, vx: 0, vy: 0,
        r: 0.7 + Math.random() * 1.1, phase: Math.random() * Math.PI * 2, group,
      })
    }
  })
  return particles
}

/** Grafo fijo: cada partícula se une con hasta MAX_LINKS vecinas cercanas (según su lugar en el frasco). */
function buildLinks(particles: Particle[]) {
  const cell = LINK_DISTANCE
  const grid = new Map<string, number[]>()
  particles.forEach((p, i) => {
    const key = `${Math.floor(p.hx / cell)},${Math.floor(p.hy / cell)}`
    grid.set(key, [...(grid.get(key) ?? []), i])
  })
  const links: [number, number][] = []
  particles.forEach((p, i) => {
    const cx = Math.floor(p.hx / cell)
    const cy = Math.floor(p.hy / cell)
    const near: [number, number][] = []
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
      for (const j of grid.get(`${cx + dx},${cy + dy}`) ?? []) {
        if (j <= i) continue
        const d = Math.hypot(particles[j].hx - p.hx, particles[j].hy - p.hy)
        if (d < LINK_DISTANCE) near.push([j, d])
      }
    }
    near.sort((a, b) => a[1] - b[1]).slice(0, MAX_LINKS).forEach(([j]) => links.push([i, j]))
  })
  return links
}

export function ParticleBottle() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let particles: Particle[] = []
    let links: [number, number][] = []
    let width = 0
    let height = 0
    let color = getComputedStyle(canvas).color
    let pointer: { x: number; y: number } | null = null
    let frame = 0
    let raf = 0
    let visible = true

    const setup = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = buildParticles(width, height)
      links = buildLinks(particles)
      if (reduceMotion) {
        particles.forEach((p) => { p.x = p.hx; p.y = p.hy })
        draw(0)
      }
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      ctx.strokeStyle = color
      ctx.fillStyle = color

      // Aristas: se desvanecen al estirarse, así el grafo "se rompe" al dispersarse.
      ctx.lineWidth = 0.5
      for (const [limit, alpha] of [[1.4, 0.22], [2.6, 0.1]] as const) {
        ctx.globalAlpha = alpha
        ctx.beginPath()
        for (const [i, j] of links) {
          const a = particles[i], b = particles[j]
          const rest = Math.hypot(b.hx - a.hx, b.hy - a.hy) || 1
          const ratio = Math.hypot(b.x - a.x, b.y - a.y) / rest
          if (ratio > limit || (limit === 2.6 && ratio <= 1.4)) continue
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
        }
        ctx.stroke()
      }

      ctx.globalAlpha = 0.85
      ctx.beginPath()
      for (const p of particles) {
        const twinkle = reduceMotion ? 1 : 0.85 + Math.sin(time * 0.002 + p.phase) * 0.15
        ctx.moveTo(p.x + p.r * twinkle, p.y)
        ctx.arc(p.x, p.y, p.r * twinkle, 0, Math.PI * 2)
      }
      ctx.fill()
      ctx.globalAlpha = 1
    }

    const step = (time: number) => {
      raf = requestAnimationFrame(step)
      if (!visible) return
      if (++frame % 30 === 0) color = getComputedStyle(canvas).color // por si cambian el tema

      for (const p of particles) {
        // Cada frasco flota a su ritmo y cada partícula "respira" apenas.
        const float = Math.sin(time * 0.0005 + p.group * 2.1) * 5
        const homeX = p.hx + Math.sin(time * 0.0007 + p.phase) * 1.1
        const homeY = p.hy + float + Math.cos(time * 0.0009 + p.phase) * 1.1
        p.vx += (homeX - p.x) * SPRING
        p.vy += (homeY - p.y) * SPRING

        if (pointer) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const distance = Math.hypot(dx, dy)
          if (distance < REPEL_RADIUS && distance > 0.01) {
            const force = (1 - distance / REPEL_RADIUS) ** 2 * 7
            // Un poco de giro lateral para que se vea como humo y no como empujón.
            p.vx += (dx / distance) * force - (dy / distance) * force * 0.35
            p.vy += (dy / distance) * force + (dx / distance) * force * 0.35 - force * 0.15
          }
        }

        p.vx *= DAMPING
        p.vy *= DAMPING
        p.x += p.vx
        p.y += p.vy
      }
      draw(time)
    }

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
    }
    const leave = () => { pointer = null }

    let cancelled = false
    // Espera la tipografía para que la "A" salga en Cormorant y no en la de respaldo.
    const fontsReady = document.fonts?.load('400 120px "Cormorant Garamond"').catch(() => undefined) ?? Promise.resolve()
    void Promise.race([fontsReady, new Promise((resolve) => setTimeout(resolve, 1200))]).then(() => {
      if (cancelled) return
      setup()
      if (!reduceMotion) raf = requestAnimationFrame(step)
    })

    const resizeObserver = new ResizeObserver(() => { if (particles.length) setup() })
    resizeObserver.observe(canvas)
    const intersectionObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    intersectionObserver.observe(canvas)

    if (!reduceMotion) {
      canvas.addEventListener('pointermove', move)
      canvas.addEventListener('pointerdown', move)
      canvas.addEventListener('pointerleave', leave)
      canvas.addEventListener('pointerup', leave)
      canvas.addEventListener('pointercancel', leave)
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerdown', move)
      canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('pointerup', leave)
      canvas.removeEventListener('pointercancel', leave)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-bottle" aria-hidden="true" />
}

import { ArrowRight } from 'lucide-react'
import { Eyebrow } from '@/components/shared/eyebrow'
import { ParticleBottle } from '@/components/sections/particle-bottle'

/** Portada: título principal + colección de frascos de partículas interactiva. */
export function HeroSection() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        {/* El H1 lleva la intención de búsqueda; la frase grande queda igual visualmente. */}
        <h1 className="hero-h1"><Eyebrow>PERFUMES DE DISEÑADO,ARABES Y NICHO EN MONTERREY, N.L.</Eyebrow></h1>
        <span className="hero-holiday-chip">✦ Edición navideña 2026</span>
        <p className="hero-title">Encuentra tu<br />próxima <em>fragancia.</em></p>
        <p>Una selección cuidada de perfumería de diseñador y de nicho. Fragancias para cada personalidad, ocasión y estilo.</p>
        <div className="hero-actions">
          <a href="#catalogo" className="button-primary">Explorar catálogo <ArrowRight size={16} /></a>
          <a href="#contacto" className="button-text">Conócenos <ArrowRight size={14} /></a>
        </div>
        <div className="hero-location"><span className="location-dot" /> Monterrey, Nuevo León, México</div>
      </div>

      <HeroArt />
    </section>
  )
}

function HeroArt() {
  return (
    <div className="hero-art" role="img" aria-label="Colección de frascos de perfume formados por partículas que se dispersan como un aroma">
      <span className="hero-stars" aria-hidden="true" />
      <ParticleBottle />
    </div>
  )
}

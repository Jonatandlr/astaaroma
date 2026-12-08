import { ArrowRight } from 'lucide-react'
import { Eyebrow } from '@/components/shared/eyebrow'

/** Portada: título principal + ilustración de frasco hecha 100% con CSS. */
export function HeroSection() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        {/* El H1 lleva la intención de búsqueda; la frase grande queda igual visualmente. */}
        <h1 className="hero-h1"><Eyebrow>PERFUMES DE DISEÑADOR Y NICHO EN MONTERREY, N.L.</Eyebrow></h1>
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
    <div className="hero-art" aria-label="Composición editorial de perfumería">
      <div className="hero-art-topline"><span>OBJETOS DE AROMA</span><span>01 — 04</span></div>
      <div className="hero-art-rings" />
      <div className="hero-bottle">
        <span className="hero-bottle-cap" />
        <span className="hero-bottle-neck" />
        <span className="hero-bottle-body"><span className="hero-bottle-label">A<br /><small>ASTA</small></span></span>
      </div>
      <div className="hero-stone hero-stone-one" />
      <div className="hero-stone hero-stone-two" />
      <div className="hero-art-caption"><span>ESENCIA · PRESENCIA · IDENTIDAD</span><span>COLECCIÓN 001</span></div>
    </div>
  )
}

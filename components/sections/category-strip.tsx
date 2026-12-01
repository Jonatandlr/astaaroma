import { ArrowRight } from 'lucide-react'
import type { Gender } from '@/src/types/product'
import { genderNames } from '@/src/lib/labels'

const genders: Gender[] = ['men', 'women', 'unisex']

/** Franja "Explora por estilo": filtra por género y baja al catálogo. */
export function CategoryStrip({ onSelectGender }: { onSelectGender: (gender: 'all' | Gender) => void }) {
  const select = (gender: 'all' | Gender) => {
    onSelectGender(gender)
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="category-strip" aria-label="Explorar por categoría" data-reveal>
      <span className="category-label">EXPLORA POR ESTILO</span>
      {genders.map((gender, index) => (
        <button key={gender} onClick={() => select(gender)}>
          <span className="category-number">0{index + 1}</span>{genderNames[gender]}<ArrowRight size={15} />
        </button>
      ))}
      <button className="category-all" onClick={() => select('all')}>Ver todo<ArrowRight size={15} /></button>
    </section>
  )
}

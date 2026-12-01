import { ArrowRight } from 'lucide-react'
import { offerProducts } from '@/src/lib/products'
import { Eyebrow } from '@/components/shared/eyebrow'

/** Banner de ofertas. Solo aparece si algún producto tiene `salePrice` < `price`. */
export function OffersSection({ onShowOffers }: { onShowOffers: () => void }) {
  if (offerProducts.length === 0) return null

  return (
    <section className="offer-section" id="ofertas" data-reveal>
      <div className="offer-copy">
        <Eyebrow>UNA OPORTUNIDAD ESPECIAL</Eyebrow>
        <h2>Buenas fragancias.<br /><em>Mejores momentos.</em></h2>
        <p>Descubre las promociones vigentes en nuestra selección.</p>
        <a className="button-light" href="#catalogo" onClick={onShowOffers}>Ver ofertas <ArrowRight size={15} /></a>
      </div>
      <div className="offer-mark"><span>ASTA</span><span>AROMA</span><i /></div>
    </section>
  )
}

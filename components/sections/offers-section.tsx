import { ArrowRight } from 'lucide-react'
import { offerProducts } from '@/src/lib/products'
import { Eyebrow } from '@/components/shared/eyebrow'

/** Banner de ofertas. Solo aparece si algún producto tiene `salePrice` < `price`. */
export function OffersSection({ onShowOffers }: { onShowOffers: () => void }) {
  if (offerProducts.length === 0) return null

  return (
    <section className="offer-section" id="ofertas" data-reveal>
      <div className="holiday-ornaments" aria-hidden="true">
        <i style={{ left: '8%', height: 46 }} />
        <i style={{ left: '22%', height: 78 }} />
        <i style={{ left: '41%', height: 34 }} />
        <i style={{ left: '58%', height: 64 }} />
        <i style={{ left: '91%', height: 52 }} />
      </div>
      <div className="offer-copy">
        <Eyebrow>EDICIÓN NAVIDEÑA</Eyebrow>
        <h2>Regala una fragancia.<br /><em>15% de descuento.</em></h2>
        <p>En nuestra selección de fragancias, solo esta temporada navideña.</p>
        <a className="button-light" href="#catalogo" onClick={onShowOffers}>Ver ofertas <ArrowRight size={15} /></a>
      </div>
      <div className="offer-mark"><span>ASTA</span><span>AROMA</span><i /></div>
    </section>
  )
}

import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { Eyebrow } from '@/components/shared/eyebrow'

const services = [
  { Icon: MessageCircle, title: 'Atención personalizada', text: 'Te ayudamos a elegir tu próxima fragancia.' },
  { Icon: Check, title: 'Consulta disponibilidad', text: 'Pregunta por el aroma que buscas.' },
  { Icon: ArrowRight, title: 'Entregas y envíos', text: 'Entrega en persona en Monterrey y envíos por paquetería a todo México.' },
]

export function ServiceSection() {
  return (
    <section className="service-section" data-reveal>
      <div className="service-intro">
        <Eyebrow>A TU MANERA</Eyebrow>
        <h2>Elegir bien<br />se siente <em>bien.</em></h2>
        <p>Estamos para ayudarte a encontrar un aroma que hable de ti.</p>
      </div>
      <div className="service-list">
        {services.map(({ Icon, title, text }, index) => (
          <div key={title}>
            <span className="service-number">0{index + 1}</span>
            <span className="service-symbol"><Icon size={18} /></span>
            <span><strong>{title}</strong><small>{text}</small></span>
          </div>
        ))}
      </div>
    </section>
  )
}

import { ArrowRight, MessageCircle } from 'lucide-react'
import { store } from '@/src/lib/products'
import { Eyebrow } from '@/components/shared/eyebrow'
import { WhatsAppLink } from '@/components/shared/whatsapp-link'
import { SocialIconLinks } from '@/components/shared/social-links'

export function ContactSection() {
  return (
    <section className="contact-section" id="contacto" data-reveal>
      <div>
        <Eyebrow>HABLEMOS DE AROMAS</Eyebrow>
        <h2>¿Buscas algo<br /><em>en particular?</em></h2>
      </div>
      <div className="contact-action">
        <p>Escríbenos. Nos encantará ayudarte a encontrarlo.</p>
        <WhatsAppLink className="button-light"><MessageCircle size={17} /> Platicar por WhatsApp <ArrowRight size={15} /></WhatsAppLink>
        {!store.whatsappNumber && <span className="setup-note light-note">Canal de WhatsApp próximamente.</span>}
        <SocialIconLinks />
      </div>
      <span className="contact-coordinate">25° 41&apos; N · 100° 19&apos; O</span>
    </section>
  )
}

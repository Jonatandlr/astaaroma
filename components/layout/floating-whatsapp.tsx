import { MessageCircle } from 'lucide-react'
import { WhatsAppLink } from '@/components/shared/whatsapp-link'

/** Botón circular fijo en la esquina (solo aparece si hay número configurado). */
export function FloatingWhatsApp() {
  return (
    <WhatsAppLink className="floating-whatsapp" ariaLabel="Escríbenos por WhatsApp">
      <MessageCircle size={21} />
    </WhatsAppLink>
  )
}

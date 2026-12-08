import type { ReactNode } from 'react'
import { store } from '@/src/lib/products'

/* lucide-react ya no incluye logos de marcas, así que van como SVG en línea. */
const iconProps = { width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': true } as const

const InstagramIcon = () => (
  <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)

const FacebookIcon = () => (
  <svg {...iconProps} fill="currentColor">
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21z" />
  </svg>
)

const TikTokIcon = () => (
  <svg {...iconProps} fill="currentColor">
    <path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v2.6c-1.4.1-2.6-.3-3.9-1.1v5.6c0 3.6-3.1 5.9-6.3 5.1-3.9-1-4.6-6.2-.9-8 .9-.4 1.9-.5 2.9-.4v2.7c-.4-.1-.8-.2-1.2-.1-1.6.2-2.3 2-1.3 3.2 1 1.2 3.4.7 3.4-1.6V3z" />
  </svg>
)

/** Redes de store.json; las que estén vacías ("") no se muestran. */
export const socialNetworks: { label: string; url: string; icon: ReactNode }[] = [
  { label: 'Instagram', url: store.instagramUrl, icon: <InstagramIcon /> },
  { label: 'Facebook', url: store.facebookUrl, icon: <FacebookIcon /> },
  { label: 'TikTok', url: store.tiktokUrl, icon: <TikTokIcon /> },
].filter((network) => network.url?.trim())

/** Fila de botones redondos con el logo de cada red. */
export function SocialIconLinks({ className = '' }: { className?: string }) {
  if (!socialNetworks.length) return null
  return (
    <div className={`social-icons ${className}`.trim()}>
      {socialNetworks.map(({ label, url, icon }) => (
        <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={`Síguenos en ${label}`} title={label}>
          {icon}
        </a>
      ))}
    </div>
  )
}

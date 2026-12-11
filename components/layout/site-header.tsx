'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Menu, MessageCircle, X } from 'lucide-react'
import type { Gender } from '@/src/types/product'
import { HolidayLights } from '@/components/layout/holiday-lights'
import { WhatsAppLink } from '@/components/shared/whatsapp-link'

interface SiteHeaderProps {
  /** En la portada, los enlaces Hombre/Mujer/Unisex filtran el catálogo además de navegar. */
  onSelectGender?: (gender: Gender) => void
}

const navLinks: { label: string; href: string; gender?: Gender }[] = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Catálogo', href: '/#catalogo' },
  { label: 'Hombre', href: '/#catalogo', gender: 'men' },
  { label: 'Mujer', href: '/#catalogo', gender: 'women' },
  { label: 'Unisex', href: '/#catalogo', gender: 'unisex' },
  { label: 'Ofertas', href: '/#ofertas' },
  { label: 'Contacto', href: '/#contacto' },
]

export function SiteHeader({ onSelectGender }: SiteHeaderProps = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="site-header" style={{ backdropFilter: 'blur(16px) saturate(140%)' }}>
      <a className="brand-lockup" href="/#inicio" aria-label="ASTA AROMA, inicio">
        <Image src="/images/brand/logo.svg" alt="ASTA AROMA — Perfumería" width={1121} height={782} className="brand-image" priority />
      </a>

      {/* Temporada navideña: solo modo oscuro. Para volver a permitir el tema claro, reponer <ThemeSwitcher />. */}

      <button
        className="mobile-menu-button"
        aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={mobileMenuOpen}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X /> : <Menu />}
      </button>

      <nav className={`main-nav${mobileMenuOpen ? ' nav-open' : ''}`} aria-label="Navegación principal">
        {navLinks.map(({ label, href, gender }) => (
          <a
            key={label}
            href={href}
            onClick={() => {
              if (gender) onSelectGender?.(gender)
              setMobileMenuOpen(false)
            }}
          >
            {label}
          </a>
        ))}
      </nav>

      <WhatsAppLink className="header-whatsapp"><MessageCircle size={15} /> WhatsApp</WhatsAppLink>

      <HolidayLights />
    </header>
  )
}

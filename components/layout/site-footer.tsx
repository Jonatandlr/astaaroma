import Image from 'next/image'
import { store } from '@/src/lib/products'
import { socialNetworks } from '@/components/shared/social-links'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="brand-lockup footer-brand" href="/#inicio" aria-label="ASTA AROMA, inicio">
        <Image src="/images/brand/logo.svg" alt="ASTA AROMA — Perfumería" width={1121} height={782} className="brand-image" />
      </a>
      <span className="footer-location">{store.location}</span>
      <div className="social-links">
        {socialNetworks.map(({ label, url }) => <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>)}
        <a href="/#catalogo">Catálogo</a>
      </div>
      <span className="copyright">© {new Date().getFullYear()} ASTA AROMA</span>
    </footer>
  )
}

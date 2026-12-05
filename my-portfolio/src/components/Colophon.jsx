import { brand, navLinks, socials } from '../lib/siteConfig'
import { BrandIcon, Icon } from './Icons'

export default function Colophon() {
  const sections = [...navLinks, { label: 'Contact', href: '/#contact' }]

  return (
    <footer className="colophon on-ink">
      <div className="wrap">
        <div className="colophon__grid">
          <div>
            <p className="colophon__mark" aria-hidden="true">
              Eljo
            </p>
            <p style={{ marginTop: '1.25rem', maxWidth: '34ch', fontWeight: 700, color: 'var(--on-ink-2)' }}>
              {brand.name}. A small digital marketing studio in {brand.location}, bringing US local businesses more bookings, calls and customers.
            </p>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${brand.email}`}>
                  <Icon name="mail" />
                  {brand.email}
                </a>
              </li>
              <li>
                <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
                  <BrandIcon name="whatsapp" />
                  {brand.whatsappLabel}
                </a>
              </li>
            </ul>
          </div>
          {(socials.instagram || socials.linkedin) && (
            <div>
              <h2>Follow</h2>
              <ul>
                {socials.instagram && (
                  <li>
                    <a href={socials.instagram} target="_blank" rel="noopener noreferrer">
                      <BrandIcon name="instagram" />
                      Instagram
                    </a>
                  </li>
                )}
                {socials.linkedin && (
                  <li>
                    <a href={socials.linkedin} target="_blank" rel="noopener noreferrer">
                      <BrandIcon name="linkedin" />
                      LinkedIn
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
          <nav aria-label="Footer">
            <h2>On this page</h2>
            <ul>
              {sections.map(link => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="colophon__base">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {brand.name} · {brand.location}
          </span>
        </div>
      </div>
    </footer>
  )
}

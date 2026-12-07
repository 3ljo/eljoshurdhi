import { brand, socials } from '../lib/siteConfig'
import { BrandIcon, Icon } from './Icons'

export default function Colophon() {
  return (
    <footer className="colophon on-ink">
      <div className="wrap">
        <div className="colophon__grid">
          <div>
            <p className="colophon__mark" aria-hidden="true">
              Eljo
            </p>
            <p style={{ marginTop: '1.25rem', maxWidth: '34ch', fontWeight: 700, color: 'var(--on-ink-2)' }}>
              {brand.name}. A digital marketing studio bringing businesses, local or online, more customers, sales and bookings.
            </p>
          </div>
          <div>
            <h2>Contact</h2>
            <ul className="contact-icons contact-icons--sm">
              <li>
                <a href={`mailto:${brand.email}`} aria-label="Email" title="Email">
                  <Icon name="mail" />
                </a>
              </li>
              <li>
                <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (opens in a new tab)" title="WhatsApp">
                  <BrandIcon name="whatsapp" />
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
        </div>
        <div className="colophon__base">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {brand.name}
          </span>
        </div>
      </div>
    </footer>
  )
}

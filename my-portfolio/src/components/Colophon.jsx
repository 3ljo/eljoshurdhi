import { brand, socials } from '../lib/siteConfig'
import { BrandIcon, Icon } from './Icons'
import Logo from './Logo'

export default function Colophon() {
  const links = [
    socials.instagram && { href: socials.instagram, label: 'Instagram', icon: <BrandIcon name="instagram" /> },
    socials.linkedin && { href: socials.linkedin, label: 'LinkedIn', icon: <BrandIcon name="linkedin" /> },
    { href: brand.whatsapp, label: 'WhatsApp', icon: <BrandIcon name="whatsapp" /> },
    { href: `mailto:${brand.email}`, label: 'Email', icon: <Icon name="mail" />, self: true },
  ].filter(Boolean)

  return (
    <footer className="colophon">
      <div className="wrap colophon__row">
        <Logo />
        <ul className="colophon__links">
          {links.map(l => (
            <li key={l.label}>
              <a
                href={l.href}
                title={l.label}
                aria-label={l.self ? l.label : `${l.label} (opens in a new tab)`}
                {...(l.self ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {l.icon}
              </a>
            </li>
          ))}
        </ul>
        <span suppressHydrationWarning>
          © {new Date().getFullYear()} {brand.name}
        </span>
      </div>
    </footer>
  )
}

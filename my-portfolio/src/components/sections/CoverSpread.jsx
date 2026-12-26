import { useContent } from '../../i18n'
import { socials } from '../../lib/siteConfig'
import BookCall from '../BookCall'
import { Icon } from '../Icons'
import { studioSrcSet } from '../../lib/media'

// The hero is the studio: the same warm grey wall as the photo, so Eljo sits
// in the page rather than in a box. Headline left, photo right; on phones the
// photo follows the copy and fades up into the wall.
const PHOTO = 'hero'

export default function CoverSpread() {
  const { ui, hero, heroTags } = useContent()
  return (
    <section className="hero" aria-labelledby="cover-title">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">{ui.heroEyebrow}</p>
          <h1 id="cover-title" className="hero__title">
            {hero.headline.map(line => (
              <span key={line} className="line">
                {line}
              </span>
            ))}
          </h1>
          <p className="hero__sub">{hero.subline}</p>
          <div className="hero__actions">
            <BookCall className="btn btn-lg" />
            {socials.instagram && (
              <a className="btn btn-lg btn-line" href={socials.instagram} target="_blank" rel="noopener noreferrer">
                {ui.heroDm}
                <span className="sr-only">{ui.newTab}</span>
                <Icon name="arrowUpRight" className="btn-arrow" strokeWidth={2.4} />
              </a>
            )}
          </div>
          <ul className="hero__tags" aria-label={ui.heroTagsLabel}>
            {heroTags.map(tag => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>

        <figure className="hero__photo">
          <img
            src={`/media/studio/${PHOTO}-1520.webp`}
            srcSet={studioSrcSet(PHOTO)}
            sizes="(min-width: 1024px) 42vw, 100vw"
            alt={ui.heroPhotoAlt}
            width="1520"
            height="2688"
            fetchPriority="high"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  )
}

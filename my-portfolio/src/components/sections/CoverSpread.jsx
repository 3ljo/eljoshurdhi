import { Fragment } from 'react'
import { hero } from '../../lib/siteConfig'
import BookCall from '../BookCall'
import { LoopVideo, Picture } from '../Media'

// The hero: the portrait on the left; on the right the headline, one line
// on what we do, and one button. Everything else lives further down.
export default function CoverSpread() {
  return (
    <section className="spread" aria-labelledby="cover-title">
      <div className="cover-left">
        <Picture
          name="portrait"
          eager
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt="Eljo Shurdhi in a black t-shirt, arms crossed, in front of a graffiti wall"
        />
        <LoopVideo name="portrait" label="the moving portrait" minWidth={1024} toggleStyle={{ left: '1rem', bottom: '1rem' }} />
        <p className="masthead" aria-hidden="true">
          <span>Eljo</span>
        </p>
      </div>

      <div className="cover-right">
        <h1 id="cover-title" className="cover-title">
          {hero.headline.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && ' '}
              <span className="line">
                <span>{line}</span>
              </span>
            </Fragment>
          ))}
        </h1>
        <p className="cover-sub">{hero.subline}</p>

        <div className="cover-actions">
          <BookCall className="btn btn-block cover-cta" />
        </div>
      </div>
    </section>
  )
}

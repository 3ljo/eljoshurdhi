import { Icon } from '../components/Icons'
import { Picture } from '../components/Media'

export default function NotFound() {
  return (
    <main id="main" className="notfound on-ink">
      <Picture name="posters" alt="" sizes="100vw" />
      <div className="wrap" style={{ paddingBlock: 'clamp(4rem, 8vw, 7rem)' }}>
        <h1 className="display" style={{ fontSize: 'clamp(3.25rem, 1.5rem + 7vw, 8rem)', maxWidth: '12ch' }}>
          This page doesn’t exist.
        </h1>
        <p className="lead" style={{ marginTop: '1.25rem' }}>
          Old or mistyped link. Everything is on the home page.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 1.75rem', alignItems: 'center', marginTop: '2rem' }}>
          <a href="/" className="btn btn-light btn-lg">
            Go to the home page
            <Icon name="arrowRight" className="btn-arrow" />
          </a>
        </div>
      </div>
    </main>
  )
}

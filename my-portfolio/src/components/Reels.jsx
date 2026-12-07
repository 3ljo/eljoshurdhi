import { useContext, useEffect, useRef, useState } from 'react'
import { ContactHref } from '../lib/contactHref'
import { Icon } from './Icons'

// Small extra strokes for the feed's controls, in the same 24x24 style.
const PATH = {
  up: 'M6 15l6-6 6 6',
  down: 'M6 9l6 6 6-6',
  soundOn: 'M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12',
  soundOff: 'M4 9v6h4l5 4V5L8 9H4zM17 9.5l5 5M22 9.5l-5 5',
  heart: 'M12 20s-7.5-4.6-9.2-9.3C1.6 7.4 3.6 4 7 4c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.4 3.4 4.2 6.7C19.5 15.4 12 20 12 20z',
}
function Stroke({ d, filled = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}

const motionAllowed = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: no-preference)').matches && !navigator.connection?.saveData

// The video ads as a vertical feed in a phone, like TikTok or Reels: one ad
// fills the screen, swipe (or scroll, or the arrows) for the next. The ad on
// screen plays muted on its own; tap it to pause, use the speaker for sound.
// Videos only load when their slide is on screen or next to it.
export function ReelsFeed({ ads }) {
  const contactHref = useContext(ContactHref)
  const feedRef = useRef(null)
  const videoRefs = useRef([])
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [muted, setMuted] = useState(true)
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const [liked, setLiked] = useState({})

  // Which slide fills the phone.
  useEffect(() => {
    const feed = feedRef.current
    if (!feed) return undefined
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          // A new slide starts fresh.
          setActive(Number(entry.target.dataset.index))
          setPaused(!motionAllowed())
          setProgress(0)
        })
      },
      { root: feed, threshold: 0.6 },
    )
    feed.querySelectorAll('.reels-slide').forEach(slide => observer.observe(slide))
    return () => observer.disconnect()
  }, [])

  // Whether the phone itself is on the page's screen.
  useEffect(() => {
    const feed = feedRef.current
    if (!feed) return undefined
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    observer.observe(feed)
    return () => observer.disconnect()
  }, [])

  // Play the slide on screen, stop and rewind the others.
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return
      if (i === active && inView && !paused) {
        video.muted = muted
        if (i === active && (motionAllowed() || !muted)) video.play().catch(() => setPaused(true))
      } else {
        video.pause()
        if (i !== active) video.currentTime = 0
      }
    })
  }, [active, inView, paused, muted])

  const goTo = index => {
    const feed = feedRef.current
    if (!feed) return
    const clamped = Math.max(0, Math.min(ads.length - 1, index))
    feed.scrollTo({ top: clamped * feed.clientHeight, behavior: motionAllowed() ? 'smooth' : 'auto' })
  }

  const togglePlay = () => setPaused(p => !p)

  return (
    <div className="reels-stage">
      <div className="reels-phone">
        <div className="reels-phone__top" aria-hidden="true">
          <span>Following</span>
          <b>For You</b>
        </div>
        <div
          ref={feedRef}
          className="reels-feed"
          tabIndex={0}
          role="region"
          aria-roledescription="video feed"
          aria-label="Video ads. Scroll or swipe up for the next one."
        >
          {ads.map((ad, i) => {
            const near = Math.abs(i - active) <= 1
            return (
              <article key={ad.slug} className="reels-slide" data-index={i} aria-label={`${i + 1} of ${ads.length}: ${ad.title}`}>
                <img
                  className="reels-slide__poster"
                  src={`/media/reels/${ad.slug}.jpg`}
                  alt=""
                  width="540"
                  height="960"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <video
                  ref={el => (videoRefs.current[i] = el)}
                  className="reels-slide__video"
                  src={near ? `/media/reels/${ad.slug}.mp4` : undefined}
                  poster={`/media/reels/${ad.slug}.jpg`}
                  playsInline
                  loop
                  muted
                  preload={i === active ? 'auto' : 'none'}
                  aria-label={`“${ad.title}”, 30-second video ad for Eljo Shurdhi’s studio`}
                  onTimeUpdate={e => i === active && setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 30))}
                />
                <button
                  type="button"
                  className="reels-slide__tap"
                  onClick={togglePlay}
                  aria-label={paused && i === active ? `Play ${ad.title}` : `Pause ${ad.title}`}
                >
                  {paused && i === active && (
                    <span className="reels-slide__bigplay" aria-hidden="true">
                      <Icon name="play" strokeWidth={2.4} />
                    </span>
                  )}
                </button>

                <div className="reels-rail">
                  <span className="reels-rail__avatar" aria-hidden="true">
                    E
                  </span>
                  <button
                    type="button"
                    className={`reels-rail__btn ${liked[ad.slug] ? 'is-on' : ''}`}
                    onClick={() => setLiked(l => ({ ...l, [ad.slug]: !l[ad.slug] }))}
                    aria-pressed={!!liked[ad.slug]}
                    aria-label={`Like ${ad.title}`}
                  >
                    <Stroke d={PATH.heart} filled={!!liked[ad.slug]} />
                  </button>
                  <button
                    type="button"
                    className="reels-rail__btn"
                    onClick={() => setMuted(m => !m)}
                    aria-pressed={!muted}
                    aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                  >
                    <Stroke d={muted ? PATH.soundOff : PATH.soundOn} />
                  </button>
                  <a href={contactHref} className="reels-rail__btn reels-rail__btn--cta" aria-label="Get a video ad like this">
                    <Icon name="arrowUpRight" strokeWidth={2.4} />
                  </a>
                </div>

                <div className="reels-caption">
                  <p className="reels-caption__user">@eljoshurdhi</p>
                  <h4>{ad.title}</h4>
                  <p>{ad.about}</p>
                </div>
              </article>
            )
          })}
        </div>
        <div className="reels-progress" aria-hidden="true">
          <i style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>

      <div className="reels-nav">
        <button
          type="button"
          className="reels-nav__btn"
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          aria-label="Previous video"
        >
          <Stroke d={PATH.up} />
        </button>
        <p className="reels-nav__count" aria-live="polite">
          {active + 1} / {ads.length}
        </p>
        <button
          type="button"
          className="reels-nav__btn"
          onClick={() => goTo(active + 1)}
          disabled={active === ads.length - 1}
          aria-label="Next video"
        >
          <Stroke d={PATH.down} />
        </button>
      </div>
    </div>
  )
}

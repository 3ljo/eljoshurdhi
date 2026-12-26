import { useEffect, useRef, useState } from 'react'
import { fmt, useContent } from '../i18n'
import { Icon } from './Icons'

// Small extra strokes for the feed's controls, in the same 24x24 style.
const PATH = {
  up: 'M6 15l6-6 6 6',
  down: 'M6 9l6 6 6-6',
  soundOn: 'M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12',
  soundOff: 'M4 9v6h4l5 4V5L8 9H4zM17 9.5l5 5M22 9.5l-5 5',
}
function Stroke({ d }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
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

// The video ads as a vertical feed in an iPhone: one ad fills the screen,
// swipe (or scroll, or the arrows) for the next. The ad on screen plays with
// sound. Browsers refuse sound before the visitor has touched the page, so
// then it starts muted and the sound comes on at their first click or tap.
// Tap the video to pause; the speaker beside the phone mutes it.
// Nothing sits on top of the video.
// Videos only load when their slide is on screen or next to it.
export function ReelsFeed({ ads }) {
  const { ui } = useContent()
  const feedRef = useRef(null)
  const videoRefs = useRef([])
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [muted, setMuted] = useState(false)
  // True while the browser is holding the sound back until the first tap.
  const [soundBlocked, setSoundBlocked] = useState(false)
  const silent = muted || soundBlocked
  // Set for the rest of the tap that turned the sound on, so it doesn't also pause.
  const justUnlocked = useRef(false)
  const [paused, setPaused] = useState(false)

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
        video.muted = silent
        if (motionAllowed() || !silent)
          video.play().catch(err => {
            if (err.name !== 'NotAllowedError' || video.muted) return setPaused(true)
            // No sound allowed yet: play muted and wait for the first tap.
            setSoundBlocked(true)
            video.muted = true
            if (motionAllowed()) video.play().catch(() => setPaused(true))
            else setPaused(true)
          })
      } else {
        video.pause()
        if (i !== active) video.currentTime = 0
      }
    })
  }, [active, inView, paused, silent])

  // The first click, tap or key anywhere on the page turns the sound on.
  // It is set on the playing video right inside the event, which is what
  // Safari needs to allow it.
  useEffect(() => {
    if (!soundBlocked) return undefined
    const unlock = e => {
      if (e.target instanceof Element && e.target.closest('.reels-nav__btn--sound')) return
      videoRefs.current.forEach(video => {
        if (video && !video.paused) video.muted = false
      })
      setSoundBlocked(false)
      justUnlocked.current = true
      setTimeout(() => (justUnlocked.current = false), 0)
    }
    const events = ['click', 'touchend', 'keydown']
    events.forEach(type => document.addEventListener(type, unlock, true))
    return () => events.forEach(type => document.removeEventListener(type, unlock, true))
  }, [soundBlocked])

  const toggleSound = () => {
    const video = videoRefs.current[active]
    if (soundBlocked) {
      if (video) video.muted = false
      setSoundBlocked(false)
      setMuted(false)
    } else setMuted(m => !m)
  }



  const goTo = index => {
    const feed = feedRef.current
    if (!feed) return
    const clamped = Math.max(0, Math.min(ads.length - 1, index))
    feed.scrollTo({ top: clamped * feed.clientHeight, behavior: motionAllowed() ? 'smooth' : 'auto' })
  }

  // While the sound is held back, a tap on the video only turns the sound
  // on (the page-wide listener does that); it doesn't pause.
  const togglePlay = () => {
    if (!soundBlocked && !justUnlocked.current) setPaused(p => !p)
  }

  return (
    <div className="reels-stage">
      <div className="reels-phone">
        <span className="reels-phone__btn reels-phone__btn--action" aria-hidden="true" />
        <span className="reels-phone__btn reels-phone__btn--up" aria-hidden="true" />
        <span className="reels-phone__btn reels-phone__btn--down" aria-hidden="true" />
        <span className="reels-phone__btn reels-phone__btn--side" aria-hidden="true" />
        <div className="reels-screen">
        <div className="reels-status" aria-hidden="true">
          <span>9:41</span>
          <i className="reels-status__island" />
          <span className="reels-status__icons">
            <b className="reels-status__signal" />
            <b className="reels-status__battery" />
          </span>
        </div>
        <div
          ref={feedRef}
          className="reels-feed"
          tabIndex={0}
          role="region"
          aria-roledescription="video feed"
          aria-label={ui.reelsFeed}
        >
          {ads.map((ad, i) => {
            const near = Math.abs(i - active) <= 1
            return (
              <article key={ad.slug} className="reels-slide" data-index={i} aria-label={fmt(ui.reelsOf, { n: i + 1, total: ads.length, title: ad.title })}>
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
                  aria-label={fmt(ui.reelsVideo, { title: ad.title })}
                />
                <button
                  type="button"
                  className="reels-slide__tap"
                  onClick={togglePlay}
                  aria-label={fmt(paused && i === active ? ui.reelsPlay : ui.reelsPause, { title: ad.title })}
                >
                  {soundBlocked && i === active && (
                    <span className="reels-slide__sound" aria-hidden="true">
                      <Stroke d={PATH.soundOn} />
                      {ui.tapForSound}
                    </span>
                  )}
                  {paused && i === active && (
                    <span className="reels-slide__bigplay" aria-hidden="true">
                      <Icon name="play" strokeWidth={2.4} />
                    </span>
                  )}
                </button>

              </article>
            )
          })}
        </div>
        <i className="reels-home" aria-hidden="true" />
        </div>
      </div>

      <div className="reels-nav">
        <button
          type="button"
          className="reels-nav__btn"
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          aria-label={ui.reelsPrev}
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
          aria-label={ui.reelsNext}
        >
          <Stroke d={PATH.down} />
        </button>
        <button
          type="button"
          className="reels-nav__btn reels-nav__btn--sound"
          onClick={toggleSound}
          aria-pressed={!silent}
          aria-label={silent ? ui.soundOn : ui.soundOff}
        >
          <Stroke d={silent ? PATH.soundOff : PATH.soundOn} />
        </button>
      </div>
    </div>
  )
}

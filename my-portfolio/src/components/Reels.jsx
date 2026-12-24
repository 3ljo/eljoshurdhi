import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icons'

// Small extra strokes for the feed's controls, in the same 24x24 style.
const PATH = {
  up: 'M6 15l6-6 6 6',
  down: 'M6 9l6 6 6-6',
  soundOn: 'M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12',
  soundOff: 'M4 9v6h4l5 4V5L8 9H4zM17 9.5l5 5M22 9.5l-5 5',
  full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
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
// Tap the video to pause; the buttons beside the phone mute and go full screen.
// Nothing sits on top of the video.
// Videos only load when their slide is on screen or next to it.
export function ReelsFeed({ ads }) {
  const feedRef = useRef(null)
  const videoRefs = useRef([])
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [muted, setMuted] = useState(false)
  // True while the browser is holding the sound back until the first tap.
  const [soundBlocked, setSoundBlocked] = useState(false)
  const silent = muted || soundBlocked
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
    }
    const events = ['click', 'touchend', 'keydown']
    events.forEach(type => document.addEventListener(type, unlock, true))
    return () => events.forEach(type => document.removeEventListener(type, unlock, true))
  }, [soundBlocked])

  // Show the browser's own controls while a video is full screen.
  useEffect(() => {
    const onChange = () => videoRefs.current.forEach(video => video && (video.controls = document.fullscreenElement === video))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggleSound = () => {
    const video = videoRefs.current[active]
    if (soundBlocked) {
      if (video) video.muted = false
      setSoundBlocked(false)
      setMuted(false)
    } else setMuted(m => !m)
  }

  const fullScreen = () => {
    const video = videoRefs.current[active]
    if (!video) return
    video.muted = false
    setSoundBlocked(false)
    setMuted(false)
    setPaused(false)
    if (video.paused) video.play().catch(() => {})
    if (video.requestFullscreen) video.requestFullscreen().catch(() => {})
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen() // iPhone Safari
  }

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
        <button
          type="button"
          className="reels-nav__btn reels-nav__btn--sound"
          onClick={toggleSound}
          aria-pressed={!silent}
          aria-label={silent ? 'Turn sound on' : 'Turn sound off'}
        >
          <Stroke d={silent ? PATH.soundOff : PATH.soundOn} />
        </button>
        <button type="button" className="reels-nav__btn" onClick={fullScreen} aria-label="Watch full screen">
          <Stroke d={PATH.full} />
        </button>
      </div>
    </div>
  )
}

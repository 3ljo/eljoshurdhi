import { motion } from 'motion/react'

// The waiter's dome. It rests, rattles while he thinks, and lifts off the dish.
const dome = {
  rest: { y: 0, rotate: 0, opacity: 1 },
  busy: { y: [0, -5, 0, -2, 0], rotate: [0, -2.5, 0, 2, 0], opacity: 1, transition: { duration: 0.7, repeat: Infinity, repeatDelay: 0.25 } },
  lift: { y: -110, rotate: -16, opacity: 0, transition: { duration: 0.6, ease: [0.3, 0, 0.2, 1] } },
}
const tray = { rest: { opacity: 1 }, busy: { opacity: 1 }, lift: { opacity: 0, transition: { duration: 0.25 } } }

export default function Cloche({ mode = 'rest' }) {
  return (
    <svg className="cloche" viewBox="0 0 200 132" aria-hidden="true">
      <motion.g variants={dome} initial="rest" animate={mode} style={{ originX: 0.5, originY: 1 }}>
        <circle cx="100" cy="17" r="9" fill="var(--ink)" />
        <path d="M22 110a78 84 0 0 1 156 0z" fill="var(--ink)" />
        <path d="M42 94a60 60 0 0 1 34-46" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
      </motion.g>
      <motion.rect variants={tray} initial="rest" animate={mode} x="6" y="114" width="188" height="10" rx="5" fill="var(--ink)" />
    </svg>
  )
}

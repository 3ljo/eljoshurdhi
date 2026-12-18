import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Back, Forward, Macros, Plate, Stepper, tint } from './Dish'
import { money } from './text'

// The round table. Plates sit on its rim; turning it brings the next dish to
// the front and the room takes that dish's colour. Swipe, arrows or a tap on a
// plate all turn it.
export default function Table({ list, focus, qty, t, lang, onColor, children }) {
  const n = list.length
  const loops = n >= 5
  const step = loops ? 360 / n : 60
  const [turn, setTurn] = useState(() => Math.max(list.findIndex(d => d.id === focus?.id), 0)) // counts on past the end, so the table never spins back
  const still = useReducedMotion()
  const rot = useMotionValue(still ? 0 : 70)
  const from = useRef(0)
  const moved = useRef(false)
  const at = ((turn % n) + n) % n
  const dish = list[at]

  useEffect(() => {
    const run = animate(rot, -turn * step, still ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 17 })
    return () => run.stop()
  }, [turn, step, rot, still])
  useEffect(() => onColor(tint[dish.id]), [dish.id, onColor])

  const clamp = to => (loops ? to : Math.min(Math.max(to, 0), n - 1))
  const turnsTo = i => {
    let d = i - at
    if (loops && d > n / 2) d -= n
    if (loops && d < -n / 2) d += n
    return turn + d
  }

  // The waiter picked a dish: turn the table to it.
  useEffect(() => {
    const i = list.findIndex(d => d.id === focus?.id)
    if (i >= 0) setTurn(turnsTo(i))
  }, [focus])

  return (
    <motion.section
      className="table"
      aria-roledescription="carousel"
      aria-label={t.fromKitchen}
      onPanStart={() => { from.current = rot.get(); moved.current = true }}
      onPan={(_, i) => rot.set(from.current + i.offset.x * 0.22)}
      onPanEnd={(_, i) => {
        const goal = Math.round(-(rot.get() + i.velocity.x * 0.02) / step)
        const to = clamp(Math.min(Math.max(goal, turn - 1), turn + 1))
        if (to === turn) animate(rot, -turn * step, { type: 'spring', stiffness: 120, damping: 18 })
        else setTurn(to)
        setTimeout(() => { moved.current = false }, 50)
      }}
    >
      <div className="table__top" aria-hidden="true">
        <motion.div className="table__spin" style={{ rotate: rot }}>
          {list.map((d, i) => (
            <div key={d.id} className="table__seat" style={{ transform: `rotate(${i * step}deg) translateY(calc(var(--r) * -1))` }}>
              <motion.div
                className="table__plate"
                initial={false}
                animate={{ scale: i === at ? 1 : 0.6 }}
                whileHover={i === at ? undefined : { scale: 0.66 }}
                onClick={() => { if (!moved.current) setTurn(turnsTo(i)) }}
              >
                <Plate dish={d} size="table" eager />
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="table__card">
        <div className="table__name">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -18, filter: 'blur(6px)', transition: { duration: 0.16 } }}
            >
              <h2 aria-live="polite">{dish.name[lang]}</h2>
              <p>{dish.text[lang]}</p>
              <Macros dish={dish} t={t} short />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="table__buy">
          {n > 1 && <button type="button" className="round" aria-label={t.prev} disabled={!loops && at === 0} onClick={() => setTurn(clamp(turn - 1))}><Back /></button>}
          <span className="table__price">{money(dish.price, lang)}</span>
          <Stepper dish={dish} qty={qty(dish.id)} t={t} lang={lang} word />
          {n > 1 && <button type="button" className="round" aria-label={t.next} disabled={!loops && at === n - 1} onClick={() => setTurn(clamp(turn + 1))}><Forward /></button>}
        </div>
        {children}
      </div>
    </motion.section>
  )
}

import { AnimatePresence, motion } from 'motion/react'
import { addQty, setQty } from './store'
import { money } from './text'

// Each photographed dish lends the page its own colour.
export const tint = {
  fergese: '#f4924a',
  'sallate-fshati': '#a9c96a',
  byrek: '#efc67c',
  'speca-gjize': '#ee7f66',
  'tave-kosi': '#f8cd55',
  qofte: '#dfa47c',
  japrak: '#bcc06b',
}

export function Plate({ dish, size = 's', eager = false }) {
  return (
    <span className={`plate plate--${size}`}>
      <img src={`/dishes/${dish.id}.webp`} alt="" width="480" height="480" draggable="false" loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </span>
  )
}

export function Stepper({ dish, qty, t, lang, word = false }) {
  const name = dish.name[lang]
  if (!qty) {
    return (
      <motion.button type="button" whileTap={{ scale: 0.9 }} className={word ? 'btn' : 'add'} aria-label={t.addDish(name)} onClick={() => addQty(dish.id)}>
        {word ? t.add : <Plus />}
      </motion.button>
    )
  }
  return (
    <motion.span className="stepper" initial={{ scale: 0.85 }} animate={{ scale: 1 }}>
      <button type="button" aria-label={t.less(name)} onClick={() => setQty(dish.id, qty - 1)}><Minus /></button>
      <output aria-live="polite"><Pop n={qty} /></output>
      <button type="button" aria-label={t.more(name)} onClick={() => setQty(dish.id, qty + 1)}><Plus /></button>
    </motion.span>
  )
}

// A number that rolls when it changes.
export function Pop({ n }) {
  return (
    <span className="pop">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={n} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }}>{n}</motion.span>
      </AnimatePresence>
    </span>
  )
}

// Energy and the three main nutrients of one portion.
export function Macros({ dish, t, short = false }) {
  const { kcal, protein, carbs, fat } = dish.facts
  const label = short ? t.macrosShort : t.macros
  return (
    <ul className="macros">
      <li><b>{kcal}</b> {t.kcal}</li>
      {protein + carbs + fat > 0 && [protein, carbs, fat].map((g, i) => <li key={i} aria-label={`${g} g ${t.macros[i]}`}><b>{g} g</b> {label[i]}</li>)}
    </ul>
  )
}

export function Facts({ dish, t }) {
  if (!t.diet[dish.diet] && !dish.allergens.length) return null
  return (
    <p className="facts">
      {t.diet[dish.diet] && <b>{t.diet[dish.diet]}</b>}
      {dish.allergens.length > 0 && <span>{dish.allergens.map(a => t.has[a]).join(', ')}</span>}
    </p>
  )
}

const move = {
  layout: 'position',
  initial: { opacity: 0, scale: 0.94 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.15 } },
}

export function Tile({ dish, qty, t, lang, ref }) {
  return (
    <motion.li ref={ref} className="tile" style={{ '--tint': tint[dish.id] }} {...move} whileHover="hover">
      <motion.div className="tile__plate" variants={{ hover: { rotate: 14, scale: 1.05 } }}><Plate dish={dish} size="tile" /></motion.div>
      <h3>{dish.name[lang]}</h3>
      <p>{dish.text[lang]}</p>
      <Facts dish={dish} t={t} />
      <Macros dish={dish} t={t} short />
      <div className="tile__buy">
        <span className="price">{money(dish.price, lang)}</span>
        <Stepper dish={dish} qty={qty} t={t} lang={lang} />
      </div>
    </motion.li>
  )
}

export function Row({ dish, qty, t, lang, ref }) {
  return (
    <motion.li ref={ref} className="row" {...move}>
      <div>
        <h3>{dish.name[lang]}</h3>
        <p>{dish.text[lang]}</p>
        <Facts dish={dish} t={t} />
        <Macros dish={dish} t={t} short />
      </div>
      <span className="price">{money(dish.price, lang)}</span>
      <Stepper dish={dish} qty={qty} t={t} lang={lang} />
    </motion.li>
  )
}

const svg = { width: 20, height: 20, viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor', strokeWidth: 2.1, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
export const Plus = () => <svg {...svg}><path d="M10 4v12M4 10h12" /></svg>
export const Minus = () => <svg {...svg}><path d="M4 10h12" /></svg>
export const Cross = () => <svg {...svg}><path d="M5 5l10 10M15 5L5 15" /></svg>
export const Arrow = () => <svg {...svg}><path d="M10 16V4M5 9l5-5 5 5" /></svg>
export const Back = () => <svg {...svg}><path d="M12 4l-6 6 6 6" /></svg>
export const Forward = () => <svg {...svg}><path d="M8 4l6 6-6 6" /></svg>

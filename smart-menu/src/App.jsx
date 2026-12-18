import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { OPEN_TEXT } from '../shared/booking'
import { LANGS, conflicts, dishById, dishes, sections } from '../shared/menu'
import Booking from './Booking'
import { Pop, Row, Tile, tint } from './Dish'
import Hall from './Hall'
import { Currency, Lang } from './Lang'
import Order, { orderTotal } from './Order'
import { RobotIcon } from './Robot'
import { toggleNeed, update, useStore } from './store'
import Table from './Table'
import { copy, money } from './text'
import Waiter from './Waiter'

const FILTERS = ['milk', 'gluten', 'egg', 'fish', 'vegetarian', 'vegan']
const ON_TABLE = ['fergese', 'sallate-fshati', 'tave-kosi', 'japrak', 'byrek', 'speca-gjize', 'qofte'].map(id => dishById[id])
const asked = new URLSearchParams(location.search).get('t') || ''
const table = /^\d{1,3}$/.test(asked) ? asked : '7'
const wide = matchMedia('(min-width: 1080px)')
const useWide = () => useSyncExternalStore(f => (wide.addEventListener('change', f), () => wide.removeEventListener('change', f)), () => wide.matches)

export default function App() {
  const s = useStore()
  const own = navigator.language?.slice(0, 2)
  const lang = s.lang || (LANGS.includes(own) ? own : 'en')
  const t = copy[lang]
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  return location.pathname.replace(/\/$/, '') === '/salla' ? <Hall t={t} lang={lang} /> : <Menu t={t} lang={lang} />
}

// Which course is on screen, for the marker in the sticky links.
function useCourse() {
  const [on, setOn] = useState(sections[0].id)
  useEffect(() => {
    const seen = new IntersectionObserver(all => all.forEach(e => e.isIntersecting && setOn(e.target.id)), { rootMargin: '-30% 0px -65%' })
    sections.forEach(s => seen.observe(document.getElementById(s.id)))
    return () => seen.disconnect()
  }, [])
  return on
}

function Menu({ t, lang }) {
  const { needs, order, currency } = useStore()
  const isWide = useWide()
  const course = useCourse()
  const [chat, setChat] = useState(false)
  const [sheet, setSheet] = useState(null) // { kind: 'order' } | { kind: 'book', draft }
  const [color, setColor] = useState(tint.fergese)
  const [focus, setFocus] = useState(null) // { id }: the dish the waiter just served
  const serve = useCallback(id => setFocus({ id }), [])
  useEffect(() => {
    fetch('/api/rates').then(r => (r.ok ? r.json() : null)).then(rates => rates && update({ rates })).catch(() => {}) // the last known rates do
  }, [])
  const closeChat = useCallback(() => setChat(false), [])
  const count = order.reduce((n, o) => n + o.qty, 0)
  const hidden = dishes.filter(d => conflicts(d, needs).length).length
  const onTable = useMemo(() => ON_TABLE.filter(d => !conflicts(d, needs).length), [needs])
  const qty = id => order.find(o => o.id === id)?.qty || 0

  return (
    <div className="app">
      <div className="page" inert={!isWide && chat}>
        <motion.header className="top" initial={false} animate={{ backgroundColor: color }} transition={{ duration: 0.55, ease: 'easeOut' }}>
          <div className="bar">
            <h1>Smart Menu</h1>
            <Currency t={t} currency={currency} />
            <Lang t={t} lang={lang} />
          </div>
          <Table key={onTable.map(d => d.id).join()} list={onTable} focus={focus} qty={qty} t={t} lang={lang} onColor={setColor}>
            <button type="button" className="btn btn--glass" onClick={() => setSheet({ kind: 'book' })}>{t.reserve}</button>
          </Table>
        </motion.header>

        <main>
          <section className="needs" aria-label={t.filters}>
            <header><h2>{t.filters}</h2><p role="status">{hidden > 0 ? t.hidden(hidden) : ''}</p></header>
            <div>
              {[...FILTERS, ...needs.filter(n => !FILTERS.includes(n))].map(n => (
                <motion.button type="button" whileTap={{ scale: 0.94 }} key={n} aria-pressed={needs.includes(n)} onClick={() => toggleNeed(n)}>{t.need[n]}</motion.button>
              ))}
            </div>
          </section>

          <nav className="jump" aria-label={t.menu}>
            {sections.map(sec => (
              <a key={sec.id} href={`#${sec.id}`} aria-current={course === sec.id || undefined}>
                {course === sec.id && <motion.i layoutId="here" />}
                <span>{sec[lang]}</span>
              </a>
            ))}
          </nav>

          <LayoutGroup>
            {sections.map(sec => {
              const list = dishes.filter(d => d.section === sec.id && !conflicts(d, needs).length)
              const tiles = list.filter(d => d.photo)
              const rows = list.filter(d => !d.photo)
              return (
                <section key={sec.id} id={sec.id} className={`course course--${sec.id}`} aria-labelledby={`h-${sec.id}`}>
                  <h2 id={`h-${sec.id}`}>{sec[lang]}</h2>
                  {list.length === 0 && <p className="quiet">{t.nothing}</p>}
                  <ul className="tiles">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {tiles.map(d => <Tile key={d.id} dish={d} qty={qty(d.id)} t={t} lang={lang} />)}
                    </AnimatePresence>
                  </ul>
                  <ul className="rows">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {rows.map(d => <Row key={d.id} dish={d} qty={qty(d.id)} t={t} lang={lang} />)}
                    </AnimatePresence>
                  </ul>
                </section>
              )
            })}
          </LayoutGroup>
          <p className="nutrition">{t.nutrition}</p>
        </main>

        <footer className="foot">
          <p>{OPEN_TEXT[lang]}</p>
          <p>{t.demo} <a href="https://www.eljoshurdhi.com/contact">{t.want}</a></p>
          <p><a href="/salla">{t.seeHall}</a> <a href="/credits.html">{t.photos}</a> <a href="https://www.exchangerate-api.com">{t.ratesBy}</a></p>
        </footer>

        <div className="dock">
          {!isWide && <motion.button layout type="button" className="btn dock__ask" whileTap={{ scale: 0.97 }} onClick={() => setChat(true)}><RobotIcon />{t.askWaiter}</motion.button>}
          <AnimatePresence>
            {count > 0 && (
              <motion.button layout type="button" className="btn btn--order" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} whileTap={{ scale: 0.97 }} onClick={() => setSheet({ kind: 'order' })}>
                {t.order} <span className="dock__n"><Pop n={count} /></span>{isWide && <span>{money(orderTotal(order), lang)}</span>}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Waiter t={t} lang={lang} color={color} onServe={serve} open={chat} modal={!isWide} onClose={closeChat} onBook={draft => setSheet({ kind: 'book', draft })} />

      {sheet?.kind === 'order' && <Order t={t} lang={lang} table={table} onClose={() => setSheet(null)} />}
      {sheet?.kind === 'book' && <Booking draft={sheet.draft} t={t} lang={lang} onClose={() => setSheet(null)} />}
    </div>
  )
}

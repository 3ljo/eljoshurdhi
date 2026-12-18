import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { isFree, nearest } from '../shared/booking'
import { conflicts, dishById } from '../shared/menu'
import Cloche from './Cloche'
import { Arrow, Cross, Forward, Plate, Stepper } from './Dish'
import { Robot, RobotIcon } from './Robot'
import { addQty, update, useStore } from './store'
import { budget, dayText, money } from './text'

// The waiter. Not a chat log: each question gets the whole panel to itself.
// A dome rattles while he thinks, then lifts off the dish he picked, and the
// round table turns to it. Earlier questions are one scroll up.
export default function Waiter({ t, lang, color, open, modal, onClose, onBook, onServe }) {
  const { needs, order, currency } = useStore()
  const [log, setLog] = useState([])
  const [text, setText] = useState('')
  const [state, setState] = useState('idle') // idle | busy | errBusy | errNet
  const room = useRef(null)
  const panel = useRef(null)
  const input = useRef(null)
  const turns = log.flatMap((m, i) => (m.role === 'user' ? [{ ask: m.text, answer: log[i + 1] }] : []))

  useEffect(() => {
    const box = room.current
    if (turns.length) box.scrollTo({ top: box.lastElementChild.offsetTop, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [turns.length])
  useEffect(() => {
    if (!modal || !open) return undefined
    panel.current?.focus({ preventScroll: true }) // not the field: the keyboard would cover the ideas
    const esc = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [modal, open, onClose])

  async function ask(history) {
    setState('busy')
    try {
      const r = await fetch('/api/waiter', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        signal: AbortSignal.timeout(28_000),
        body: JSON.stringify({
          lang, currency, needs, order,
          shown: history.map(shownIn).findLast(ids => ids.length),
          messages: history.map(m => ({ role: m.role, text: m.text })),
        }),
      })
      if (!r.ok) { setState('errBusy'); return }
      const a = await r.json()
      a.add.forEach(x => addQty(x.id, x.qty))
      update(s => ({
        needs: [...new Set([...s.needs, ...a.needs])],
        note: a.kitchenNote && !s.note.includes(a.kitchenNote) ? [s.note, a.kitchenNote].filter(Boolean).join('; ') : s.note,
      }))
      setLog(l => [...l, { role: 'model', text: a.reply, ...a }])
      setState('idle')
      const first = a.plan ? a.plan.items.map(x => dishById[x.id]).find(d => d.photo && d.section === 'mains') : served(a)[0]
      if (first && !a.booking) onServe(first.id)
    } catch {
      setState('errNet')
    }
  }
  function say(line) {
    const clean = line.trim()
    if (!clean || state === 'busy') return
    const history = [...log, { role: 'user', text: clean }]
    setLog(history)
    setText('')
    if (modal) input.current?.blur() // closes the phone keyboard so the answer has room
    ask(history)
  }

  const next = state === 'idle' ? turns.at(-1)?.answer?.followUps || [] : []

  return (
    <aside ref={panel} tabIndex={-1} className="waiter" style={{ '--tint': color }} aria-label={t.waiter} data-open={open} inert={modal && !open}>
      <header>
        <RobotIcon size={30} /><h2>{t.waiter}</h2><p>{t.waiterSub}</p>
        {modal && <button type="button" className="icon" aria-label={t.close} onClick={onClose}><Cross /></button>}
      </header>

      <div className="room" ref={room} role="log" aria-live="polite" aria-busy={state === 'busy'}>
        {turns.length === 0 && (
          <div className="hello">
            <Robot />
            <h3>{t.intro}</h3>
            <p>{t.hello}</p>
            <ul>{t.starters(budget(lang)).map(s => <li key={s}><button type="button" onClick={() => say(s)}>{s}<Forward /></button></li>)}</ul>
          </div>
        )}
        {turns.map((turn, i) => (
          <section className="turn" key={i}>
            <motion.p className="turn__ask" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>{turn.ask}</motion.p>
            {turn.answer && <Answer m={turn.answer} {...{ t, lang, order, onBook, onServe }} />}
            {!turn.answer && state === 'busy' && <div className="stage"><Cloche mode="busy" /><span className="sr">{t.thinking}</span></div>}
            {!turn.answer && state.startsWith('err') && (
              <div className="turn__err"><p className="turn__say">{t[state]}</p><button type="button" className="btn" onClick={() => ask(log)}>{t.retry}</button></div>
            )}
          </section>
        ))}
      </div>

      <div className="talk">
        {next.length > 0 && <div className="talk__next">{next.map(c => <button type="button" className="chip" key={c} onClick={() => say(c)}>{c}</button>)}</div>}
        <form onSubmit={e => { e.preventDefault(); say(text) }}>
          <input ref={input} value={text} onChange={e => setText(e.target.value)} maxLength={400} placeholder={t.placeholder} aria-label={t.askWaiter} autoComplete="off" enterKeyHint="send" />
          <button aria-label={t.send} disabled={!text.trim() || state === 'busy'}><Arrow /></button>
        </form>
        <p className="talk__safety">{t.safety}</p>
      </div>
    </aside>
  )
}

const shownIn = m => m.plan?.items.map(x => x.id) || m.recommend || []

// The photographed dishes an answer puts on the table, the waiter's pick first.
// A dish he just added to the order counts too.
const served = a => [...new Set([...a.add.map(x => x.id), ...a.recommend])].map(id => dishById[id]).filter(d => d.photo).slice(0, 3)
const rise = { off: { opacity: 0, y: 22 }, on: { opacity: 1, y: 0 } }

function Answer({ m, t, lang, order, onBook, onServe }) {
  const plates = m.booking ? [] : served(m) // a reservation shows its own table
  const [front, setFront] = useState(plates[0]?.id)
  const qty = id => order.find(o => o.id === id)?.qty || 0
  const show = id => { setFront(id); onServe(id) }
  const added = m.add.filter(a => !m.recommend.includes(a.id))
  const sides = plates.filter(d => d.id !== front)
  return (
    <div className="answer">
      {plates.length > 0 && (
        <div className="stage">
          {plates.map(d => {
            const side = sides.indexOf(d) // -1: in front, 0: right, 1: left
            return (
              <motion.button
                type="button" key={d.id} className="stage__plate" aria-label={d.name[lang]} aria-pressed={d.id === front} tabIndex={side < 0 ? -1 : 0}
                initial={{ x: '0%', scale: 0.8, rotateX: 80, opacity: 0 }}
                animate={{ x: side < 0 ? '0%' : side ? '-86%' : '86%', scale: side < 0 ? 1 : 0.5, rotateX: 0, opacity: 1, zIndex: side < 0 ? 2 : 1 }}
                transition={{ type: 'spring', stiffness: 150, damping: 19 }}
                onClick={() => show(d.id)}
              ><Plate dish={d} size="stage" eager /></motion.button>
            )
          })}
          <Cloche mode="lift" />
        </div>
      )}
      <motion.div initial="off" animate="on" transition={{ staggerChildren: 0.08, delayChildren: plates.length ? 0.2 : 0 }}>
        {m.plan && <Seats people={m.plan.people} label={money(m.plan.total, lang, 0, m.plan.currency)} aria={`${t.ppl(m.plan.people)}, ${money(m.plan.total, lang, 2, m.plan.currency)}`} />}
        {m.booking && <Reserve b={m.booking} {...{ t, lang, onBook }} />}
        <motion.p variants={rise} className="turn__say" data-long={m.text.length > 130 || undefined}>{m.text}</motion.p>
        {added.length > 0 && <motion.p variants={rise} className="fact">{t.added}: {added.map(a => `${a.qty} × ${dishById[a.id].name[lang]}`).join(', ')}</motion.p>}
        {m.blocked.map(id => (
          <motion.p variants={rise} className="fact fact--no" key={id}>{t.blocked}: {dishById[id].name[lang]}, {t.contains} {conflicts(dishById[id], m.needs).map(n => t.has[n]).join(', ')}</motion.p>
        ))}
        {m.recommend.length > 0 && (
          <ul className="picked">
            {m.recommend.map(id => dishById[id]).map(d => (
              <motion.li variants={rise} key={d.id}>
                <div>
                  {d.photo && plates.length > 1
                    ? <h3><button type="button" aria-pressed={d.id === front} onClick={() => show(d.id)}>{d.name[lang]}</button></h3>
                    : <h3>{d.name[lang]}</h3>}
                  <p>{d.text[lang]}</p>
                  <span className="price">{money(d.price, lang)}</span> <span>{d.facts.kcal} {t.kcal}</span>
                </div>
                <Stepper dish={d} qty={qty(d.id)} t={t} lang={lang} />
              </motion.li>
            ))}
          </ul>
        )}
        {m.plan && <Plan plan={m.plan} t={t} lang={lang} />}
      </motion.div>
    </div>
  )
}

// A table seen from above, with one chair per guest.
function Seats({ people, label, aria }) {
  const size = label.length < 6 ? 43 : label.length < 8 ? 33 : 25
  const chair = Math.min(40, 400 / Math.max(people, 1))
  return (
    <svg className="seats" viewBox="0 0 220 220" role="img" aria-label={aria}>
      {Array.from({ length: people }, (_, i) => (
        <g key={i} transform={`rotate(${(i * 360) / people} 110 110)`}>
          <motion.rect x={110 - chair / 2} width={chair} height="30" rx={Math.min(11, chair / 2.6)} fill="var(--ink)" initial={{ y: -34, opacity: 0 }} animate={{ y: 6, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 17, delay: 0.25 + i * 0.07 }} />
        </g>
      ))}
      <circle cx="110" cy="110" r="76" fill="#fff" />
      <circle cx="110" cy="110" r="67" fill="none" stroke="var(--line)" strokeWidth="1.500" />
      <text x="110" y="112" textAnchor="middle" dominantBaseline="middle" style={{ fontSize: size }}>{label}</text>
    </svg>
  )
}

// A whole meal for the group, counted by the server.
function Plan({ plan, t, lang }) {
  const [done, setDone] = useState(false)
  const sum = n => money(n, lang, 2, plan.currency)
  const kcal = plan.items.reduce((sum, x) => sum + dishById[x.id].facts.kcal * x.qty, 0)
  return (
    <motion.div variants={rise} className="plan">
      {!plan.enough && <p className="fact fact--no">{t.short}</p>}
      <ul>
        {plan.items.map(x => {
          const d = dishById[x.id]
          return <li key={x.id}><b>{x.qty} ×</b><span>{d.name[lang]}</span><span className="price">{sum(d.price * x.qty)}</span></li>
        })}
      </ul>
      <dl>
        <div><dt>{t.total}</dt><dd>{sum(plan.total)}</dd></div>
        {plan.limit > 0 && <div><dt>{t.left}</dt><dd>{sum(plan.limit - plan.total)}</dd></div>}
        <div><dt>{t.perPerson}</dt><dd>{sum(Math.round(plan.total / plan.people))}, {Math.round(kcal / plan.people / 10) * 10} {t.kcal}</dd></div>
      </dl>
      <button type="button" className="btn" disabled={done} onClick={() => { plan.items.forEach(x => addQty(x.id, x.qty)); setDone(true) }}>{done ? t.allAdded : t.addAll}</button>
    </motion.div>
  )
}

// The table being booked.
function Reserve({ b, t, lang, onBook }) {
  const day = b.date && dayText(b.date, lang)
  const taken = b.date && b.time && !isFree(b.date, b.time)
  return (
    <motion.div variants={rise} className="reserve">
      <Seats people={b.people} label={b.time || '?'} aria={[b.people && t.ppl(b.people), b.time].filter(Boolean).join(', ') || t.bookTitle} />
      {day && <h3>{day.day}, {day.date}</h3>}
      <p>{[b.people && t.ppl(b.people), b.name].filter(Boolean).join(', ')}</p>
      {taken && <p className="reserve__taken">{t.taken(b.time)}</p>}
      <div className="chips">
        {taken
          ? nearest(b.date, b.time).map(time => <button type="button" className="btn btn--small" key={time} onClick={() => onBook({ ...b, time })}>{time}</button>)
          : <button type="button" className="btn" onClick={() => onBook(b)}>{t.confirm}</button>}
      </div>
    </motion.div>
  )
}

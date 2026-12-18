import { useState } from 'react'
import { addDays, isClosed, tiranaNow, weekday } from '../shared/booking'
import { dishById } from '../shared/menu'
import { Lang } from './Lang'
import { toggleDone, useStore } from './store'
import { dayText } from './text'

// Sample evenings, so the page isn't empty before the visitor books. They are
// labelled as samples on screen.
const SAMPLE = [
  ['19:00', 'Familja H.', 5], ['19:30', 'Arta', 2], ['20:00', 'Markus', 4], ['20:30', 'Besnik', 3], ['21:00', 'Sara & Leo', 2], ['13:00', 'Ilir', 6], ['12:30', 'Chiara', 2],
]
const samples = date => (isClosed(date) ? [] : SAMPLE.filter((_, i) => (i + weekday(date)) % 3).map(([time, name, people], i) => ({ id: `s${date}${i}`, date, time, name, people, sample: true })))
const SAMPLE_TICKET = { no: 40, table: '3', items: [{ id: 'fergese', qty: 1 }, { id: 'qofte', qty: 2 }, { id: 'dhalle', qty: 2 }], note: 'qoftet mirë të pjekura', needs: [], sample: true }

export default function Hall({ t, lang }) {
  const { bookings, tickets, done } = useStore()
  const today = tiranaNow().date
  const asked = new URLSearchParams(location.search).get('d')
  const [date, setDate] = useState(/^\d{4}-\d{2}-\d{2}$/.test(asked || '') && asked >= today ? asked : today)
  const start = date > addDays(today, 6) ? addDays(date, -6) : today
  const list = [...samples(date), ...bookings.filter(b => b.date === date)].sort((a, b) => a.time.localeCompare(b.time))
  const open = [...tickets.toReversed(), SAMPLE_TICKET].filter(x => !done.includes('t' + x.no))

  return (
    <div className="hall">
      <header>
        <div className="bar"><a href="/">{t.backMenu}</a><Lang t={t} lang={lang} /></div>
        <h1>{t.hall}</h1>
        <p>{t.hallLead}</p>
      </header>
      <main>
        <section aria-labelledby="h-book">
          <div className="hall__top">
            <h2 id="h-book">{t.bookings}</h2>
            <p><strong>{list.reduce((n, b) => n + b.people, 0)}</strong> {t.guests}</p>
          </div>
          <div className="picks picks--days">
            {Array.from({ length: 7 }, (_, i) => addDays(start, i)).map(d => {
              const x = dayText(d, lang)
              return (
                <label key={d}>
                  <input type="radio" name="day" checked={d === date} onChange={() => setDate(d)} aria-label={`${x.day} ${x.date}`} />
                  <span><small>{x.short}</small>{x.num}</span>
                </label>
              )
            })}
          </div>
          {list.length === 0 ? <p className="quiet">{isClosed(date) ? t.closed : t.noBookings}</p> : (
            <ol className="book">
              {list.map(b => (
                <li key={b.id} data-done={done.includes(b.id) || undefined} data-new={!b.sample || undefined}>
                  <time>{b.time}</time>
                  <span><b>{b.name}</b><small>{t.ppl(b.people)}{b.phone && <> · {b.phone}</>}</small></span>
                  <em>{b.sample ? t.sample : t.fresh}</em>
                  <button type="button" className="chip" onClick={() => toggleDone(b.id)}>{done.includes(b.id) ? t.undo : t.seat}</button>
                </li>
              ))}
            </ol>
          )}
        </section>
        <section aria-labelledby="h-ord">
          <div className="hall__top"><h2 id="h-ord">{t.orders}</h2></div>
          {open.length === 0 && <p className="quiet">{t.noOrders}</p>}
          <ul className="tickets">
            {open.map(x => (
              <li key={x.no} data-new={!x.sample || undefined}>
                <p className="tickets__head"><b>{t.table(x.table)}</b><span>Nr. {x.no}</span><em>{x.sample ? t.sample : t.fresh}</em></p>
                <ul lang="sq">{x.items.map(o => <li key={o.id}><b>{o.qty}</b> {dishById[o.id].name.sq}</li>)}</ul>
                {x.needs.length > 0 && <p className="tickets__alert" lang="sq">Klienti: {x.needs.map(n => ({ milk: 'pa qumësht', gluten: 'pa gluten', egg: 'pa vezë', fish: 'pa peshk', sulphites: 'pa sulfite', vegetarian: 'vegjetarian', vegan: 'vegan' })[n]).join(', ')}</p>}
                {x.note && <p className="tickets__note" lang="sq">{x.note}</p>}
                <button type="button" className="chip" onClick={() => toggleDone('t' + x.no)}>{t.served}</button>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

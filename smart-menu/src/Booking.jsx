import { useMemo, useState } from 'react'
import { DAYS_AHEAD, MAX_PARTY, addDays, isClosed, isFree, nearest, slots, tiranaNow } from '../shared/booking'
import Sheet from './Sheet'
import { addBooking } from './store'
import { dayText } from './text'

export default function Booking({ draft, t, lang, onClose }) {
  const now = useMemo(() => tiranaNow(), [])
  const [people, setPeople] = useState(draft?.people || 2)
  const [date, setDate] = useState(() => {
    if (draft?.date) return draft.date
    let d = now.date
    while (!slots(d, now).some(s => s.free)) d = addDays(d, 1)
    return d
  })
  const wanted = draft?.time && draft.date ? draft.time : ''
  const [time, setTime] = useState(wanted && isFree(draft.date, wanted, now) ? wanted : '')
  const [name, setName] = useState(draft?.name || '')
  const [phone, setPhone] = useState(draft?.phone || '')
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(null)

  const days = Array.from({ length: DAYS_AHEAD + 1 }, (_, i) => addDays(now.date, i))
  const times = slots(date, now)
  const isTaken = wanted && date === draft.date && !isFree(date, wanted, now)

  function submit(e) {
    e.preventDefault()
    const found = {
      time: time ? '' : t.errTime,
      name: name.trim().length > 1 ? '' : t.errName,
      phone: phone.replace(/\D/g, '').length >= 8 ? '' : t.errPhone,
    }
    setErrors(found)
    const first = Object.keys(found).find(k => found[k])
    if (first) {
      document.getElementById(first === 'time' ? 'b-times' : `b-${first}`)?.focus()
      return
    }
    const b = { people, date, time, name: name.trim(), phone: phone.trim() }
    addBooking(b)
    setDone(b)
  }

  if (done) {
    const d = dayText(done.date, lang)
    return (
      <Sheet title={t.booked} t={t} onClose={onClose}>
        <div className="ticket" role="status">
          <strong>{done.time}</strong>
          <p>{d.day}, {d.date}<br />{t.ppl(done.people)}<br />{done.name}</p>
        </div>
        <p className="quiet">{t.bookedText}</p>
        <a className="btn btn--line" href={`/salla?d=${done.date}`}>{t.seeHall}</a>
      </Sheet>
    )
  }

  return (
    <Sheet title={t.bookTitle} t={t} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <fieldset>
          <legend>{t.people}</legend>
          <div className="picks picks--people">
            {Array.from({ length: MAX_PARTY }, (_, i) => i + 1).map(n => (
              <label key={n}><input type="radio" name="people" checked={people === n} onChange={() => setPeople(n)} /><span>{n}</span></label>
            ))}
          </div>
          <p className="quiet">{t.bigParty}</p>
        </fieldset>
        <fieldset>
          <legend>{t.day}</legend>
          <div className="picks picks--days">
            {days.map(d => {
              const x = dayText(d, lang)
              const off = isClosed(d) || !slots(d, now).length
              return (
                <label key={d} ref={el => { if (el && d === date && !el.dataset.seen) { el.dataset.seen = 1; el.parentNode.scrollLeft = el.offsetLeft - el.parentNode.offsetLeft - 40 } }}>
                  <input type="radio" name="day" disabled={off} checked={date === d} onChange={() => { setDate(d); setTime('') }} aria-label={`${x.day} ${x.date}`} />
                  <span><small>{x.short}</small>{x.num}{isClosed(d) && <small>{t.closed}</small>}</span>
                </label>
              )
            })}
          </div>
        </fieldset>
        <fieldset id="b-times" tabIndex={-1} aria-describedby={errors.time ? 'e-time' : undefined}>
          <legend>{t.time}</legend>
          {isTaken && (
            <p className="note">{t.taken(wanted)} {nearest(date, wanted, now).join(', ')}</p>
          )}
          {times.length === 0 && <p className="quiet">{t.noSlots}</p>}
          <div className="picks picks--times">
            {times.map(s => (
              <label key={s.time}>
                <input type="radio" name="time" disabled={!s.free} checked={time === s.time} onChange={() => setTime(s.time)} aria-label={s.free ? s.time : `${s.time}, ${t.full}`} />
                <span>{s.time}</span>
              </label>
            ))}
          </div>
          {errors.time && <p className="error" id="e-time">{errors.time}</p>}
        </fieldset>
        <div className="fields">
          <Field id="name" label={t.name} value={name} set={setName} error={errors.name} autoComplete="name" />
          <Field id="phone" label={t.phone} value={phone} set={setPhone} error={errors.phone} autoComplete="tel" type="tel" inputMode="tel" />
        </div>
        <button className="btn btn--full">{t.confirm}</button>
      </form>
    </Sheet>
  )
}

function Field({ id, label, value, set, error, ...rest }) {
  return (
    <div className="field">
      <label htmlFor={`b-${id}`}>{label}</label>
      <input id={`b-${id}`} value={value} onChange={e => set(e.target.value)} maxLength={60} aria-invalid={!!error} aria-describedby={error ? `e-${id}` : undefined} {...rest} />
      {error && <p className="error" id={`e-${id}`}>{error}</p>}
    </div>
  )
}

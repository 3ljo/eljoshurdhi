// Opening hours and free tables. The demo has no real book behind it, so some
// times are full by a fixed rule: the same time is always full for everyone.

export const OPEN_TEXT = {
  sq: 'E martë – e diel, 12:00 – 23:00. Të hënën pushim.',
  en: 'Tuesday – Sunday, 12:00 – 23:00. Closed Monday.',
  it: 'Da martedì a domenica, 12:00 – 23:00. Lunedì chiuso.',
  tr: 'Salı – Pazar, 12:00 – 23:00. Pazartesi kapalı.',
  de: 'Dienstag – Sonntag, 12:00 – 23:00. Montag Ruhetag.',
  fr: 'Du mardi au dimanche, 12:00 – 23:00. Fermé le lundi.',
}
export const MAX_PARTY = 8
export const DAYS_AHEAD = 21

const TIMES = ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30']

const at = iso => new Date(`${iso}T12:00:00Z`)
export const addDays = (iso, n) => {
  const x = at(iso)
  x.setUTCDate(x.getUTCDate() + n)
  return x.toISOString().slice(0, 10)
}
export const weekday = iso => at(iso).getUTCDay()
export const isClosed = iso => weekday(iso) === 1

// Today and the time now in Tirana, wherever the guest's phone is.
export function tiranaNow(date = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Tirane', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(date).map(x => [x.type, x.value]),
  )
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` }
}

const hash = s => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7)

export function slots(date, now = tiranaNow()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isClosed(date)) return []
  if (date < now.date || date > addDays(now.date, DAYS_AHEAD)) return []
  const busy = [5, 6].includes(weekday(date)) ? 45 : 20
  return TIMES.filter(t => date > now.date || t > now.time).map(time => ({
    time,
    free: hash(date + time) % 100 >= busy,
  }))
}

export const isFree = (date, time, now) => slots(date, now).some(s => s.time === time && s.free)

// The free times closest to the one the guest wanted.
export function nearest(date, time, now, n = 3) {
  const mins = t => +t.slice(0, 2) * 60 + +t.slice(3)
  return slots(date, now)
    .filter(s => s.free)
    .sort((a, b) => Math.abs(mins(a.time) - mins(time)) - Math.abs(mins(b.time) - mins(time)))
    .slice(0, n)
    .map(s => s.time)
    .sort()
}

// The demo's only memory: this browser. The menu and the hall page share it,
// so an order sent in one tab shows up in the other.
import { useSyncExternalStore } from 'react'

const KEY = 'tava-demo'
const empty = { lang: null, currency: 'ALL', rates: null, needs: [], order: [], note: '', bookings: [], tickets: [], done: [], next: 41 }

function load() {
  try { return { ...empty, ...JSON.parse(localStorage.getItem(KEY)) } } catch { return empty }
}
let state = load()
const subs = new Set()
const tell = () => subs.forEach(f => f())

export function update(change) {
  state = { ...state, ...(typeof change === 'function' ? change(state) : change) }
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* private mode: keep going in memory */ }
  tell()
}
window.addEventListener('storage', e => { if (e.key === KEY) { state = load(); tell() } })

export const getState = () => state
export const useStore = () => useSyncExternalStore(f => (subs.add(f), () => subs.delete(f)), () => state)

export const setQty = (id, qty) => update(s => ({
  order: qty < 1
    ? s.order.filter(o => o.id !== id)
    : s.order.some(o => o.id === id)
      ? s.order.map(o => (o.id === id ? { ...o, qty: Math.min(qty, 20) } : o))
      : [...s.order, { id, qty }],
}))
export const addQty = (id, n = 1) => setQty(id, (state.order.find(o => o.id === id)?.qty || 0) + n)

export const toggleNeed = need => update(s => ({
  needs: s.needs.includes(need) ? s.needs.filter(n => n !== need) : [...s.needs, need],
}))

export function sendOrder(table) {
  const no = state.next
  update(s => ({
    tickets: [...s.tickets, { no, table, items: s.order, note: s.note.trim(), needs: s.needs, at: Date.now() }],
    order: [], note: '', next: no + 1,
  }))
  return no
}
export const addBooking = b => update(s => ({ bookings: [...s.bookings, { ...b, id: 'b' + Date.now() }] }))
export const toggleDone = id => update(s => ({ done: s.done.includes(id) ? s.done.filter(x => x !== id) : [...s.done, id] }))

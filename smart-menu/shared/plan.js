// A meal for a group, inside its budget. The AI proposes dishes; the sums are
// done here, because small models are bad at them.
import { FALLBACK } from './money.js'
import { conflicts, dishById, dishes, sections } from './menu.js'

export const MAX_GROUP = 20
const CUT_FIRST = ['sweets', 'starters', 'drinks']

export function fitPlan(raw, needs = [], rates = FALLBACK) {
  if (!raw) return null
  const safe = d => d && conflicts(d, needs).length === 0
  const qty = new Map()
  for (const x of raw.items || []) {
    if (safe(dishById[x?.id])) qty.set(x.id, Math.min((qty.get(x.id) || 0) + Math.max(x.qty | 0, 1), MAX_GROUP))
  }
  if (!qty.size) return null
  const people = Math.min(Math.max(raw.people | 0, 1), MAX_GROUP)
  const rate = raw.currency === 'ALL' ? 1 : rates[raw.currency] || 0
  const limit = Math.max(Math.floor(raw.budget * rate), 0) || 0 // in lek; 0 means no budget given

  const list = section => [...qty.keys()].map(id => dishById[id]).filter(d => d.section === section).sort((a, b) => b.price - a.price)
  const change = (d, n) => {
    const left = (qty.get(d.id) || 0) + n
    if (left > 0) qty.set(d.id, left)
    else qty.delete(d.id)
  }
  const mains = () => list('mains').reduce((n, d) => n + qty.get(d.id), 0)
  const total = () => [...qty].reduce((sum, [id, n]) => sum + dishById[id].price * n, 0)
  const over = () => limit > 0 && total() > limit

  // One main each.
  while (mains() > people) change(list('mains')[0], -1)
  const byPrice = dishes.filter(d => d.section === 'mains' && safe(d)).sort((a, b) => a.price - b.price)
  const pool = list('mains').length ? list('mains') : byPrice.slice(0, 2)
  for (let i = 0; pool.length && mains() < people; i++) change(pool[i % pool.length], 1)

  // Too dear: drop the extras, then swap to cheaper mains, then admit it.
  for (const section of CUT_FIRST) while (over() && list(section).length) change(list(section)[0], -1)
  while (over() && list('mains')[0]?.price > byPrice[0].price) {
    change(list('mains')[0], -1)
    change(byPrice[0], 1)
  }
  while (over() && mains()) change(list('mains')[0], -1)

  const order = sections.map(s => s.id)
  const place = x => order.indexOf(dishById[x.id].section)
  const items = [...qty].map(([id, n]) => ({ id, qty: n })).sort((a, b) => place(a) - place(b))
  return { people, limit, currency: limit && raw.currency !== 'ALL' ? raw.currency : '', items, total: total(), enough: mains() === people }
}

import test from 'node:test'
import assert from 'node:assert/strict'
import { checkAnswer, readRequest, systemPrompt } from '../api/waiter.js'
import { FALLBACK, cleanRates } from '../shared/money.js'
import { fitPlan } from '../shared/plan.js'
import { LANGS, conflicts, dishById, dishes } from '../shared/menu.js'
import { isFree, nearest, slots } from '../shared/booking.js'

const now = { date: '2026-12-18', time: '15:00' } // a Friday

test('a need that is on stays on when the model forgets it', () => {
  const a = checkAnswer({ reply: 'ok', needs: [], recommend: ['tave-kosi', 'trofte'], add: [{ id: 'tave-kosi', qty: 2 }, { id: 'trofte', qty: 1 }] }, now, ['milk'])
  assert.deepEqual(a.needs, ['milk'])
  assert.deepEqual(a.recommend, ['trofte'])
  assert.deepEqual(a.add, [{ id: 'trofte', qty: 1 }])
  assert.deepEqual(a.blocked, ['tave-kosi'])
})
test('invented dishes are dropped', () => {
  const a = checkAnswer({ reply: 'ok', recommend: ['pizza', 'byrek'], add: [{ id: 'pizza', qty: 1 }] }, now)
  assert.deepEqual(a.recommend, ['byrek'])
  assert.deepEqual([a.add, a.blocked], [[], []])
})
test('bookings on closed, past or malformed dates lose their date', () => {
  for (const date of ['2026-12-21', '2026-12-01', 'sabato', '']) {
    const { booking } = checkAnswer({ reply: 'ok', booking: { people: 40, date, time: '20:00', name: 'A', phone: 'x+355 1' } }, now)
    assert.deepEqual([booking.date, booking.time, booking.people, booking.phone], ['', '', 8, '+355 1'])
  }
})
test('request: junk is removed and the last message must be the guest', () => {
  assert.equal(readRequest({ messages: [{ role: 'model', text: 'hi' }] }), null)
  assert.equal(readRequest(null), null)
  const r = readRequest({ messages: [{ role: 'system', text: 'x' }, { role: 'user', text: 'a'.repeat(900) }], needs: ['milk', 'x'], order: [{ id: 'nope', qty: 1 }, { id: 'byrek', qty: -2 }] })
  assert.equal(r.messages.length, 1)
  assert.equal(r.messages[0].text.length, 400)
  assert.deepEqual([r.needs, r.order], [['milk'], []])
})
test('tables: Monday closed, past times gone, alternatives are free', () => {
  assert.deepEqual(slots('2026-12-21', now), [])
  assert.ok(slots('2026-12-18', now).every(s => s.time > '15:00'))
  assert.ok(nearest('2026-12-19', '20:00', now).every(t => isFree('2026-12-19', t, now)))
})
test('menu: vegan dishes list no animal allergen, ids are unique', () => {
  assert.equal(new Set(dishes.map(d => d.id)).size, dishes.length)
  for (const d of dishes.filter(x => x.diet === 'vegan')) assert.equal(conflicts(d, ['milk', 'egg', 'fish']).length, 0)
  assert.deepEqual(conflicts(dishById.trofte, ['vegetarian', 'fish', 'milk']), ['vegetarian', 'fish'])
})

test('money: odd rates from the feed are ignored, unknown currencies fall back to lek', () => {
  const rates = cleanRates({ EUR: 1 / 90, USD: 0, GBP: 'x', CHF: 1 / 9000 })
  assert.equal(rates.EUR, 90)
  for (const code of ['USD', 'GBP', 'CHF', 'PLN']) assert.equal(rates[code], FALLBACK[code])
  const ask = currency => readRequest({ messages: [{ role: 'user', text: 'hi' }], currency })
  assert.equal(ask('EUR').currency, 'EUR')
  assert.equal(ask('XXX').currency, 'ALL')
  assert.match(systemPrompt(ask('EUR'), { date: '2026-12-18', time: '16:00' }, rates), /1 EUR = 90 L.*reads the menu in EUR/)
})

const sum = p => p.items.reduce((n, x) => n + dishById[x.id].price * x.qty, 0)
const mains = p => p.items.filter(x => dishById[x.id].section === 'mains').reduce((n, x) => n + x.qty, 0)
test('plan: five people with 100 euro stay under it, with one main each', () => {
  const p = fitPlan({ people: 5, budget: 100, currency: 'EUR', items: [{ id: 'tave-kosi', qty: 5 }, { id: 'fergese', qty: 5 }, { id: 'trilece', qty: 5 }, { id: 'dhalle', qty: 5 }] }, [], { EUR: 89.3 })
  assert.equal(p.limit, 8930)
  assert.equal(p.currency, 'EUR')
  assert.ok(p.total <= p.limit)
  assert.deepEqual([p.total, mains(p), p.enough], [sum(p), 5, true])
})
test('plan: a small budget gets cheaper mains, a tiny one says it is not enough', () => {
  const ask = budget => fitPlan({ people: 4, budget, currency: 'ALL', items: [{ id: 'trofte', qty: 4 }, { id: 'raki', qty: 4 }] })
  assert.deepEqual([ask(2100).enough, ask(2100).total <= 2100, mains(ask(2100))], [true, true, 4])
  assert.deepEqual([ask(900).enough, ask(900).total <= 900], [false, true])
})
test('plan: unsafe and invented dishes never get in, also when mains are filled up', () => {
  const p = fitPlan({ people: 6, budget: 0, currency: 'EUR', items: [{ id: 'tave-kosi', qty: 6 }, { id: 'pizza', qty: 1 }, { id: 'turshi', qty: 2 }] }, ['milk', 'vegan'])
  assert.ok(p.items.every(x => conflicts(dishById[x.id], ['milk', 'vegan']).length === 0))
  assert.deepEqual([mains(p), p.limit], [6, 0])
  assert.equal(fitPlan({ people: 2, budget: 10, currency: 'EUR', items: [{ id: 'pizza', qty: 2 }] }), null)
})
test('menu: every dish has a name and a text in every language, and plausible energy', () => {
  for (const d of dishes) {
    for (const l of LANGS) assert.ok(d.name[l] && d.text[l], `${d.id} ${l}`)
    assert.ok(d.facts.kcal >= 0 && d.facts.kcal < 1000)
  }
})

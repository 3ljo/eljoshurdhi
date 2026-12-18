// Today's exchange rates, kept in memory for half a day. Nothing about the
// guest is sent. If the feed is slow or down, the last known rates are used.
import { FALLBACK, cleanRates } from '../shared/money.js'

let kept = { rates: FALLBACK, until: 0 }
export async function getRates() {
  if (Date.now() < kept.until) return kept.rates
  try {
    const r = await fetch('https://open.er-api.com/v6/latest/ALL', { signal: AbortSignal.timeout(1500) })
    const feed = await r.json()
    if (feed.result !== 'success') throw new Error(feed.result)
    kept = { rates: cleanRates(feed.rates), until: Date.now() + 12 * 3600_000 }
  } catch (e) {
    console.error('rates:', e.message)
    kept = { rates: kept.rates, until: Date.now() + 5 * 60_000 }
  }
  return kept.rates
}

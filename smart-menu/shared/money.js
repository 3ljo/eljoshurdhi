// Prices live in lek. Other currencies are for reading only: the bill is in lek.
// A rate is how many lek one unit costs.
export const CURRENCIES = ['ALL', 'EUR', 'USD', 'GBP', 'CHF', 'PLN']
export const FALLBACK = { EUR: 89.3, USD: 83.4, GBP: 106.6, CHF: 95.9, PLN: 20 } // 18 December 2026

// Takes the feed's "units per lek" table. Anything missing or wildly off keeps
// the last known rate.
export function cleanRates(perLek) {
  return Object.fromEntries(Object.entries(FALLBACK).map(([code, known]) => {
    const rate = 1 / perLek?.[code]
    return [code, rate > known / 2 && rate < known * 2 ? Math.round(rate * 1000) / 1000 : known]
  }))
}

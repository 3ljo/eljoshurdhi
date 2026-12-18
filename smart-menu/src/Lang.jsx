import { LANGS } from '../shared/menu'
import { CURRENCIES } from '../shared/money'
import { update } from './store'
import { LANG_NAMES } from './text'

// A native picker under a short label, so the bar fits on any phone.
function Pick({ label, shown, value, onPick, children }) {
  return (
    <span className="pick">
      <b aria-hidden="true">{shown}</b>
      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 2l4 4 4-4" /></svg>
      <select aria-label={label} value={value} onChange={e => onPick(e.target.value)}>{children}</select>
    </span>
  )
}

export const Lang = ({ t, lang }) => (
  <Pick label={t.language} shown={lang.toUpperCase()} value={lang} onPick={x => update({ lang: x })}>
    {LANGS.map(l => <option key={l} value={l} lang={l}>{LANG_NAMES[l]}</option>)}
  </Pick>
)

const NAMES = { ALL: 'Lek', EUR: 'Euro €', USD: 'Dollar $', GBP: 'Pound £', CHF: 'CHF', PLN: 'Złoty zł' }
export const Currency = ({ t, currency }) => (
  <Pick label={t.currency} shown={currency === 'ALL' ? 'Lek' : currency} value={currency} onPick={x => update({ currency: x })}>
    {CURRENCIES.map(c => <option key={c} value={c}>{NAMES[c]}</option>)}
  </Pick>
)

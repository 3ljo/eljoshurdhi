import { useState } from 'react'
import { dishById } from '../shared/menu'
import { Plate, Stepper } from './Dish'
import Sheet from './Sheet'
import { sendOrder, update, useStore } from './store'
import { lek, money } from './text'

export const orderTotal = order => order.reduce((sum, o) => sum + dishById[o.id].price * o.qty, 0)

export default function Order({ t, lang, table, onClose }) {
  const { order, note, currency } = useStore()
  const [sent, setSent] = useState(null)
  if (sent) {
    return (
      <Sheet title={t.sent} t={t} onClose={onClose}>
        <p role="status">{t.sentText(sent)}</p>
        <a className="btn btn--line" href="/salla">{t.seeHall}</a>
      </Sheet>
    )
  }
  return (
    <Sheet title={t.order} t={t} onClose={onClose}>
      {order.length === 0 ? <p className="quiet">{t.emptyOrder}</p> : (
        <>
          <ul className="lines">
            {order.map(o => {
              const d = dishById[o.id]
              return (
                <li key={o.id}>
                  {d.photo && <Plate dish={d} size="xs" />}
                  <span className="lines__name">{d.name[lang]}<small>{money(d.price * o.qty, lang)}</small></span>
                  <Stepper dish={d} qty={o.qty} t={t} lang={lang} />
                </li>
              )
            })}
          </ul>
          <div className="field">
            <label htmlFor="o-note">{t.note}</label>
            <input id="o-note" value={note} placeholder={t.notePh} maxLength={160} onChange={e => update({ note: e.target.value })} />
          </div>
          <p className="total"><span>{t.total}</span><strong>{money(orderTotal(order), lang)}</strong></p>
          <p className="quiet">{order.reduce((sum, o) => sum + dishById[o.id].facts.kcal * o.qty, 0)} {t.kcal}</p>
          {currency !== 'ALL' && <p className="quiet">{t.inLek(lek(orderTotal(order), lang))}</p>}
          <button type="button" className="btn btn--full" onClick={() => setSent(sendOrder(table))}>{t.sendOrder}</button>
        </>
      )}
    </Sheet>
  )
}

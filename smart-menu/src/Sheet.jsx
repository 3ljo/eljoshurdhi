import { useEffect, useRef } from 'react'
import { Cross } from './Dish'

// A native dialog: focus stays inside, Escape and a tap outside close it.
export default function Sheet({ title, onClose, t, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el.open) el.showModal()
  }, [])
  return (
    <dialog ref={ref} className="sheet" aria-label={title} onClose={onClose} onClick={e => { if (e.target === ref.current) ref.current.close() }}>
      <div className="sheet__in">
        <header>
          <h2>{title}</h2>
          <button type="button" className="icon" aria-label={t.close} onClick={() => ref.current.close()}><Cross /></button>
        </header>
        {children}
      </div>
    </dialog>
  )
}

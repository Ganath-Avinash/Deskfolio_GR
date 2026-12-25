import { useEffect, useRef, useState } from 'react'

export default function Popover({ label, button, className = '', children }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  useEffect(() => {
    if (!open) return
    const outside = (e) => { if (!box.current.contains(e.target)) setOpen(false) }
    const escape = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      box.current.querySelector('button').focus()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])
  return (
    <div className={`pop ${className}`} ref={box}>
      <button type="button" className="tool" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)}>{button}</button>
      {open && <div className="panel" data-lenis-prevent role="group" aria-label={label}>{typeof children === 'function' ? children(() => setOpen(false)) : children}</div>}
    </div>
  )
}

export const Swatches = ({ list, value, onPick }) => (
  <div className="swatches">
    {list.map((c, i) => (
      <button key={c.name} type="button" className="swatch" aria-label={c.name} title={c.name} aria-pressed={i === value}
        style={{ '--c': c.value }} onClick={() => onPick(i)} />
    ))}
  </div>
)

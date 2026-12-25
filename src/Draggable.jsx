import { useRef } from 'react'

const HOLD = 450

// Anything on the desk that can be picked up. Hold it still and onHold opens its menu.
// Fingers can hold but not drag, so a phone still scrolls and swipes as usual.
export default function Draggable({ className, children, onHold, onHint, onMove, resizing, ...rest }) {
  const box = useRef(null)
  const at = useRef({ x: 0, y: 0, size: 1 })
  const moved = useRef(false)

  const follow = (move, id) => {
    const stop = (e) => {
      if (e.pointerId !== id) return
      window.removeEventListener('pointermove', step)
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
      move(null)
    }
    const step = (e) => { if (e.pointerId === id) move(e) }
    window.addEventListener('pointermove', step)
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
  }

  const pickUp = (e) => {
    moved.current = false
    if (e.button) return
    const from = { x: e.clientX, y: e.clientY }
    const start = { ...at.current }
    const touch = e.pointerType === 'touch'
    onHint(null)
    const timer = setTimeout(() => {
      moved.current = true
      onHold(from)
    }, HOLD)
    follow((m) => {
      if (!m) return clearTimeout(timer)
      const x = m.clientX - from.x
      const y = m.clientY - from.y
      if (Math.hypot(x, y) < 6) return
      clearTimeout(timer)
      if (touch) return
      if (!moved.current || !at.current.away) onMove()
      moved.current = true
      at.current = { ...start, x: start.x + x, y: start.y + y, away: true }
      box.current.style.translate = `${at.current.x}px ${at.current.y}px`
    }, e.pointerId)
  }

  const setSize = (size) => {
    at.current.size = Math.min(2, Math.max(0.5, size))
    box.current.style.scale = at.current.size
    box.current.style.setProperty('--size', at.current.size)
  }
  // Growing from the middle works the same however the object is turned.
  const stretch = (e) => {
    e.stopPropagation()
    e.preventDefault()
    const r = box.current.getBoundingClientRect()
    const mid = { x: r.left + r.width / 2, y: r.top + r.height / 2 }
    const reach = (p) => Math.hypot(p.clientX - mid.x, p.clientY - mid.y)
    const first = reach(e)
    const size = at.current.size
    follow((m) => { if (m) setSize((size * reach(m)) / first) }, e.pointerId)
  }
  const keys = (e) => {
    const by = { ArrowUp: 0.1, ArrowRight: 0.1, ArrowDown: -0.1, ArrowLeft: -0.1 }[e.key]
    if (!by) return
    e.preventDefault()
    setSize(at.current.size + by)
  }

  return (
    <div {...rest} ref={box} className={`thing ${className} ${resizing ? 'is-resizing' : ''}`}
      onDragStart={(e) => e.preventDefault()} onContextMenu={(e) => e.preventDefault()} onPointerDown={pickUp}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse' && !e.buttons) onHint(box.current) }}
      onPointerLeave={() => onHint(null)}
      onClickCapture={(e) => { if (moved.current) { e.preventDefault(); e.stopPropagation() } }}>
      {children}
      {resizing && <button type="button" className="grip" aria-label="Drag to resize, or use the arrow keys" autoFocus onPointerDown={stretch} onKeyDown={keys} />}
    </div>
  )
}

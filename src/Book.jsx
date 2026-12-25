import { useEffect, useRef, useState } from 'react'
import { pages } from './Pages.jsx'
import { inks, tips } from './theme.js'
import { cover } from './content.js'
import { Drag } from './Icons.jsx'
import { stickers } from './stickers.js'
import corners from './assets/cover-corners.webp'
import cloth from './assets/cover-cloth.webp'

const LAST = pages.length
const LEAVES = LAST / 2

const useMedia = (query) => {
  const [on, setOn] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const update = () => setOn(m.matches)
    m.addEventListener('change', update)
    return () => m.removeEventListener('change', update)
  }, [query])
  return on
}

// A leaf is one sheet of paper: its front is an even page, its back the next odd one.
const turnedAt = (page) => Math.ceil(page / 2)
const shiftAt = (page, single) => (!page ? 0 : single ? (page % 2 ? 100 : 0) : 50)
const leafAt = (i, turned) => (i < turned ? `translateZ(${i + 1}px) rotateY(-180deg)` : `translateZ(${LEAVES - i}px) rotateY(0deg)`)

export default function Book({ book: { page, show }, marking, tool }) {
  const single = useMedia('(max-width: 860px)')
  const [strokes, setStrokes] = useState([])
  const slot = useRef(null)
  const body = useRef(null)
  const leaves = useRef([])
  const turned = turnedAt(page)
  const open = page > 0
  // Sheets deep in the stack can't be seen, so they are not drawn. This waits for a turn to finish.
  const [settled, setSettled] = useState(turned)
  useEffect(() => {
    const timer = setTimeout(() => setSettled(turned), 700)
    return () => clearTimeout(timer)
  }, [turned])
  // A sheet at rest shows one side. The other is switched off, so it can never show through as mirrored text.
  const resting = (i) => (settled !== turned ? '' : i < turned ? 'lies-left' : 'lies-right')
  // Unpack every picture in the quiet after loading, so the first turn doesn't have to.
  useEffect(() => {
    const warm = () => document.querySelectorAll('.desk img').forEach((img) => img.decode().catch(() => {}))
    if (document.readyState === 'complete') return warm()
    window.addEventListener('load', warm, { once: true })
    return () => window.removeEventListener('load', warm)
  }, [])
  const near = (i) => i >= Math.min(turned, settled) - 2 && i <= Math.max(turned, settled) + 1

  const step = (dir) => {
    if (single) return Math.min(LAST, Math.max(0, page + dir))
    const next = Math.min(LEAVES, Math.max(0, turned + dir))
    return next ? next * 2 - 1 : 0
  }
  const go = (n) => {
    show(n)
    // The page being left goes inert, so keep the keyboard inside the book.
    if (n !== page && slot.current.contains(document.activeElement)) slot.current.focus({ preventScroll: true })
  }

  // Turning by hand: the sheet follows the pointer and only settles when it is let go.
  const grab = (e) => {
    if (e.button || marking || e.target.closest('a, form, .send')) return
    const id = e.pointerId
    const start = e.clientX
    const width = body.current.offsetWidth
    let dir = 0; let to = page; let progress = 0; let last = { x: start, t: e.timeStamp }; let speed = 0

    // both sides of the sheets are needed from here, so they are drawn before anything moves
    slot.current.classList.add('is-touched')

    const move = (m) => {
      if (m.pointerId !== id) return
      const dx = m.clientX - start
      if (!dir) {
        if (Math.abs(dx) < 6) return
        dir = dx < 0 ? 1 : -1
        to = step(dir)
        slot.current.classList.add('is-held')
      }
      speed = (m.clientX - last.x) / Math.max(1, m.timeStamp - last.t)
      last = { x: m.clientX, t: m.timeStamp }
      if (to === page) return
      const moves = turnedAt(to) !== turned
      progress = Math.min(1, Math.max(0, (-dx * dir) / (width * (moves && !single ? 1.7 : 0.9))))
      const from = shiftAt(page, single)
      body.current.style.transform = `translateX(${from + (shiftAt(to, single) - from) * progress}%)`
      if (!moves) return
      const leaf = leaves.current[dir > 0 ? turned : turned - 1]
      const bend = Math.acos(1 - 2 * progress) / Math.PI
      const angle = 180 * (dir > 0 ? bend : 1 - bend)
      leaf.classList.add('is-moving')
      leaf.style.transform = `translateZ(${LEAVES + 2}px) rotateY(${-angle}deg)`
      leaf.style.setProperty('--shade', Math.sin((angle * Math.PI) / 180) * 0.2)
    }
    const drop = (u) => {
      if (u.pointerId !== id) return
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', drop)
      window.removeEventListener('pointercancel', drop)
      slot.current.classList.remove('is-held', 'is-touched')
      const flick = -speed * dir > 0.5
      const end = u.type !== 'pointercancel' && to !== page && (progress > 0.35 || (flick && progress > 0.05)) ? to : page
      body.current.style.transform = `translateX(${shiftAt(end, single)}%)`
      leaves.current.forEach((l, i) => {
        l.style.transform = leafAt(i, turnedAt(end))
        l.style.setProperty('--shade', 0)
        l.classList.remove('is-moving')
      })
      if (end !== page) go(end)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', drop)
    window.addEventListener('pointercancel', drop)
  }

  const draw = (e, n) => {
    if (e.button || !marking || e.target.closest('a, input, textarea, button')) return
    const box = e.currentTarget.getBoundingClientRect()
    const at = (p) => [Math.round(p.clientX - box.left), Math.round(p.clientY - box.top)]
    const rub = (p) => {
      const [x, y] = at(p)
      setStrokes((all) => all.filter((s) => s.page !== n || !s.points.some(([a, b]) => Math.hypot(a - x, b - y) < 14)))
    }
    const key = Date.now()
    if (tool.erase) rub(e)
    else {
      const first = at(e)
      setStrokes((all) => [...all, { key, page: n, ink: tool.ink, tip: tool.tip, points: [first, [first[0] + 1, first[1]]] }])
    }
    const move = (p) => {
      if (tool.erase) return rub(p)
      setStrokes((all) => all.map((s) => (s.key === key ? { ...s, points: [...s.points, at(p)] } : s)))
    }
    const stop = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
  }

  const onKeyDown = (e) => {
    if (e.target.matches('input, textarea')) return
    if (e.key === 'ArrowRight') go(step(1))
    else if (e.key === 'ArrowLeft') go(step(-1))
    else if (e.key === 'Escape') go(0)
  }
  // Enter opens the cover. A mouse click only lifts it, to show that it is there to be pulled.
  const onCover = (e) => {
    if (e.detail === 0) return go(1)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rest = leafAt(0, 0)
    leaves.current[0].animate(
      [{ transform: rest }, { transform: `translateZ(${LEAVES}px) rotateY(-24deg)`, offset: 0.4 }, { transform: rest }],
      { duration: 700, easing: 'ease-in-out' },
    )
  }

  const visible = (n) => (single ? n === page : open && (n === turned * 2 - 1 || n === turned * 2))

  const Side = (n) => (
    <article className={`page ${n % 2 ? 'left' : 'right'}`} inert={!visible(n)} onPointerDown={(e) => draw(e, n)}>
      {pages[n - 1].body}
      {/* only where something is marked: a blended layer on every page slows the first turn */}
      {strokes.some((s) => s.page === n) && (
        <svg className="ink" aria-hidden="true">
          {strokes.filter((s) => s.page === n).map((s) => (
            <polyline key={s.key} points={s.points.join(' ')} stroke={inks[s.ink].value} strokeWidth={tips[s.tip].width} />
          ))}
        </svg>
      )}
    </article>
  )

  return (
    <div className={`book-slot ${marking ? 'is-marking' : ''}`} role="group" ref={slot} tabIndex={-1}
      aria-label="Portfolio notebook. Drag a page to turn it, or use the arrow keys." onKeyDown={onKeyDown} onPointerDown={grab}>
      <div className="book" ref={body} style={{ transform: `translateX(${shiftAt(page, single)}%)` }}>
        <div className="leaf base"><div className="face">{Side(LAST)}</div></div>
        {Array.from({ length: LEAVES }, (_, i) => (
          <div className={`leaf ${i ? '' : 'board'} ${resting(i)}`} key={i} ref={(el) => { leaves.current[i] = el }} style={{ transform: leafAt(i, turned), visibility: !i || near(i) ? 'visible' : 'hidden' }}>
            <div className="face">
              {i ? Side(i * 2) : (
                <button type="button" className="cover" inert={open} onClick={onCover}
                  aria-label={`Open the notebook: ${[cover.name, ...cover.lines].join(', ')}`}>
                  <span className="cloth" style={{ backgroundImage: `url(${cloth})` }} />
                  <img src={corners} alt="" draggable="false" />
                  <span className="band" />
                  <span className="title">{cover.name}{cover.lines.map((l) => <small key={l}>{l}</small>)}</span>
                  <span className="engraving" aria-hidden="true">GA</span>
                  <img src={stickers['worn-esp32']} alt="" draggable="false" className="worn chip" />
                  <img src={stickers['worn-knight']} alt="" draggable="false" className="worn knight" />
                  <span className="hint"><Drag />Drag to open</span>
                </button>
              )}
            </div>
            <div className="face back">{Side(i * 2 + 1)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import Book from './Book.jsx'
import Draggable from './Draggable.jsx'
import Popover, { Swatches } from './Popover.jsx'
import { Contents, Eraser, Lamp, Pen, Resize, Shuffle, Sticker, Trash } from './Icons.jsx'
import { covers, desk, inks, mats, objects, stickers, tips } from './theme.js'
import { pages } from './Pages.jsx'
import { usePages } from './usePages.js'
import { leetcode, links } from './content.js'
import { clickKey, playMusic } from './sound.js'

const another = (list, now) => (now + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length

// Shadows fall down and to the left. With the lamp on they point away from it instead.
// The amounts are worked out in the object's own turned frame, because the shadow turns with it.
const LAMP = { x: 86, y: 18 }
const shadowOf = (o) => {
  const angle = (o.turn * Math.PI) / 180
  const inFrame = (x, y) => [x * Math.cos(angle) + y * Math.sin(angle), y * Math.cos(angle) - x * Math.sin(angle)].map((n) => `${(n * o.tall).toFixed(1)}px`)
  const away = [o.left + o.width / 2 - LAMP.x, (o.top - LAMP.y) * 0.5625 + o.width / 3]
  const far = Math.hypot(...away)
  const [x, y] = inFrame(-0.9, 1.5)
  const [litX, litY] = o.name === 'lamp' ? [x, y] : inFrame((away[0] / far) * 2.2, (away[1] / far) * 2.2)
  return { '--x': x, '--y': y, '--lit-x': litX, '--lit-y': litY, '--pad': `${300 / o.width}%` }
}

export default function Desk() {
  const book = usePages()
  const [mat, setMat] = useState(0)
  const [cover, setCover] = useState(0)
  const [lit, setLit] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [placed, setPlaced] = useState([])
  const [marking, setMarking] = useState(false)
  const [tool, setTool] = useState({ ink: 0, tip: 0, erase: false })

  const [gone, setGone] = useState([])
  const [menu, setMenu] = useState(null)
  const [resizing, setResizing] = useState(null)
  const [hint, setHint] = useState(null)
  const [tidy, setTidy] = useState({ round: 0, needed: false })
  const root = useRef(null)

  const here = book.page ? pages[book.page - 1].name : 'Cover'
  const lampHere = !gone.includes('lamp')

  // A press anywhere else, or Escape, closes the menu and ends resizing.
  useEffect(() => {
    if (!menu && !resizing) return
    const close = () => { setMenu(null); setResizing(null) }
    const press = (e) => { if (!e.target.closest('.menu, .grip')) close() }
    const escape = (e) => { if (e.key === 'Escape') close() }
    document.addEventListener('pointerdown', press)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', press)
      document.removeEventListener('keydown', escape)
    }
  }, [menu, resizing])

  // Where the hint or menu goes, kept inside the desk.
  const place = (x, y, room) => {
    const d = root.current.getBoundingClientRect()
    return { left: Math.min(d.width - room, Math.max(room, x - d.left)), top: Math.max(64, y - d.top) }
  }
  const handlers = (id, words) => ({
    resizing: resizing === id,
    onMove: () => { setMenu(null); setTidy((t) => (t.needed ? t : { ...t, needed: true })) },
    onHold: ({ x, y }) => { setResizing(null); setMenu({ id, ...place(x, Math.max(y, 170), 84) }) },
    onHint: (el) => {
      if (!el) return setHint(null)
      const r = el.getBoundingClientRect()
      setHint({ words, ...place(r.left + r.width / 2, r.top, 120) })
    },
  })
  const remove = (id) => {
    if (typeof id === 'number') setPlaced(placed.filter((s) => s.id !== id))
    else { setGone([...gone, id]); setTidy({ ...tidy, needed: true }) }
    if (id === 'lamp') setLit(false)
    if (id === 'player' && playing) toggleMusic()
    setMenu(null)
  }
  const reset = () => { setGone([]); setPlaced([]); setResizing(null); setTidy({ round: tidy.round + 1, needed: false }) }
  const words = {
    lamp: `Click to turn the light ${lit ? 'off' : 'on'}, hold to move`,
    tablet: 'Click for GitHub, hold to move',
    'coffee-mug': 'Click for LeetCode, hold to move',
    keyboard: 'Click to type, hold to move',
    player: `Click to ${playing ? 'stop' : 'play'} the music, hold to move`,
  }
  const toggleMusic = async () => {
    setPlaying(!playing)
    if (!(await playMusic(!playing))) setPlaying(false)
  }
  // What each object does when it is clicked. Anything not listed can only be moved.
  const control = ({ name, ...rest }) => {
    if (name === 'tablet') return <a href={links.github} target="_blank" rel="noreferrer" aria-label="Ganath Avinash on GitHub" {...rest} />
    if (name === 'coffee-mug') return <a href={leetcode.url} target="_blank" rel="noreferrer" aria-label="Ganath Avinash on LeetCode" {...rest} />
    if (name === 'keyboard') return <button type="button" aria-label="Keyboard, plays a key click" onClick={clickKey} {...rest} />
    if (name === 'player') return <button type="button" aria-pressed={playing} aria-label="Background music" onClick={toggleMusic} {...rest} />
    if (name === 'lamp') return <button type="button" aria-pressed={lit} aria-label="Desk lamp" onClick={() => setLit(!lit)} {...rest} />
    return <span {...rest} />
  }
  const thing = (o) => !gone.includes(o.name) && (
    <Draggable key={`${o.name}${tidy.round}`} {...handlers(o.name, words[o.name] || 'Hold to move')} className={`object ${o.name}`}
      style={{ left: `${o.left}%`, top: `${o.top}%`, width: `${o.width}%`, rotate: `${o.turn}deg`, ...shadowOf(o) }}>
      {o.shadows.map((s) => <img key={s} src={s} alt="" className="shadow" />)}
      {o.name === 'lamp' && <span className={`lamplight ${lit ? 'on' : ''}`} />}
      {control({ name: o.name, className: 'control', children: <><img src={o.image} alt="" />{o.soft && <img src={o.soft} alt="" className="soft" />}</> })}
    </Draggable>
  )
  const matColours = mats.map((m) => (m.value ? m : { ...m, value: desk.own }))

  return (
    <section className={`desk ${lit ? 'is-lit' : ''} ${lit || book.page ? 'is-soft' : ''}`} ref={root} style={{ '--cover': covers[cover].value }}>
      <div className="scene">
        <img src={desk.image} alt="" className="photo" draggable="false" />
        <img src={desk.soft} alt="" className="photo soft" draggable="false" />
        {mats[mat].value && (
          [desk.fabric, desk.softFabric].map((cloth, i) => (
            <div key={cloth} className={`fabric ${i ? 'soft' : 'sharp'}`} style={{
              backgroundColor: mats[mat].value, backgroundImage: `url(${cloth})`, maskImage: `url(${cloth})`, WebkitMaskImage: `url(${cloth})`,
            }} />
          ))
        )}
        <div className="daylight" />
        <div className={`glow ${lit ? 'on' : ''}`} />
        <div className="dim" />
        {objects.filter((o) => o.name !== 'lamp').map(thing)}
      </div>

      {placed.map((s, i) => (
        <Draggable key={s.id} {...handlers(s.id, 'Hold to move')} className="sticker" style={{ left: `${4 + (i % 4) * 4}%`, top: `${40 + (i % 5) * 9}%` }}>
          <img src={stickers[s.kind].image} alt="" />
        </Draggable>
      ))}

      <div className="bar top">
        <Popover label="Cover colour" button={<><i className="dot" style={{ '--c': covers[cover].value }} />Cover</>}>
          <Swatches list={covers} value={cover} onPick={setCover} />
        </Popover>
        <Popover label="Background" button={<><i className="dot" style={{ '--c': matColours[mat].value }} />Background</>}>
          <Swatches list={matColours} value={mat} onPick={setMat} />
          {(tidy.needed || placed.length > 0) && <button type="button" className="tool wide" onClick={reset}>Put everything back</button>}
        </Popover>
        <button type="button" className="tool" aria-label="Surprise me with new colours" onClick={() => { setCover(another(covers, cover)); setMat(another(mats, mat)) }}>
          <Shuffle /><span>Surprise</span>
        </button>
        {lampHere && (
          <button type="button" className="tool" aria-label="Desk light" aria-pressed={lit} title={`Turn the light ${lit ? 'off' : 'on'}`} onClick={() => setLit(!lit)}>
            <Lamp /><span>Light</span>
          </button>
        )}
      </div>

      <Book book={book} marking={marking} tool={tool} />

      {/* the lamp stands over the book, not under it */}
      <div className="scene above">{objects.filter((o) => o.name === 'lamp').map(thing)}</div>

      {marking ? (
        <div className="bar bottom tray" role="group" aria-label="Highlighter">
          <div className="pens">
            {tips.map((t, i) => (
              <button key={t.name} type="button" aria-label={`${t.name} tip`} title={t.name} aria-pressed={!tool.erase && tool.tip === i}
                style={{ '--c': inks[tool.ink].value, '--tip': `${6 + t.width * 0.6}px` }}
                onClick={() => setTool({ ...tool, tip: i, erase: false })}><span /></button>
            ))}
          </div>
          <Swatches list={inks} value={tool.erase ? -1 : tool.ink} onPick={(ink) => setTool({ ...tool, ink, erase: false })} />
          <button type="button" className="tool" aria-label="Eraser" title="Eraser" aria-pressed={tool.erase}
            onClick={() => setTool({ ...tool, erase: !tool.erase })}><Eraser /></button>
          <button type="button" className="tool" onClick={() => setMarking(false)}>Done</button>
        </div>
      ) : (
        <div className="bar bottom">
          <Popover label={`Contents. Open now: ${here}`} className="up contents" button={<><Contents /><span>{here}</span></>}>
            {(close) => (
              <>
                <p className="panel-title">Contents</p>
                <ol>
                  {['Cover', ...pages.map((p) => p.name)].map((name, i) => (
                    <li key={name}>
                      <button type="button" aria-current={i === book.page ? 'page' : undefined} onClick={() => { book.show(i); close() }}>
                        <span>{name}</span><i>{i || ''}</i>
                      </button>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </Popover>
          <button type="button" className="tool" aria-label="Highlighter" title="Highlighter" onClick={() => {
            if (!book.page) book.show(1)
            setMarking(true)
          }}><Pen /></button>
          <Popover label="Add a sticker" className="up" button={<Sticker />}>
            <div className="sheet">
              {stickers.map((s, i) => (
                <button key={s.name} type="button" aria-label={s.name} title={s.name}
                  onClick={() => setPlaced([...placed.slice(-11), { kind: i, id: Date.now() }])}><img src={s.image} alt="" /></button>
              ))}
            </div>
          </Popover>
        </div>
      )}

      {hint && !menu && !resizing && <p className="tip" aria-hidden="true" style={{ left: hint.left, top: hint.top }}>{hint.words}</p>}
      {menu && (
        <div className="menu" role="group" aria-label="Object options" style={{ left: menu.left, top: menu.top }}>
          <button type="button" className="tool" onClick={() => { setResizing(menu.id); setMenu(null) }}><Resize />Resize</button>
          <button type="button" className="tool danger" onClick={() => remove(menu.id)}><Trash />Delete</button>
        </div>
      )}
    </section>
  )
}

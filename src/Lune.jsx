import { useEffect, useRef, useState } from 'react'
import './Lune.css'

const VIEW = 'https://drive.google.com/file/d/1bUTRIGiDnVjmcPcXjR6VngXr9jBQ21PJ/view?usp=drive_link'
const DOWNLOAD = 'https://drive.google.com/uc?export=download&id=1bUTRIGiDnVjmcPcXjR6VngXr9jBQ21PJ'
const REACH = 5 // how far an eye can travel from its resting spot, in px

// Lune: eyes follow the pointer; each touch moves the bubble one step, then it loops.
export default function Lune() {
  const root = useRef(null)
  const eyes = useRef(null)
  const [step, setStep] = useState(0) // 0 quiet, 1 hello, 2 resume, 3 thanks
  const [blink, setBlink] = useState(false)
  const [pop, setPop] = useState(0)

  useEffect(() => {
    let frame = 0
    const look = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (!root.current || !eyes.current) return
        const r = root.current.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        const d = Math.hypot(dx, dy) || 1
        const k = Math.min(d / 160, 1) * REACH
        eyes.current.style.transform = `translate(${(dx / d) * k}px, ${(dy / d) * k}px) rotate(${(dx / d) * Math.min(d / 160, 1) * 6}deg)`
      })
    }
    window.addEventListener('pointermove', look, { passive: true })
    return () => { window.removeEventListener('pointermove', look); cancelAnimationFrame(frame) }
  }, [])

  useEffect(() => {
    let t
    const tick = () => { setBlink(true); setTimeout(() => setBlink(false), 140); t = setTimeout(tick, 2600 + Math.random() * 3000) }
    t = setTimeout(tick, 2000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!step) return
    const esc = (e) => { if (e.key === 'Escape') setStep(0) }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [step])

  const bubble = [null, "Hi, I'm Lune, a bot. Want his resume?", 'His resume:', 'Thanks! Glad to help.'][step]

  return (
    <div className="lune" ref={root}>
      {bubble && (
        <div className="lune-bubble" role="status" key={step}>
          <svg className="lune-spark" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M9 3l1.6 4.4L15 9l-4.4 1.6L9 15l-1.6-4.4L3 9l4.4-1.6zM17 12l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
          <span className="lune-text">{bubble}</span>
          {step === 2 && (
            <span className="lune-actions">
              <a href={VIEW} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>View</a>
              <a href={DOWNLOAD} onClick={(e) => e.stopPropagation()}>Download</a>
            </span>
          )}
          <button className="lune-close" type="button" aria-label="Close message" onClick={() => setStep(0)}>
            <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>
      )}
      <button className={`lune-body${pop ? ' pop' : ''}`} key={`b${pop}`} type="button" aria-label="Lune, say hello" onClick={() => { setPop((n) => n + 1); setStep((s) => (s % 3) + 1) }}>
        <span className="lune-eyes" ref={eyes}>
          <i className={blink ? 'blink' : ''} /><i className={blink ? 'blink' : ''} />
        </span>
      </button>
    </div>
  )
}

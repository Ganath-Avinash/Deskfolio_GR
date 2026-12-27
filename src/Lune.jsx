import { useEffect, useRef, useState } from 'react'
import './Lune.css'

const VIEW = 'https://drive.google.com/file/d/1bUTRIGiDnVjmcPcXjR6VngXr9jBQ21PJ/view?usp=drive_link'
const DOWNLOAD = 'https://drive.google.com/uc?export=download&id=1bUTRIGiDnVjmcPcXjR6VngXr9jBQ21PJ'
const REACH = 3.5 // how far an eye can travel from its resting spot, in px

// Lune: eyes follow the pointer; each touch moves the bubble one step, then it loops.
export default function Lune() {
  const root = useRef(null)
  const eyes = useRef(null)
  const [step, setStep] = useState(0) // 0 quiet, 1 hello, 2 resume, 3 thanks
  const [blink, setBlink] = useState(false)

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
        eyes.current.style.setProperty('--px', `${(dx / d) * k}px`)
        eyes.current.style.setProperty('--py', `${(dy / d) * k}px`)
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

  const bubble = [null, "Hi, I'm Lune, a bot. Want his resume?", 'His resume:', 'Thanks! Glad to help.'][step]

  return (
    <div className="lune" ref={root}>
      {bubble && (
        <div className="lune-bubble" role="status" key={step}>
          <span>{bubble}</span>
          {step === 2 && (
            <span className="lune-actions">
              <a href={VIEW} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>View</a>
              <a href={DOWNLOAD} onClick={(e) => e.stopPropagation()}>Download</a>
            </span>
          )}
        </div>
      )}
      <button className="lune-body" type="button" aria-label="Lune, say hello" onClick={() => setStep((s) => (s % 3) + 1)}>
        <span className="lune-eyes" ref={eyes}>
          <i className={blink ? 'blink' : ''}><b /></i><i className={blink ? 'blink' : ''}><b /></i>
        </span>
      </button>
    </div>
  )
}

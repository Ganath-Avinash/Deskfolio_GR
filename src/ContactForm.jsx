import { useState } from 'react'
import { links } from './content.js'

// Grammarly puts its badge on top of the page and shows through the paper, so it is asked to stay out.
const noGrammarly = { 'data-gramm': 'false', 'data-gramm_editor': 'false', 'data-enable-grammarly': 'false' }

export default function ContactForm() {
  const [state, setState] = useState('ready')
  const [problem, setProblem] = useState('')

  const send = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setState('sending')
    try {
      const answer = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const body = await answer.json().catch(() => ({}))
      if (!answer.ok || !body.ok) throw new Error(body.error || 'The message did not go through.')
      form.reset()
      setState('sent')
    } catch (error) {
      setProblem(error instanceof TypeError ? 'You seem to be offline.' : error.message)
      setState('failed')
    }
  }

  if (state === 'sent') {
    return (
      <div className="letter" role="status">
        <p className="hand">Got it, thank you.<br />I will write back to you by email.</p>
        <button type="button" className="send" onClick={() => setState('ready')}>Write another</button>
      </div>
    )
  }
  return (
    <form className="letter" onSubmit={send}>
      <p className="hand">Hi Ganath,</p>
      <label><span className="hand">my name is</span><input name="name" autoComplete="name" placeholder="Your name" maxLength="80" required /></label>
      <label><span className="hand">my email is</span><input name="email" type="email" autoComplete="email" placeholder="Your Gmail" maxLength="160" required /></label>
      <label><span className="hand">it is about</span><input name="subject" placeholder="An internship, a project" maxLength="120" /></label>
      <label className="body"><span className="hand">and I wanted to say</span><textarea name="message" rows="4" placeholder="Write your message here" maxLength="4000" {...noGrammarly} required /></label>
      <input className="trap" aria-label="Leave this empty" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <div className="letter-end">
        <button type="submit" className="send" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send'}</button>
        <p role="alert">{state === 'failed' && <>{problem} Your words are still here. Try again, or <a href={`mailto:${links.email}`}>email me</a>.</>}</p>
      </div>
    </form>
  )
}

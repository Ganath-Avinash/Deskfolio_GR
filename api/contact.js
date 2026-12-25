// Sends the contact form through Resend. Runs on the server, so the key never reaches the browser.
// Settings: RESEND_API_KEY (required), CONTACT_FROM and CONTACT_TO (optional). See .env.example.
import { takeTurn } from './_limit.js'

const FROM = 'Portfolio <contact@ganathavinash.site>'
const TO = 'ganathavinash.gr@gmail.com'

const reply = (status, body, headers) => Response.json(body, { status, headers })
const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '')
const oneLine = (value) => value.replace(/\s+/g, ' ')

// Visitors type this text, so it must never be read as HTML inside the email.
const safe = (value) => value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

// The same letter twice: plain text, and HTML for mail apps. Mail apps ignore stylesheets, so styles sit on each tag.
function letter({ name, email, subject, message }) {
  const date = new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeZone: 'Asia/Kolkata' }).format(new Date())
  const text = [date, subject && `Subject: ${subject}`, 'Dear Ganath,', message, `Sincerely,\n${name}\n${email}`].filter(Boolean).join('\n\n')

  const p = (content, style = '') => `<p style="margin:0 0 20px;${style}">${content}</p>`
  const body = message.split(/\n\s*\n/).map((part) => p(safe(part).replace(/\n/g, '<br>'))).join('')
  const html = `<!doctype html>
<html lang="en"><body style="margin:0;padding:0;background:#e9e3d6;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9e3d6;"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fbf8f1;border:1px solid #d8cfbd;"><tr>
<td style="padding:44px 40px;font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:1.65;color:#24262b;text-align:left;word-break:break-word;">
${p(date, 'text-align:right;color:#5f5a50;font-size:15px;')}
${subject ? p(`<strong>Subject: ${safe(subject)}</strong>`) : ''}
${p('Dear Ganath,')}
${body}
${p('Sincerely,', 'margin:32px 0 4px;')}
<p style="margin:0;"><strong style="font-size:20px;">${safe(name)}</strong><br><a href="mailto:${encodeURIComponent(email).replace('%40', '@')}" style="color:#8a4b20;font-size:15px;">${safe(email)}</a></p>
</td></tr></table>
</td></tr></table>
</body></html>`
  return { text, html }
}

export async function POST(request) {
  // Only this site's own form may post here, and only a letter's worth of text.
  if (request.headers.get('sec-fetch-site') === 'cross-site') return reply(403, { error: 'Please use the form on the site.' })
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415, { error: 'That message could not be read.' })
  const raw = await request.text()
  if (raw.length > 20000) return reply(413, { error: 'That message is too long.' })
  let form
  try { form = JSON.parse(raw) } catch { return reply(400, { error: 'That message could not be read.' }) }

  // People never see this box. Anything that fills it in is a bot, so nothing is sent.
  if (form?.website) return reply(200, { ok: true })

  const name = oneLine(clean(form?.name, 80))
  const email = clean(form?.email, 160)
  const subject = oneLine(clean(form?.subject, 120))
  const message = clean(form?.message, 4000).replace(/\r\n/g, '\n')
  if (!name || !message || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return reply(400, { error: 'Please fill in your name, a working email and a message.' })
  }
  if (!process.env.RESEND_API_KEY) {
    console.error('Contact form: RESEND_API_KEY is not set')
    return reply(503, { error: 'The form is not connected yet.' })
  }

  // The host puts the visitor's address in these headers. The email is counted too, in any mix of capitals.
  const address = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  const turn = takeTurn([`from ${address}`, `as ${email.toLowerCase()}`])
  if (turn.wait) {
    const minutes = Math.ceil(turn.wait / 60)
    const time = minutes > 90 ? `${Math.ceil(minutes / 60)} hours` : `${minutes} minute${minutes > 1 ? 's' : ''}`
    return reply(429, { error: `That is enough letters for now. The form opens again in ${time}.` }, { 'Retry-After': String(turn.wait) })
  }

  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || FROM,
        to: [process.env.CONTACT_TO || TO],
        reply_to: email,
        subject: `Portfolio: ${subject || `message from ${name}`}`,
        ...letter({ name, email, subject, message }),
      }),
      signal: AbortSignal.timeout(9000),
    })
    if (sent.ok) return reply(200, { ok: true })
    console.error('Contact form: Resend answered', sent.status, await sent.text())
  } catch (error) {
    console.error('Contact form:', error.message)
  }
  turn.giveBack()
  return reply(502, { error: 'The message did not go through.' })
}

import Signature from './Signature.jsx'
import * as c from './content.js'
import ContactForm from './ContactForm.jsx'
import { RatingChart, SolvedRing } from './Charts.jsx'
import { stickers } from './stickers.js'
import coffee from './assets/sticker-coffee.webp'
import compass from './assets/sticker-compass.webp'
import headphones from './assets/sticker-headphones.webp'
import { useLeetCode } from './useLeetCode.js'

const Out = ({ href, label, children }) => (
  <a href={href} aria-label={label} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{children}</a>
)
// Decoration next to words that already say the same thing, so screen readers skip it.
const Sticker = ({ name, className = '' }) => <img className={`stuck ${className}`} src={stickers[name]} alt="" draggable="false" />
const Table = ({ rows }) => <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>

const About = () => (
  <>
    <h2>About</h2>
    <div className="who">
      <img src={c.about.photo} alt="Ganath's profile picture: a painted figure in a dark coat, face hidden by a white dove" width="84" height="84" draggable="false" />
      <div><h3>{c.cover.name}</h3><p className="quiet">{c.about.role}</p></div>
    </div>
    <div className="fill">
      <div className="prose">{c.about.text.map((t) => <p key={t}>{t}</p>)}</div>
      <Table rows={c.about.facts} />
    </div>
    <p className="page-foot">{c.about.now}</p>
  </>
)

const Education = () => (
  <>
    <h2>Education</h2>
    <div className="fill">
      <div className="logos">{['amrita', 'hackerrank', 'meta', 'coursera'].map((n) => <Sticker key={n} name={n} />)}</div>
      {c.education.map((e) => (
        <div key={e.what}>
          <h3>{e.place}</h3>
          <p>{e.what}</p>
          <p className="quiet">{e.when}, {e.mark}</p>
        </div>
      ))}
      <div className="ruled">
        <h3>Certificates</h3>
        <ul className="pairs">{c.certificates.map(([what, who]) => <li key={what}>{what}<span className="quiet">{who}</span></li>)}</ul>
      </div>
    </div>
  </>
)

const Row = ({ name, words, icons, main }) => (
  <li className={main ? 'main' : ''}>
    <div><h3>{name}</h3><p className="quiet">{words}</p></div>
    <span className="icons">{icons.map((i) => <Sticker key={i} name={i} />)}</span>
  </li>
)
const Skills = () => (
  <>
    <h2>Skills</h2>
    <ul className="fill skills">
      <Row name="Use most" words={c.mainSkills.text} icons={c.mainSkills.icons} main />
      {c.skills.map(([name, words, icons]) => <Row key={name} name={name} words={words} icons={icons} />)}
    </ul>
  </>
)

const Work = ({ title, list }) => (
  <>
    <h2>{title}</h2>
    <div className="fill">
      {list.map((p) => (
        <div key={p.name}>
          <div className="entry-head"><h3>{p.name}</h3><span className="quiet">{p.when}</span></div>
          <p>{p.text}</p>
          {p.made && <p className="quiet">{p.made}</p>}
          <p className="entry-links">
            {p.links.map(([word, url]) => <Out key={word} href={url} label={`${word}: ${p.name}`}>{word}</Out>)}
            {p.secret && <span className="quiet">Private code</span>}
          </p>
        </div>
      ))}
    </div>
  </>
)

const Experience = () => (
  <>
    <h2>Experience</h2>
    <div className="fill">
      <div className="job">
        <Sticker name="aai" />
        <div>
          <h3>{c.experience.role}</h3>
          <p>{c.experience.place}</p>
          <p className="quiet">{c.experience.when}</p>
        </div>
      </div>
      <p>{c.experience.text}</p>
      <ul className="points">{c.experience.points.map((p) => <li key={p}>{p}</li>)}</ul>
      <div className="job end">
        <div>
          <h3>Built with</h3>
          <p className="quiet">{c.experience.made}</p>
          <p className="entry-links"><Out href={c.experience.code} label="Code: asset management system">Code</Out></p>
        </div>
        <Sticker name="flight" className="flight" />
      </div>
    </div>
  </>
)

const Stats = () => {
  const lc = useLeetCode()
  const sites = [
    { name: 'LeetCode', icon: 'leetcode', solved: lc.easy + lc.medium + lc.hard, url: lc.url, note: `${lc.easy} easy, ${lc.medium} medium, ${lc.hard} hard` },
    ...c.otherSites,
  ]
  const rating = lc.history.at(-1)[1]
  return (
    <>
      <h2>Coding stats</h2>
      <div className="fill">
        <div>
          <div className="entry-head"><h3>Contest rating</h3><span className="quiet">Top {lc.top}% worldwide</span></div>
          <RatingChart history={lc.history} rating={rating} />
        </div>
        <div className="solved ruled">
          <SolvedRing sites={sites} />
          <ul>
            {sites.map((s, i) => (
              <li key={s.name}>
                <Sticker name={s.icon} />
                <div><Out href={s.url}>{s.name}</Out>{s.note && <p className="quiet">{s.note}</p>}</div>
                <strong className={`site-${i}`}>{s.solved}</strong>
              </li>
            ))}
          </ul>
        </div>
        <div className="icpc ruled">
          <Sticker name="icpc" />
          <div><h3>{c.icpc.title}</h3><p>{c.icpc.text}</p></div>
        </div>
      </div>
      <p className="quiet stamp">{lc.live ? 'LeetCode numbers are live.' : `LeetCode numbers from ${lc.asOf}.`}</p>
    </>
  )
}

const Testimonials = ({ title, list }) => (
  <>
    <h2>{title}</h2>
    <p className="quiet from">{c.testimonialsFrom}</p>
    <div className="fill quotes">{list.map((t) => (
      <figure key={t.name}>
        <blockquote>“{t.quote}”</blockquote>
        <figcaption><strong>{t.name}</strong><span className="quiet">{t.subject}</span></figcaption>
      </figure>
    ))}</div>
  </>
)

const Contact = () => (
  <>
    <h2>Contact</h2>
    <ContactForm />
    <p className="contact-links">
      <Out href={`mailto:${c.links.email}`}>Email</Out>
      <Out href={c.links.linkedin}>LinkedIn</Out>
      <Out href={c.links.github}>GitHub</Out>
    </p>
  </>
)

const Thanks = () => (
  <div className="thanks">
    {[compass, headphones, coffee].map((s) => <img key={s} className="stuck" src={s} alt="" draggable="false" />)}
    <h2 className="hand">Thanks for visiting</h2>
    <Signature />
    <p className="signed"><strong>{c.cover.name}</strong> <span className="quiet">Software engineer</span></p>
    <a href="#">Back to the cover</a>
  </div>
)

// Page 0 is the cover. Odd pages sit on the left of the open book, even ones on the right, so keep the total even.
export const pages = [
  { name: 'About', body: <About /> },
  { name: 'Education', body: <Education /> },
  { name: 'Skills', body: <Skills /> },
  { name: 'Experience', body: <Experience /> },
  { name: 'AI projects', body: <Work title="AI projects" list={c.aiProjects} /> },
  { name: 'Projects', body: <Work title="Projects" list={c.webProjects} /> },
  { name: 'More projects', body: <Work title="More projects" list={c.moreProjects} /> },
  { name: 'Coding stats', body: <Stats /> },
  { name: 'Testimonials', body: <Testimonials title="Testimonials" list={c.testimonials.slice(0, 2)} /> },
  { name: 'More testimonials', body: <Testimonials title="More testimonials" list={c.testimonials.slice(2)} /> },
  { name: 'Contact', body: <Contact /> },
  { name: 'Thanks', body: <Thanks /> },
]

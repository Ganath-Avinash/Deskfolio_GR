import Desk from './Desk.jsx'
import { cover, links } from './content.js'
import Lune from './Lune.jsx'
import logo from './assets/logo.webp'

export default function App() {
  return (
    <>
      <main>
        <h1 className="sr-only">Ganath Avinash G R, software engineer and pre-final year student in Chennai</h1>
        <Desk />
      </main>
      <footer className="site-foot">
        <p><img src={logo} alt="" width="32" height="32" />{cover.name}</p>
        <nav aria-label="Contact links">
          <a href={`mailto:${links.email}`}>Email</a>
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.github}>GitHub</a>
        </nav>
      </footer>
      <Lune />
    </>
  )
}

import { useEffect, useState } from 'react'
import { pages } from './Pages.jsx'

const slug = (n) => (n ? pages[n - 1].name.toLowerCase().replaceAll(' ', '-') : '')
const fromUrl = () => pages.findIndex((_, i) => slug(i + 1) === window.location.hash.slice(1)) + 1

// Which page is open. Every page has its own address, so links and Back work.
export function usePages() {
  const [page, setPage] = useState(fromUrl)
  useEffect(() => {
    const back = () => setPage(fromUrl())
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [])
  const show = (n) => {
    if (n === page) return
    setPage(n)
    window.history.pushState(null, '', n ? `#${slug(n)}` : window.location.pathname)
  }
  return { page, show }
}

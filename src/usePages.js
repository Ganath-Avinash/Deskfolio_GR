import { useEffect, useState } from 'react'
import { pages } from './Pages.jsx'

const slug = (n) => pages[n - 1].name.toLowerCase().replaceAll(' ', '-')
const fromHash = () => pages.findIndex((_, i) => slug(i + 1) === window.location.hash.slice(1)) + 1
// The open page is kept in the browser's history, out of sight. A link such as /#contact still opens that page.
const current = () => {
  const kept = window.history.state?.page
  return Number.isInteger(kept) && kept >= 0 && kept <= pages.length ? kept : fromHash()
}
const address = () => window.location.pathname + window.location.search

// Which page is open. The address bar stays clean, and Back and refresh still work.
export function usePages() {
  const [page, setPage] = useState(current)
  useEffect(() => {
    const settle = () => {
      const n = current()
      setPage(n)
      window.history.replaceState({ page: n }, '', address())
    }
    settle()
    window.addEventListener('popstate', settle)
    return () => window.removeEventListener('popstate', settle)
  }, [])
  const show = (n) => {
    if (n === page) return
    setPage(n)
    window.history.pushState({ page: n }, '', address())
  }
  return { page, show }
}

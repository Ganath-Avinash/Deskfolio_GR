import { useEffect, useState } from 'react'
import { leetcode } from './content.js'

// The same free service the previous portfolio used. It can take a while to wake up.
const API = 'https://alfa-leetcode-api.onrender.com/Ganath'

const readSolved = (d) => {
  const counts = { easy: d.easySolved, medium: d.mediumSolved, hard: d.hardSolved }
  // A busy service sometimes answers with zeros or nothing. Keep the last real count then.
  return Object.values(counts).every(Number.isInteger) && d.solvedProblem > 0 ? { ...counts, live: true } : {}
}
const readContests = (d) => {
  // A ranking of 0 means signed up but nothing handed in, which leaves the rating alone.
  const history = (d.contestParticipation || []).filter((c) => c.ranking > 0).map((c) => [c.contest.startTime, Math.round(c.rating)])
  return history.length > 1 && d.contestTopPercentage > 0 ? { history, top: Math.ceil(d.contestTopPercentage) } : {}
}

export function useLeetCode() {
  const [data, setData] = useState({ ...leetcode, live: false })
  useEffect(() => {
    const stop = new AbortController()
    const load = (path, read) => fetch(`${API}/${path}`, { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => {
        const found = read(d) // read here, so an odd answer is caught below instead of breaking the page
        setData((now) => ({ ...now, ...found }))
      })
      .catch(() => {})
    load('solved', readSolved)
    load('contest', readContests)
    return () => stop.abort()
  }, [])
  return data
}

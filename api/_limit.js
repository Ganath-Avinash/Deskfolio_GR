// Stops one person, or one script, from filling your inbox. The counts live in the server's memory, so they start
// again when the host restarts it, and each copy of the server keeps its own.
const HOUR = 60 * 60 * 1000
const PER_VISITOR = { most: 3, within: HOUR }
const EVERYONE = { most: 40, within: 24 * HOUR }

const seen = new Map()
const recent = (key, { within }, now) => (seen.get(key) || []).filter((t) => now - t < within)

// Takes one turn. Gives back how many seconds to wait if there are none left, or a way to hand the turn back.
export function takeTurn(visitors, now = Date.now()) {
  for (const key of seen.keys()) if (!recent(key, key === 'everyone' ? EVERYONE : PER_VISITOR, now).length) seen.delete(key)

  const rules = [['everyone', EVERYONE], ...new Set(visitors)].map((r) => (Array.isArray(r) ? r : [r, PER_VISITOR]))
  const waits = rules.map(([key, rule]) => {
    const times = recent(key, rule, now)
    return times.length < rule.most ? 0 : times[0] + rule.within - now
  })
  const wait = Math.ceil(Math.max(...waits) / 1000)
  if (wait > 0) return { wait }

  for (const [key, rule] of rules) seen.set(key, [...recent(key, rule, now), now])
  const giveBack = () => rules.forEach(([key]) => {
    const times = [...(seen.get(key) || [])]
    const at = times.lastIndexOf(now)
    if (at >= 0) times.splice(at, 1)
    seen.set(key, times)
  })
  return { wait: 0, giveBack }
}

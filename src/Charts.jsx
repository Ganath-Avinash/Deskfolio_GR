const W = 360
const H = 142
const BOX = { left: 34, right: 344, top: 22, bottom: 118 }
const month = (seconds) => new Date(seconds * 1000).toLocaleDateString('en', { month: 'short' })

// LeetCode rating after each contest, spaced by date.
export function RatingChart({ history, rating }) {
  const values = history.map(([, r]) => r)
  const low = Math.floor(Math.min(...values) / 100) * 100
  const high = Math.ceil(Math.max(...values) / 100) * 100
  const [first, last] = [history[0][0], history.at(-1)[0]]
  const x = (t) => BOX.left + ((t - first) / (last - first)) * (BOX.right - BOX.left)
  const y = (r) => BOX.bottom - ((r - low) / (high - low)) * (BOX.bottom - BOX.top)
  const points = history.map(([t, r]) => [x(t), y(r)])
  const line = points.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')
  const steps = Array.from({ length: (high - low) / 100 + 1 }, (_, i) => low + i * 100)
  const [endX, endY] = points.at(-1)
  return (
    <svg className="rating" viewBox={`0 0 ${W} ${H}`} role="img"
      aria-label={`LeetCode contest rating over ${history.length} contests, from ${values[0]} to ${rating}`}>
      {steps.map((s) => (
        <g key={s}><path className="grid" d={`M${BOX.left} ${y(s)}H${BOX.right}`} /><text x={BOX.left - 6} y={y(s) + 4} textAnchor="end">{s}</text></g>
      ))}
      <path className="area" d={`M${BOX.left} ${BOX.bottom}L${line}L${BOX.right} ${BOX.bottom}Z`} />
      <path className="line" d={`M${line}`} />
      {points.map(([px, py], i) => (
        <g className="point" key={history[i][0]}>
          <circle cx={px} cy={py} r="9" fill="transparent" /><circle className="mark" cx={px} cy={py} r="2.6" />
          <title>{`${new Date(history[i][0] * 1000).toLocaleDateString('en', { day: 'numeric', month: 'long' })}: ${history[i][1]}`}</title>
        </g>
      ))}
      <circle className="now" cx={endX} cy={endY} r="5" />
      <text className="value" x={endX + 6} y={endY - 11} textAnchor="end">{rating}</text>
      <text x={BOX.left} y={H - 6}>{month(first)}</text>
      <text x={BOX.right} y={H - 6} textAnchor="end">{month(last)}</text>
      <text x={(BOX.left + BOX.right) / 2} y={H - 6} textAnchor="middle">{history.length} contests</text>
    </svg>
  )
}

// Problems solved, split by site. The list next to it carries the names and numbers.
export function SolvedRing({ sites }) {
  const total = sites.reduce((sum, s) => sum + s.solved, 0)
  const round = 2 * Math.PI * 42
  let start = 0
  return (
    <svg className="ring" viewBox="0 0 108 108" role="img" aria-label={`${total} problems solved in total`}>
      {sites.map((s, i) => {
        const size = (s.solved / total) * round
        const from = start
        start += size
        return <circle key={s.name} className={`site-${i}`} cx="54" cy="54" r="42" transform="rotate(-90 54 54)"
          strokeDasharray={`${Math.max(1, size - 2)} ${round}`} strokeDashoffset={-from} />
      })}
      <text className="sum" x="54" y="58" textAnchor="middle">{total}</text>
      <text x="54" y="72" textAnchor="middle">solved</text>
    </svg>
  )
}

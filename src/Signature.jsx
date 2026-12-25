// A signature that writes itself. Each stroke is a list of points the pen passes through, [x, y], with y = 0 on the
// writing line and going up. To use your own, replace the points in STROKES. Everything else is worked out from them.
const letterA = (x) => [[x + 31, 35], [x + 16, 41], [x + 2, 24], [x + 7, 3], [x + 22, 7], [x + 35, 38], [x + 34, 10], [x + 41, 1], [x + 52, 12]]
const STROKES = [
  [[70, 90], [56, 110], [28, 104], [5, 70], [4, 32], [20, 6], [44, 6], [62, 28], [69, 54], [64, 12], [52, -26], [33, -33], [30, -16], [56, 2], [82, 16],
    ...letterA(84),
    [148, 38], [149, 3], [156, 25], [169, 40], [177, 28], [177, 8], [184, 1], [194, 12],
    ...letterA(195),
    [262, 50], [268, 84], [266, 40], [266, 10], [273, 1], [284, 14],
    [300, 60], [309, 100], [301, 108], [295, 84], [293, 40], [292, 3], [299, 26], [312, 40], [321, 28], [321, 9], [330, 1], [352, 12], [392, 40]],
  [[246, 62], [272, 67], [306, 76]],
  [[104, -24], [88, -34], [150, -38], [250, -30], [330, -16], [404, 8]],
]
const SLANT = 0.28
const NIB = (40 * Math.PI) / 180
const SPEED = 620 // units a second

const place = ([x, y]) => [x + y * SLANT + 14, 122 - y]
const mix = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)
const smooth = (points) => points.slice(1).flatMap((to, i) => {
  const [a, b, c, d] = [points[i - 1] || points[i], points[i], to, points[i + 2] || to]
  return Array.from({ length: 14 }, (_, k) => [mix(a[0], b[0], c[0], d[0], k / 14), mix(a[1], b[1], c[1], d[1], k / 14)])
}).concat([points.at(-1)])

// A nib is wide one way and thin the other, so the line swells and narrows as it changes direction.
const ink = (line) => {
  const widths = line.map((_, i) => {
    const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]]
    const ends = Math.min(1, (i + 3) / 12, (line.length - i + 2) / 16)
    return (0.75 + 1.9 * Math.abs(Math.sin(Math.atan2(b[1] - a[1], b[0] - a[0]) + NIB))) * ends
  })
  const sides = line.map(([x, y], i) => {
    const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]]
    const far = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const near = widths.slice(Math.max(0, i - 3), i + 4)
    const w = near.reduce((sum, n) => sum + n, 0) / near.length
    return [[x - ((b[1] - a[1]) / far) * w, y + ((b[0] - a[0]) / far) * w], [x + ((b[1] - a[1]) / far) * w, y - ((b[0] - a[0]) / far) * w]]
  })
  return `${path([...sides.map((s) => s[0]), ...sides.map((s) => s[1]).reverse()])}Z`
}
const path = (points) => `M${points.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}`

let clock = 0.5
const written = STROKES.map((points) => {
  const line = smooth(points.map(place))
  const length = line.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - line[i][0], p[1] - line[i][1]), 0)
  const stroke = { ink: ink(line), middle: path(line), delay: clock, time: length / SPEED }
  clock += stroke.time + 0.14
  return stroke
})

// The ink is always there. A thick line following the pen uncovers it. The page starts it, see .signature in styles.css.
export default function Signature() {
  return (
    <svg className="signature" viewBox="0 0 440 172" aria-hidden="true">
      {written.map((s, i) => (
        <g key={s.delay}>
          <mask id={`pen-${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width="440" height="172">
            <path d={s.middle} pathLength="1" style={{ '--delay': `${s.delay}s`, '--time': `${s.time}s` }} />
          </mask>
          <path d={s.ink} mask={`url(#pen-${i})`} />
        </g>
      ))}
    </svg>
  )
}

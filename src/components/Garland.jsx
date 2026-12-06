// A string of holiday lights hanging across the top of the page.
const SWAGS = 4
const SWAG_WIDTH = 160
const SAG = 16
const BULB_COLORS = ['var(--festive)', 'var(--gold)', 'var(--accent)', 'var(--frost)']

// Points along each sagging swag of wire (a quadratic curve from hook to hook).
const bulbs = Array.from({ length: SWAGS }, (_, swag) =>
  [0.2, 0.4, 0.6, 0.8].map((t) => ({
    x: swag * SWAG_WIDTH + t * SWAG_WIDTH,
    y: 3 + 2 * t * (1 - t) * SAG * 2,
  })),
).flat()

const wire = `M0 3 ${Array.from({ length: SWAGS }, (_, swag) => `Q${swag * SWAG_WIDTH + SWAG_WIDTH / 2} ${3 + SAG * 2} ${(swag + 1) * SWAG_WIDTH} 3`).join(' ')}`

export function Garland() {
  return (
    <svg className="garland" viewBox="0 0 640 34" aria-hidden="true">
      <path d={wire} fill="none" stroke="var(--line)" strokeWidth="1.2" />
      {bulbs.map(({ x, y }, index) => (
        <g key={index} className="garland-bulb" style={{ '--bulb': BULB_COLORS[index % BULB_COLORS.length], animationDelay: `${(index * 0.37) % 2.2}s` }}>
          <rect x={x - 1.6} y={y - 0.5} width="3.2" height="2.6" rx="0.6" fill="var(--muted)" />
          <ellipse cx={x} cy={y + 5.4} rx="2.8" ry="3.8" fill="var(--bulb)" />
        </g>
      ))}
    </svg>
  )
}

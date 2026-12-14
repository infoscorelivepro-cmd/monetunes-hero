import { motion, useReducedMotion } from 'framer-motion'
import { LogoMark } from './Logo'

type Node = { id: string; label: string; x: number; y: number; highlight?: boolean }

// Society names are rendered as text (not their trademarked logos).
const nodes: Node[] = [
  { id: 'prs', label: 'PRS', x: 50, y: 50 },
  { id: 'gema', label: 'GEMA', x: 50, y: 160 },
  { id: 'sacem', label: 'SACEM', x: 50, y: 270 },
  { id: 'ascap', label: 'ASCAP', x: 450, y: 50 },
  { id: 'jasrac', label: 'JASRAC', x: 450, y: 160 },
  { id: 'more', label: '200+', x: 450, y: 270, highlight: true },
]

const CENTER = { x: 250, y: 160 }
const NODE_R = 44
const HUB = 64 // half size of the central square

/** Point on the segment node -> hub, starting at the node's edge and ending at the hub's edge. */
function segment(n: Node) {
  const dx = CENTER.x - n.x
  const dy = CENTER.y - n.y
  const len = Math.hypot(dx, dy)
  const ux = dx / len
  const uy = dy / len
  // distance from the center of the hub to its edge along this direction
  const hubEdge = HUB / Math.max(Math.abs(ux), Math.abs(uy))
  return {
    x1: n.x + ux * NODE_R,
    y1: n.y + uy * NODE_R,
    x2: CENTER.x - ux * (hubEdge + 6),
    y2: CENTER.y - uy * (hubEdge + 6),
  }
}

export function RoyaltyNetwork() {
  const reduce = useReducedMotion()

  return (
    <svg
      viewBox="0 0 500 320"
      className="h-auto w-full"
      role="img"
      aria-label="Monetunes connects to over 200 collection societies such as PRS, GEMA, SACEM, ASCAP and JASRAC"
    >
      <defs>
        <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d51a36" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#d51a36" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* connection lines + flowing "royalty" pulses */}
      {nodes.map((n, i) => {
        const s = segment(n)
        return (
          <g key={n.id}>
            <motion.line
              {...s}
              stroke="#ffffff"
              strokeOpacity={0.14}
              strokeWidth={1.5}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.5 + i * 0.08, ease: 'easeOut' }}
            />
            {!reduce && (
              <motion.circle
                r={3}
                fill="#d51a36"
                initial={{ cx: s.x1, cy: s.y1, opacity: 0 }}
                animate={{ cx: [s.x1, s.x2], cy: [s.y1, s.y2], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 1.8,
                  delay: 1.3 + i * 0.35,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  ease: 'easeInOut',
                }}
              />
            )}
          </g>
        )
      })}

      {/* central hub */}
      {!reduce && (
        <motion.circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={110}
          fill="url(#hubGlow)"
          animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
        />
      )}
      <motion.g
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.3 }}
        style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
      >
        <rect
          x={CENTER.x - HUB - 7}
          y={CENTER.y - HUB - 7}
          width={(HUB + 7) * 2}
          height={(HUB + 7) * 2}
          rx={14}
          fill="none"
          stroke="#d51a36"
          strokeOpacity={0.35}
        />
        <rect
          x={CENTER.x - HUB}
          y={CENTER.y - HUB}
          width={HUB * 2}
          height={HUB * 2}
          rx={10}
          fill="#d51a36"
        />
        <foreignObject x={CENTER.x - 34} y={CENTER.y - 34} width={68} height={68}>
          <LogoMark className="h-full w-full text-white" />
        </foreignObject>
      </motion.g>

      {/* society nodes */}
      {nodes.map((n, i) => (
        <motion.g
          key={n.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 + i * 0.08, ease: 'easeOut' }}
          style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          whileHover={{ scale: 1.06 }}
        >
          <circle
            cx={n.x}
            cy={n.y}
            r={NODE_R}
            fill="#141414"
            stroke={n.highlight ? '#d51a36' : '#ffffff'}
            strokeOpacity={n.highlight ? 0.5 : 0.14}
          />
          <text
            x={n.x}
            y={n.y}
            textAnchor="middle"
            dominantBaseline="central"
            fill={n.highlight ? '#d51a36' : '#e5e5e5'}
            fontSize={n.highlight ? 20 : 13}
            fontWeight={n.highlight ? 700 : 600}
            letterSpacing={n.highlight ? -0.5 : 1}
          >
            {n.label}
          </text>
        </motion.g>
      ))}
    </svg>
  )
}

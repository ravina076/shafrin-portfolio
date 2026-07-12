import { motion } from 'framer-motion'

interface ThreadDividerProps {
  tone?: 'onDark' | 'onPaper'
  flip?: boolean
}

/**
 * Signature element: a stitched thread that "sews" itself across the seam
 * between sections when scrolled into view — a callback to the woven
 * shawl in Shafrin's portrait. Small tassel knots mark where the thread
 * catches, echoing the fringe in the photo.
 */
export default function ThreadDivider({ tone = 'onPaper', flip = false }: ThreadDividerProps) {
  const stroke = tone === 'onDark' ? '#c79a3d' : '#0e2b27'
  const knot = tone === 'onDark' ? '#d9584b' : '#d9584b'

  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        overflow: 'hidden',
        lineHeight: 0,
        transform: flip ? 'scaleY(-1)' : undefined,
      }}
    >
      <svg
        viewBox="0 0 1200 60"
        width="100%"
        height="48"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0,30 C150,5 300,55 450,30 C600,5 750,55 900,30 C1000,12 1100,42 1200,30"
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
          strokeDasharray="6 7"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.6 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        />
        {[150, 450, 750, 1050].map((cx, i) => (
          <motion.circle
            key={cx}
            cx={cx}
            cy={i % 2 === 0 ? 18 : 42}
            r="3"
            fill={knot}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 0.85 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4, delay: 0.6 + i * 0.15 }}
          />
        ))}
      </svg>
    </div>
  )
}

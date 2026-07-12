import { motion } from 'framer-motion'
import portrait from '../assets/shafrin-portrait.jpeg'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section
      id="top"
      style={{
        background: 'var(--ink-deep)',
        color: 'var(--text-on-dark)',
        paddingTop: 'clamp(7rem, 14vw, 9rem)',
        paddingBottom: 'clamp(3rem, 8vw, 5rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ambient stitched thread arcing behind the content */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 800"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18 }}
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.path
          d="M-100,650 C150,550 250,750 500,600 C750,450 850,700 1300,500"
          fill="none"
          stroke="#c79a3d"
          strokeWidth="2"
          strokeDasharray="4 10"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, ease: 'easeInOut' }}
        />
      </svg>

      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)',
          gap: 'clamp(2rem, 5vw, 4rem)',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="eyebrow"
            style={{ color: 'var(--gold)', marginBottom: '1.1rem' }}
          >
            CSE · Sardar Raja College of Engineering, Tenkasi
          </motion.p>
          <motion.h1
            variants={item}
            style={{
              fontSize: 'clamp(2.6rem, 6.5vw, 4.4rem)',
              lineHeight: 1.02,
              fontWeight: 450,
            }}
          >
            M. Shafrin
          </motion.h1>
          <motion.p
            variants={item}
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 450,
              fontSize: 'clamp(1.15rem, 2.6vw, 1.6rem)',
              color: 'var(--sage)',
              marginTop: '0.6rem',
            }}
          >
            building the web, one clean line at a time.
          </motion.p>
          <motion.p
            variants={item}
            style={{
              marginTop: '1.6rem',
              maxWidth: '46ch',
              color: 'var(--text-on-dark-muted)',
              fontSize: '1.02rem',
            }}
          >
            Third-year Computer Science &amp; Engineering student learning her way
            toward a career as a web developer — working across Python, HTML,
            CSS and JavaScript, with hands-on Full Stack MERN experience from a
            recent internship.
          </motion.p>
          <motion.div
            variants={item}
            style={{ display: 'flex', gap: '0.9rem', marginTop: '2.2rem', flexWrap: 'wrap' }}
          >
            <a
              href="#certification"
              style={{
                background: 'var(--gold)',
                color: 'var(--ink-deep)',
                padding: '0.75rem 1.5rem',
                borderRadius: '999px',
                fontWeight: 600,
                fontSize: '0.92rem',
              }}
            >
              View certification
            </a>
            <a
              href="#contact"
              style={{
                border: '1px solid rgba(243, 238, 225, 0.35)',
                color: 'var(--text-on-dark)',
                padding: '0.75rem 1.5rem',
                borderRadius: '999px',
                fontSize: '0.92rem',
              }}
            >
              Get in touch
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.3 }}
          style={{ position: 'relative', justifySelf: 'center' }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'relative',
              width: 'min(320px, 78vw)',
              aspectRatio: '4 / 5',
              borderRadius: '58% 42% 48% 52% / 55% 48% 52% 45%',
              overflow: 'hidden',
              border: '1px solid rgba(199, 154, 61, 0.5)',
              boxShadow: '0 30px 60px -20px rgba(0,0,0,0.55)',
            }}
          >
            <img
              src={portrait}
              alt="Portrait of M. Shafrin"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </motion.div>
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '-14px',
              borderRadius: '58% 42% 48% 52% / 55% 48% 52% 45%',
              border: '1.5px dashed rgba(217, 88, 75, 0.55)',
              pointerEvents: 'none',
            }}
          />
        </motion.div>
      </div>
    </section>
  )
}

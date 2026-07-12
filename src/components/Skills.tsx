import { motion } from 'framer-motion'

const skills = [
  { name: 'Python', note: 'Scripting & problem solving' },
  { name: 'HTML', note: 'Semantic structure' },
  { name: 'CSS', note: 'Layout & styling' },
  { name: 'JavaScript', note: 'Interactivity' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, y: 26, rotate: -1.5 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="section"
      style={{ background: 'var(--paper-2)' }}
    >
      <div className="container">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          className="eyebrow"
          style={{ color: 'var(--coral)', marginBottom: '0.9rem' }}
        >
          Toolkit
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 0.1 }}
          style={{ fontSize: 'clamp(1.9rem, 4vw, 2.6rem)', marginBottom: '2.5rem' }}
        >
          What she builds with
        </motion.h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '1.1rem',
          }}
        >
          {skills.map((s) => (
            <motion.div
              key={s.name}
              variants={item}
              whileHover={{ y: -6 }}
              style={{
                background: 'var(--paper)',
                border: '1px solid rgba(14, 43, 39, 0.14)',
                borderRadius: '16px',
                padding: '1.6rem',
                position: 'relative',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '0.9rem',
                  right: '1rem',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--gold)',
                }}
              />
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>{s.name}</p>
              <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                {s.note}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

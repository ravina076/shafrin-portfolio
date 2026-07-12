import { motion } from 'framer-motion'

const facts = [
  { label: 'College', value: 'Sardar Raja College of Engineering, Tenkasi' },
  { label: 'Year', value: '3rd Year, B.E. CSE' },
  { label: 'Focus', value: 'Web Development' },
  { label: 'Born', value: '25 September 2007' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.1fr)', gap: 'clamp(2rem, 5vw, 4rem)' }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="eyebrow" style={{ color: 'var(--coral)', marginBottom: '0.9rem' }}>
              About
            </p>
            <h2 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.6rem)', color: 'var(--text-on-paper)' }}>
              Still early in the craft, already building for real.
            </h2>
            <p style={{ marginTop: '1.3rem', color: 'var(--text-muted)', maxWidth: '52ch' }}>
              Shafrin is a third-year CSE student who spends her free time turning
              tutorials into her own projects. She's most comfortable in Python,
              HTML, CSS and JavaScript, and recently spent time inside a live MERN
              codebase during her internship — the kind of hands-on practice that
              sits alongside her coursework rather than replacing it.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1px',
              background: 'rgba(14, 43, 39, 0.12)',
              border: '1px solid rgba(14, 43, 39, 0.12)',
              borderRadius: '14px',
              overflow: 'hidden',
            }}
          >
            {facts.map((f) => (
              <div key={f.label} style={{ background: 'var(--paper-2)', padding: '1.4rem' }}>
                <p className="eyebrow" style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  {f.label}
                </p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>{f.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

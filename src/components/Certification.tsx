import { motion } from 'framer-motion'
import certificate from '../assets/certificate-mern.jpeg'

export default function Certification() {
  return (
    <section id="certification" className="section">
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 0.85fr) minmax(0, 1.15fr)',
            gap: 'clamp(2rem, 5vw, 4rem)',
            alignItems: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -30, rotate: -6 }}
            whileInView={{ opacity: 1, x: 0, rotate: -3 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            style={{
              background: 'var(--paper)',
              padding: '0.6rem',
              borderRadius: '10px',
              boxShadow: '0 24px 50px -20px rgba(14, 43, 39, 0.35)',
              border: '1px solid rgba(14, 43, 39, 0.1)',
              justifySelf: 'center',
              maxWidth: '340px',
            }}
          >
            <img
              src={certificate}
              alt="Certificate of Internship in Full Stack MERN Development, awarded to M. Shafrin by Intel Computers"
              style={{ borderRadius: '4px' }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          >
            <p className="eyebrow" style={{ color: 'var(--coral)', marginBottom: '0.9rem' }}>
              Certification
            </p>
            <h2 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.6rem)' }}>
              Full Stack MERN Development
            </h2>
            <p style={{ marginTop: '1.2rem', color: 'var(--text-muted)', maxWidth: '48ch' }}>
              Completed an internship in Full Stack MERN Development at Intel
              Computers, Tenkasi — first-hand practice building and connecting
              the pieces of a real web application, from front end to database.
            </p>
            <div
              style={{
                display: 'flex',
                gap: '2rem',
                marginTop: '1.8rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <p className="eyebrow" style={{ color: 'var(--text-muted)' }}>Issued by</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                  Intel Computers
                </p>
              </div>
              <div>
                <p className="eyebrow" style={{ color: 'var(--text-muted)' }}>Duration</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                  08 – 23 Dec 2025
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import ThreadDivider from './ThreadDivider'

const links = [
  { label: 'Email', value: 'shafrin818@gmail.com', href: 'mailto:shafrin818@gmail.com' },
  {
    label: 'LinkedIn',
    value: 'shafrin-m',
    href: 'https://www.linkedin.com/in/shafrin-m-689616357',
  },
  {
    label: 'Source',
    value: 'shafrin-portfolio repo',
    href: 'https://github.com/ravina076/shafrin-portfolio',
  },
]

export default function Contact() {
  return (
    <footer id="contact" style={{ background: 'var(--ink-deep)', color: 'var(--text-on-dark)' }}>
      <ThreadDivider tone="onDark" flip />
      <div className="container section" style={{ paddingTop: '2.5rem' }}>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          className="eyebrow"
          style={{ color: 'var(--gold)', marginBottom: '0.9rem' }}
        >
          Get in touch
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 0.1 }}
          style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.8rem)', maxWidth: '18ch' }}
        >
          Open to internships, projects and a good conversation about code.
        </motion.h2>

        <div
          style={{
            display: 'flex',
            gap: 'clamp(1.5rem, 5vw, 3rem)',
            marginTop: '2.5rem',
            flexWrap: 'wrap',
          }}
        >
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: 0.15 + i * 0.1 }}
              whileHover={{ y: -3 }}
            >
              <p className="eyebrow" style={{ color: 'var(--text-on-dark-muted)', marginBottom: '0.4rem' }}>
                {l.label}
              </p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--sage)' }}>
                {l.value}
              </p>
            </motion.a>
          ))}
        </div>

        <p
          className="eyebrow"
          style={{ marginTop: '4rem', color: 'var(--text-on-dark-muted)', opacity: 0.7 }}
        >
          © {new Date().getFullYear()} M. Shafrin · Built with React &amp; Framer Motion
        </p>
      </div>
    </footer>
  )
}

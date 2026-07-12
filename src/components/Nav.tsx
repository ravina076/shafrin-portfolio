import { motion } from 'framer-motion'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#certification', label: 'Certification' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backdropFilter: 'blur(10px)',
        background: 'rgba(14, 43, 39, 0.55)',
        borderBottom: '1px solid rgba(199, 154, 61, 0.2)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
        }}
      >
        <a
          href="#top"
          className="eyebrow"
          style={{ color: 'var(--text-on-dark)', letterSpacing: '0.1em' }}
        >
          M. SHAFRIN
        </a>
        <div style={{ display: 'flex', gap: 'clamp(0.9rem, 3vw, 1.8rem)' }}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="eyebrow"
              style={{ color: 'var(--text-on-dark-muted)', fontSize: '0.7rem' }}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  )
}

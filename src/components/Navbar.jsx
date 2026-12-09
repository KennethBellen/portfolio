import { useEffect, useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import styles from './Navbar.module.css'

const links = ['About', 'Skills', 'Projects', 'Contact']
const ids = links.map((l) => l.toLowerCase())
// tracked sections
const watched = ['top', ...ids]

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const active = useActiveSection(watched)
  const { scrollY } = useScroll()

  // hide on scroll
  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(current > previous && current > 160)
  })

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <motion.header
      className={styles.nav}
      animate={{ y: hidden && !open ? '-100%' : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className={`container ${styles.inner}`} aria-label="Main">
        <a href="#top" className={styles.logo} onClick={() => setOpen(false)}>
          {profile.avatar && (
            <img className={styles.avatar} src={profile.avatar} alt="" width="44" height="44" />
          )}
          {profile.name}
        </a>

        <ul id="nav-menu" className={`${styles.links} ${open ? styles.open : ''}`}>
          {links.map((label, i) => (
            <li key={label}>
              <a
                href={`#${ids[i]}`}
                className={active === ids[i] ? styles.current : undefined}
                aria-current={active === ids[i] ? 'true' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
                {active === ids[i] && (
                  <motion.span
                    layoutId="nav-underline"
                    className={styles.underline}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Use light theme' : 'Use dark theme'}
          >
            <motion.span
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
              style={{ display: 'grid' }}
            >
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </motion.span>
          </button>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.menuBtn}`}
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="nav-menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {/* menu backdrop */}
      <div
        className={`${styles.backdrop} ${open ? styles.backdropOpen : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
    </motion.header>
  )
}

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FiChevronDown, FiDownload } from 'react-icons/fi'
import Magnetic from './Magnetic'
import styles from './DownloadMenu.module.css'

// resume / cv menu
export default function DownloadMenu({ items, name }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const buttonRef = useRef(null)

  // close on outside click or escape
  useEffect(() => {
    if (!open) return

    function onPointerDown(e) {
      if (!wrapRef.current?.contains(e.target)) setOpen(false)
    }
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const fileBase = name.replace(/\s+/g, '-')

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <Magnetic>
        <button
          ref={buttonRef}
          type="button"
          className={`btn btn-primary ${styles.trigger}`}
          aria-expanded={open}
          aria-controls="download-menu"
          onClick={() => setOpen((v) => !v)}
        >
          Download resume / CV
          <FiChevronDown className={`${styles.chevron} ${open ? styles.flip : ''}`} aria-hidden="true" />
        </button>
      </Magnetic>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="download-menu"
            className={styles.menu}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {items.map(({ label, detail, file }) => (
              <li key={label}>
                <a
                  href={file}
                  download={`${fileBase}-${label}.pdf`}
                  className={styles.item}
                  onClick={() => setOpen(false)}
                >
                  <FiDownload className={styles.icon} aria-hidden="true" />
                  <span>
                    <span className={styles.label}>{label}</span>
                    <span className={styles.detail}>{detail}</span>
                  </span>
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

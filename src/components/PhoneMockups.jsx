import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import styles from './PhoneMockups.module.css'

// placeholder screen
function PlaceholderScreen({ variant }) {
  return (
    <div className={styles.placeholder} aria-hidden="true">
      <div className={styles.statusBar} />
      {variant === 0 ? (
        <>
          <div className={`${styles.bar} ${styles.wide}`} />
          <div className={styles.hero} />
          <div className={styles.stats}>
            <span />
            <span />
            <span />
          </div>
          <div className={styles.bar} />
          <div className={styles.bar} />
          <div className={`${styles.bar} ${styles.short}`} />
        </>
      ) : (
        <>
          <div className={`${styles.bar} ${styles.wide}`} />
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className={styles.row}>
              <span className={styles.avatar} />
              <span className={styles.lines}>
                <span />
                <span />
              </span>
            </div>
          ))}
        </>
      )}
      <div className={styles.nav}>
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

// phone frame
function Phone({ src, alt, variant }) {
  return (
    <div className={styles.phone}>
      <div className={styles.island} />
      <div className={styles.screen}>
        {src ? <img src={src} alt={alt} loading="lazy" /> : <PlaceholderScreen variant={variant} />}
      </div>
    </div>
  )
}

// two phones with parallax
export default function PhoneMockups({ screens = [], title }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const backY = useTransform(scrollYProgress, [0, 1], [30, -30])
  const frontY = useTransform(scrollYProgress, [0, 1], [-20, 40])

  const [first, second] = screens
  const hasShots = screens.length > 0

  return (
    <div ref={ref} className={styles.stage}>
      <motion.div className={styles.back} style={reduce ? undefined : { y: backY }}>
        <Phone src={second} alt={`${title} screen 2`} variant={1} />
      </motion.div>
      <motion.div className={styles.front} style={reduce ? undefined : { y: frontY }}>
        <Phone src={first} alt={`${title} screen 1`} variant={0} />
      </motion.div>
      {!hasShots && <span className={styles.note}>screenshots coming soon</span>}
    </div>
  )
}

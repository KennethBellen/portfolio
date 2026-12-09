import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { profile } from '../data/profile'
import { useMediaQuery } from '../hooks/useMediaQuery'
import DownloadMenu from './DownloadMenu'
import Magnetic from './Magnetic'
import { RevealText } from './Reveal'
import styles from './Hero.module.css'

const ease = [0.22, 1, 0.36, 1]

// load animation
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
})

export default function Hero() {
  const { name, role, intro, photo, downloads } = profile
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const small = useMediaQuery('(max-width: 760px)')
  const still = reduce || small

  // parallax (desktop only)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  // photo tilt
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 15 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 15 })

  function onPhotoMove(e) {
    if (reduce || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function onPhotoLeave() {
    mx.set(0)
    my.set(0)
  }

  const initials = name
    .replace(/[[\]]/g, '')
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)

  return (
    <section id="top" ref={ref} className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <motion.div style={still ? undefined : { y: textY, opacity: fade }}>
          <motion.p className={styles.status} {...fadeUp(0.1)}>
            <span className={styles.dot} aria-hidden="true" />
            Available for OJT
          </motion.p>

          <h1 className={styles.name} aria-label={`Hi, I'm ${name}. ${role}.`}>
            {/* greeting + name: one line on desktop, two on phones */}
            <span className={styles.greetLine}>
              <RevealText as="span" text="Hi, I'm" className={styles.greet} onMount delay={0.2} />{' '}
              <RevealText as="span" text={`${name}.`} className={styles.who} onMount delay={0.32} />
            </span>
            <RevealText as="span" text={`${role}.`} className={styles.role} onMount delay={0.45} />
          </h1>

          <motion.p className={styles.intro} {...fadeUp(0.7)}>
            {intro}
          </motion.p>

          <motion.div className={styles.buttons} {...fadeUp(0.85)}>
            <DownloadMenu items={downloads} name={name} />
            <Magnetic>
              <a href="#contact" className="btn">
                Get in touch
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.photoWrap}
          style={still ? undefined : { y: photoY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
        >
          <motion.div
            className={styles.photo}
            style={{ rotateX, rotateY, transformPerspective: 800 }}
            onPointerMove={onPhotoMove}
            onPointerLeave={onPhotoLeave}
          >
            {photo ? (
              <img src={photo} alt={`Photo of ${name}`} />
            ) : (
              <span className={styles.initials} aria-hidden="true">
                {initials}
              </span>
            )}
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        style={reduce ? undefined : { opacity: fade }}
      >
        <span>Scroll</span>
        <span className={styles.scrollLine} aria-hidden="true" />
      </motion.a>
    </section>
  )
}

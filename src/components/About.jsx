import { motion } from 'motion/react'
import { profile } from '../data/profile'
import { Reveal, RevealText } from './Reveal'
import styles from './About.module.css'

// **bold** text
function withBold(text) {
  return text.split('**').map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))
}

export default function About() {
  const { bio, ojt } = profile

  const details = [
    ['School', ojt.school],
    ['Course', ojt.course],
    ['Required hours', ojt.hours],
    ['Setup', ojt.setup],
  ]

  return (
    <section id="about" className="section">
      <div className="container">
        <RevealText text="About" className="section-title" />

        <div className={styles.grid}>
          <div className={styles.bio}>
            {bio.map((paragraph, i) => (
              <Reveal key={i} as="p" delay={i * 0.1}>
                {withBold(paragraph)}
              </Reveal>
            ))}
          </div>

          <Reveal className={styles.ojt} delay={0.15}>
            <h3 className={styles.ojtTitle}>OJT details</h3>
            <motion.dl
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.08, delayChildren: 0.35 }}
            >
              {details.map(([label, value]) => (
                <motion.div
                  key={label}
                  className={styles.row}
                  variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}
                  transition={{ duration: 0.5 }}
                >
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </motion.div>
              ))}
            </motion.dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

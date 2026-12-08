import { motion } from 'motion/react'
import { learning, skillGroups } from '../data/skills'
import { Reveal, RevealText } from './Reveal'
import styles from './Skills.module.css'

const tileIn = {
  hidden: { opacity: 0, y: 16, scale: 0.92 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

// logo tile
function SkillTile({ name, icon: Icon, color }) {
  return (
    <motion.li className={styles.tile} variants={tileIn} style={{ '--brand': color }}>
      <Icon className={styles.icon} aria-hidden="true" />
      <span className={styles.name}>{name}</span>
    </motion.li>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <RevealText text="Skills" className="section-title" />

        <div className={styles.groups}>
          {skillGroups.map((group) => (
            <div key={group.title} className={styles.group}>
              <Reveal as="h3" className={styles.groupTitle} y={12}>
                {group.title}
              </Reveal>
              <motion.ul
                className={styles.tiles}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                transition={{ staggerChildren: 0.06, delayChildren: 0.1 }}
              >
                {group.skills.map((skill) => (
                  <SkillTile key={skill.name} {...skill} />
                ))}
              </motion.ul>
            </div>
          ))}

          {learning.length > 0 && (
            <div className={styles.group}>
              <Reveal as="h3" className={styles.groupTitle} y={12}>
                Currently learning
              </Reveal>
              <motion.ul
                className={styles.tiles}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                transition={{ staggerChildren: 0.06, delayChildren: 0.1 }}
              >
                {learning.map((skill) => (
                  <SkillTile key={skill.name} {...skill} />
                ))}
              </motion.ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

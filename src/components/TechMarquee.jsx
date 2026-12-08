import { allSkills } from '../data/skills'
import styles from './TechMarquee.module.css'

// scrolling logo strip
export default function TechMarquee() {
  // two copies so the loop is seamless
  const items = [...allSkills, ...allSkills]

  return (
    <div className={styles.band}>
      <ul className={styles.track}>
        {items.map(({ name, icon: Icon, color }, i) => (
          <li
            key={`${name}-${i}`}
            className={styles.item}
            style={{ '--brand': color }}
            aria-hidden={i >= allSkills.length ? 'true' : undefined}
          >
            <Icon className={styles.icon} aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}

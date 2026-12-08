import PhoneMockups from './PhoneMockups'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project }) {
  const {
    title,
    label,
    year,
    role,
    summary,
    problem,
    built,
    challenge,
    stack,
    icon,
    image,
    screens = [],
    live,
    repo,
  } = project

  // spotlight position
  function onPointerMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <article
      className={`${styles.card} ${image ? '' : styles.split}`}
      onPointerMove={onPointerMove}
    >
      {image && (
        <div className={styles.imageWrap}>
          <img className={styles.image} src={image} alt={`Screenshot of ${title}`} />
        </div>
      )}

      {/* mobile app: phones beside the text */}
      {!image && (
        <div className={styles.phones}>
          <PhoneMockups screens={screens} title={title} />
        </div>
      )}

      <div className={styles.body}>
        {/* header */}
        <div className={styles.head}>
          {icon && <img className={styles.appIcon} src={icon} alt="" width="64" height="64" />}
          <div>
            <p className={styles.meta}>
              {label} · {year} · {role}
            </p>
            <h3 className={styles.title}>{title}</h3>
          </div>
        </div>
        <p className={styles.summary}>{summary}</p>

        <div className={styles.details}>
          {problem && (
            <div>
              <h4>The problem</h4>
              <p>{problem}</p>
            </div>
          )}

          {built.length > 0 && (
            <div className={styles.built}>
              <h4>What I built</h4>
              <ul>
                {built.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {challenge && (
            <div>
              <h4>Hardest part</h4>
              <p>{challenge}</p>
            </div>
          )}
        </div>

        <div className={styles.footer}>
          <p className={styles.stack}>{stack.join(' / ')}</p>
          <p className={styles.links}>
            {live && (
              <a href={live} target="_blank" rel="noreferrer">
                Live site ↗
              </a>
            )}
            {repo && (
              <a href={repo} target="_blank" rel="noreferrer">
                Code ↗
              </a>
            )}
          </p>
        </div>
      </div>
    </article>
  )
}

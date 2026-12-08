import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import { Reveal, RevealText } from './Reveal'
import styles from './Projects.module.css'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <RevealText text="Projects" className="section-title" />

        <div className={styles.list}>
          {projects.map((project) => (
            <Reveal key={project.title} y={48}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

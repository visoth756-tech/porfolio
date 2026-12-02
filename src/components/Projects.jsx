import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'
import { projects } from '../data.js'

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <SectionHeading eyebrow="Selected work" title="Projects" />
        <div className="grid projects-grid">
          {projects.map((project, i) => (
            <Reveal key={project.title} className="card project-card" delay={i * 80}>
              <span className="icon-badge">
                <Icon name={project.icon} size={24} />
              </span>
              <h3 className="card-title">{project.title}</h3>
              <p>{project.description}</p>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  -- Visit Website --
                </a>
              )}

              <ul className="chips">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

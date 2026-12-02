import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'
import { experiences } from '../data.js'

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <SectionHeading eyebrow="Where I've worked" title="Experience" />
        <ol className="timeline">
          {experiences.map((item, i) => (
            <Reveal as="li" key={`${item.role}-${item.company}`} className="timeline-item" delay={i * 80}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="card experience-card">
                <div className="experience-header">
                  <div className="experience-title-wrap">
                    <span className="icon-badge">
                      <Icon name="briefcase" size={24} />
                    </span>
                    <div>
                      <h3 className="card-title">{item.role}</h3>
                      <p className="experience-company">{item.company}</p>
                    </div>
                  </div>
                  <span className="experience-badge">{item.type}</span>
                </div>
                <ul className="experience-list">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul className="chips">
                  {item.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

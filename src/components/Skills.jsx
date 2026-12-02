import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { techStack } from '../data.js'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading eyebrow="Tools I use" title="Tech Stack" />
        <div className="grid skills-grid">
          {techStack.map((group, i) => (
            <Reveal key={group.group} className="card" delay={i * 70}>
              <h3 className="card-title">{group.group}</h3>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

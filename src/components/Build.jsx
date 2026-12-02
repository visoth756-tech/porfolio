import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'
import { whatIBuild } from '../data.js'

export default function Build() {
  return (
    <section id="build" className="section">
      <div className="container">
        <SectionHeading eyebrow="What I do" title="What I Build" />
        <div className="grid build-grid">
          {whatIBuild.map((item, i) => (
            <Reveal key={item.title} className="card build-card" delay={(i % 3) * 80}>
              <span className="icon-badge">
                <Icon name={item.icon} size={24} />
              </span>
              <h3 className="card-title">{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

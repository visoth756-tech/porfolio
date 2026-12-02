import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { learning } from '../data.js'

export default function Learning() {
  return (
    <section id="learning" className="section section-alt">
      <div className="container">
        <SectionHeading eyebrow="Always improving" title="Currently Learning" />
        <ol className="timeline">
          {learning.map((item, i) => (
            <Reveal as="li" key={item.title} className="timeline-item" delay={i * 80}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="card">
                <h3 className="card-title">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

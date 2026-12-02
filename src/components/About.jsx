import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { aboutParagraphs, aboutGoal, aboutFacts } from '../data.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading eyebrow="Who I am" title="About Me" />
        <div className="about-grid">
          <Reveal className="about-text">
            {aboutParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <blockquote className="goal">{aboutGoal}</blockquote>
          </Reveal>
          <div className="facts">
            {aboutFacts.map((f, i) => (
              <Reveal key={f.label} className="card fact" delay={i * 80}>
                <span className="fact-label">{f.label}</span>
                <span className="fact-value">{f.value}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

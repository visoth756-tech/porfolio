import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'
import { socials } from '../data.js'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading eyebrow="Get in touch" title="Let's Connect" />
        <Reveal as="p" className="contact-lead">
          I am open to learning, collaborating with other developers, and taking on new challenges. Send me a message on any of these channels.
        </Reveal>
        <div className="grid contact-grid">
          {socials.map((s, i) => (
            <Reveal
              as="a"
              key={s.name}
              href={s.href}
              className="card contact-card"
              delay={i * 70}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer noopener"
            >
              <span className="icon-badge">
                <Icon name={s.icon} size={24} />
              </span>
              <span className="contact-meta">
                <span className="contact-name">{s.name}</span>
                <span className="contact-label">{s.label}</span>
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

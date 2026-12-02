import { useState } from 'react'
import Icon from './Icon.jsx'
import { profile, roles, socials } from '../data.js'
import { useTypewriter } from '../hooks/useTypewriter.js'

const photoSrc = `${import.meta.env.BASE_URL}profile.jpg`

export default function Hero() {
  const role = useTypewriter(roles)
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section id="home" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">{profile.education} &middot; {profile.location}</span>
          <h1>
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="hero-role" aria-label={roles.join(', ')}>
            <span aria-hidden="true">
              {role}
              <span className="caret" />
            </span>
          </p>
          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-cta">
            <a href="#contact" className="btn btn-primary">
              Contact me <Icon name="arrow" size={18} />
            </a>
            <a
              href={socials[0].href}
              className="btn btn-ghost"
              target="_blank"
              rel="noreferrer noopener"
            >
              <Icon name="github" size={18} /> GitHub
            </a>
          </div>

          <ul className="social-row" aria-label="Social links">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  aria-label={s.name}
                  title={s.name}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer noopener"
                >
                  <Icon name={s.icon} size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-photo">
          <div className="photo-ring">
            {photoFailed ? (
              <div className="photo-fallback" role="img" aria-label={profile.name}>
                {profile.initials}
              </div>
            ) : (
              <img
                src={photoSrc}
                alt={`Portrait of ${profile.name}`}
                width="400"
                height="400"
                onError={() => setPhotoFailed(true)}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

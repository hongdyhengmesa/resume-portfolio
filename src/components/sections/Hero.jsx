import { personal, stats } from '../../data/portfolio'
import './Hero.css'

const focusAreas = [
  { label: 'Backend', value: 'NestJS · Spring Boot · Express' },
  { label: 'Frontend', value: 'Vue.js · Pinia · Tailwind CSS' },
  { label: 'Databases', value: 'PostgreSQL · MySQL' },
  { label: 'Workflow', value: 'REST APIs · Docker · Scrum' },
]

function Hero() {
  const initials = personal.name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')

  return (
    <section className="hero" id="home">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>{personal.availability}</span>
          </div>

          <p className="hero-greeting">{personal.greeting}</p>
          <h1 className="hero-title">
            <span className="hero-title-name">{personal.name}</span>
            <span className="hero-title-role">{personal.role}</span>
          </h1>
          <p className="hero-tagline">{personal.tagline}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Explore projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              className="btn btn-outline"
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="hero-meta">
            <div className="hero-socials">
              {personal.socials.github && (
                <a className="social-link" href={personal.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.566 2.341 1.114 2.91.852.091-.662.35-1.114.636-1.37-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.03-2.754-.103-.26-.447-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.678.944.678 1.903 0 1.374-.012 2.482-.012 2.82 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
                  </svg>
                </a>
              )}
              {personal.socials.linkedin && (
                <a className="social-link" href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 20.45h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.354V9h3.414v1.561h.046c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.284ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM3.56 20.45h3.556V9H3.56v11.45ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
                  </svg>
                </a>
              )}
              <a className="social-link" href={`mailto:${personal.email}`} aria-label="Email">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 6h16v12H4V6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <div className="hero-meta-divider" aria-hidden="true" />
            <p className="hero-meta-location">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="12" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.7" />
              </svg>
              {personal.location}
            </p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-header">
              <div className="hero-card-identity">
                <div className="hero-avatar" aria-hidden="true">
                  <span>{initials}</span>
                </div>
                <div>
                  <p className="hero-card-name">{personal.name}</p>
                  <p className="hero-card-role">{personal.shortRole}</p>
                </div>
              </div>
              <span className="hero-card-badge">
                <span className="status-dot" aria-hidden="true" />
                ITC · Year 5
              </span>
            </div>

            <div className="hero-card-matrix">
              {focusAreas.map((item) => (
                <div className="hero-matrix-item" key={item.label}>
                  <span className="hero-matrix-label">{item.label}</span>
                  <span className="hero-matrix-value">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="hero-card-stats">
              {stats.map((stat) => (
                <div className="hero-stat" key={stat.label}>
                  <span className="hero-stat-value">{stat.value}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

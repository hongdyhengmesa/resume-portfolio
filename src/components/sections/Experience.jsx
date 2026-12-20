import { experiences } from '../../data/portfolio'
import './Experience.css'

function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Experience</span>
          <h2 className="section-title">Where I&apos;ve worked</h2>
          <p className="section-description">
            Hands-on experience from an internship and team-based academic projects.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((item, index) => (
            <article className="experience-item" key={`${item.company}-${item.role}-${index}`}>
              <div className="experience-marker" aria-hidden="true">
                <span className="experience-dot" />
                {index !== experiences.length - 1 && <span className="experience-line" />}
              </div>

              <div className="experience-content">
                <div className="experience-heading">
                  <h3 className="experience-role">{item.role}</h3>
                  <span className="experience-chip">{item.period}</span>
                </div>
                <p className="experience-company">{item.company}</p>
                <p className="experience-description">{item.description}</p>
                <ul className="experience-tags">
                  {item.tags.map((tag) => (
                    <li className="tag" key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
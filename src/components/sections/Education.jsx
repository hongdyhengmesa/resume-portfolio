import { education, languages } from '../../data/portfolio'
import './Education.css'

const levelProgress = {
  Native: '100%',
  Good: '82%',
}

function Education() {
  return (
    <section className="section education" id="education">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Education</span>
          <h2 className="section-title">Where I&apos;m learning</h2>
          <p className="section-description">
            My academic path and language background.
          </p>
        </div>

        <div className="education-grid">
          <div className="education-list">
            {education.map((item) => (
              <article className="education-item" key={item.school}>
                <div className="education-icon" aria-hidden="true">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
                    <path d="M12 4 2 9l10 5 10-5-10-5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                    <path d="M6 11.5V17c0 1.2 2.7 2.5 6 2.5s6-1.3 6-2.5v-5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="education-content">
                  <div className="education-heading">
                    <h3 className="education-school">{item.school}</h3>
                    <span className="education-detail">{item.detail}</span>
                  </div>
                  <p className="education-degree">{item.degree}</p>
                  <p className="education-description">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <aside className="education-side">
            <span className="education-side-label">Languages</span>
            <ul className="education-language-list">
              {languages.map((language) => (
                <li className="education-language" key={language.name}>
                  <div className="education-language-row">
                    <span className="education-language-name">{language.name}</span>
                    <span className="education-language-level">{language.level}</span>
                  </div>
                  <div className="education-language-track" aria-hidden="true">
                    <span
                      className="education-language-fill"
                      style={{ width: levelProgress[language.level] || '75%' }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="education-side-note">
              I work comfortably in English and Khmer across academic, team, and project settings.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Education

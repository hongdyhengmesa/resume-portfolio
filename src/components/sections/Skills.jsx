import { skillGroups } from '../../data/portfolio'
import './Skills.css'

const groupIcons = {
  Languages: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m8 9-4 3 4 3m8-6 4 3-4 3M13.5 5l-3 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Frameworks: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3 3 7.5 12 12l9-4.5L12 3ZM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Databases: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="8" ry="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  Tools: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14.7 6.3a4 4 0 0 0 5 5l-9.2 9.2a2.1 2.1 0 0 1-3-3l9.2-9.2a4 4 0 0 0-2-2Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-header section-header-center">
          <span className="section-label">Skills</span>
          <h2 className="section-title">Tools I work with</h2>
          <p className="section-description">
            A practical stack for building full-stack products — from database design to the user interface.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <div className="skill-group-top">
                <div className="skill-group-heading">
                  <span className="skill-group-icon" aria-hidden="true">
                    {groupIcons[group.title] || groupIcons.Tools}
                  </span>
                  <h3 className="skill-group-title">{group.title}</h3>
                </div>
                <span className="skill-group-count">
                  {String(group.items.length).padStart(2, '0')}
                </span>
              </div>
              <ul className="skill-items">
                {group.items.map((item) => (
                  <li className="skill-item" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

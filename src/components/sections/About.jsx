import { personal } from '../../data/portfolio'
import './About.css'

const principles = [
  {
    number: '01',
    title: 'Clean & reliable APIs',
    description: 'Structuring backend services, validation, and database schemas so endpoints stay predictable and easy to extend.',
  },
  {
    number: '02',
    title: 'Thoughtful interfaces',
    description: 'Building clear, responsive user flows that feel fast, intuitive, and accessible on both desktop and mobile.',
  },
  {
    number: '03',
    title: 'Maintainable craft',
    description: 'Writing readable code and collaborating smoothly in Agile teams so software remains dependable well beyond launch.',
  },
]

function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-label">About</span>
          <h2 className="section-title">Engineering student, full-stack builder</h2>
          <p className="section-description">
            A quick look at my background, how I work, and the principles I bring to every project.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-text">
            {personal.about.map((paragraph, index) => (
              <p key={index} className="about-paragraph">
                {paragraph}
              </p>
            ))}

            <div className="about-details">
              <div className="about-detail">
                <span className="about-detail-label">Name</span>
                <span className="about-detail-value">{personal.name}</span>
              </div>
              <div className="about-detail">
                <span className="about-detail-label">Location</span>
                <span className="about-detail-value">{personal.location}</span>
              </div>
              <div className="about-detail">
                <span className="about-detail-label">Focus</span>
                <span className="about-detail-value">{personal.role}</span>
              </div>
              <div className="about-detail">
                <span className="about-detail-label">Email</span>
                <a className="about-detail-value about-detail-link" href={`mailto:${personal.email}`}>
                  {personal.email}
                </a>
              </div>
              <div className="about-detail">
                <span className="about-detail-label">Phone</span>
                <a className="about-detail-value about-detail-link" href={`tel:${personal.phone.replace(/\s/g, '')}`}>
                  {personal.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="about-principles">
            <div className="about-principles-header">
              <span className="about-principles-kicker">What I care about</span>
            </div>
            <div className="about-principles-list">
              {principles.map((item) => (
                <article className="principle-card" key={item.number}>
                  <span className="principle-number">{item.number}</span>
                  <div>
                    <h3 className="principle-title">{item.title}</h3>
                    <p className="principle-text">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

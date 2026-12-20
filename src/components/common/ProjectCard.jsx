import './ProjectCard.css'

function isRealLink(url) {
  return typeof url === 'string' && /^(https?:)?\/\//.test(url)
}

function ProjectCard({ project, spotlight = false }) {
  const hasLive = isRealLink(project.live)
  const hasSource = isRealLink(project.source)

  return (
    <article
      className={`project-card project-card-${project.accent || 'blue'} ${
        spotlight ? 'project-card-spotlight' : ''
      }`}
    >
      <div className="project-media" aria-hidden="true">
        <div className="project-preview">
          <div className="project-preview-top">
            <span className="project-preview-dot" />
            <span className="project-preview-dot" />
            <span className="project-preview-dot" />
            <span className="project-preview-label">{project.stack[0]}</span>
          </div>
          <div className="project-preview-body">
            <span className="project-preview-initials">{project.initials}</span>
            <span className="project-preview-bars">
              <span />
              <span />
              <span />
            </span>
          </div>
        </div>
        {project.featured && <span className="project-featured">Featured</span>}
      </div>

      <div className="project-body">
        <div className="project-body-top">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-description">{project.description}</p>
        </div>

        <ul className="project-tags">
          {project.stack.map((tag) => (
            <li className="tag" key={tag}>
              {tag}
            </li>
          ))}
        </ul>

        {(hasLive || hasSource) && (
          <div className="project-links">
            {hasLive && (
              <a className="project-link" href={project.live} target="_blank" rel="noopener noreferrer">
                <span>Live demo</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
            {hasSource && (
              <a className="project-link project-link-source" href={project.source} target="_blank" rel="noopener noreferrer">
                <span>View source</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default ProjectCard

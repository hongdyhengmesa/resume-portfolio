import { useState } from 'react'
import { projects } from '../../data/portfolio'
import ProjectCard from '../common/ProjectCard'
import './Projects.css'

function Projects() {
  const [filter, setFilter] = useState('all')

  const featuredCount = projects.filter((p) => p.featured).length
  const visibleProjects =
    filter === 'featured' ? projects.filter((p) => p.featured) : projects

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-header projects-header">
          <div>
            <span className="section-label">Projects</span>
            <h2 className="section-title">Things I&apos;ve built</h2>
            <p className="section-description">
              Academic and internship projects that show how I approach full-stack development, APIs, and teamwork.
            </p>
          </div>

          <div className="projects-filter" role="tablist" aria-label="Filter projects">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`projects-filter-btn ${filter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
              <span className="projects-filter-count">{projects.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'featured'}
              className={`projects-filter-btn ${filter === 'featured' ? 'is-active' : ''}`}
              onClick={() => setFilter('featured')}
            >
              Featured
              <span className="projects-filter-count">{featuredCount}</span>
            </button>
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              spotlight={index === 0 && visibleProjects.length % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

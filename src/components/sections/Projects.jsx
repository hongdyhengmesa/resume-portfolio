import { useState } from 'react'
import { projects } from '../../data/portfolio'
import ProjectCard from '../common/ProjectCard'
import Reveal from '../common/Reveal'

function Projects() {
  const [filter, setFilter] = useState('all')

  const featuredCount = projects.filter((p) => p.featured).length
  const visibleProjects =
    filter === 'featured' ? projects.filter((p) => p.featured) : projects

  return (
    <section className="section border-b border-line-soft bg-bg" id="projects">
      <div className="page-container">
        <Reveal>
          <div className="section-header flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="section-label">Projects</span>
              <h2 className="section-title">Selected work</h2>
              <p className="section-description">
                Academic and internship projects focused on clean architecture, REST APIs, and dependable user experiences.
              </p>
            </div>

            <div
              className="inline-flex items-center gap-1 rounded-full border border-line bg-white p-1 shadow-xs"
              role="tablist"
              aria-label="Filter projects"
            >
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${
                  filter === 'all'
                    ? 'bg-ink text-white shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
                onClick={() => setFilter('all')}
              >
                All
                <span
                  className={`rounded-full px-1.5 py-px text-[11px] font-bold tabular-nums ${
                    filter === 'all'
                      ? 'bg-white/20 text-white'
                      : 'bg-subtle text-ink-soft'
                  }`}
                >
                  {projects.length}
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'featured'}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${
                  filter === 'featured'
                    ? 'bg-ink text-white shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
                onClick={() => setFilter('featured')}
              >
                Featured
                <span
                  className={`rounded-full px-1.5 py-px text-[11px] font-bold tabular-nums ${
                    filter === 'featured'
                      ? 'bg-white/20 text-white'
                      : 'bg-subtle text-ink-soft'
                  }`}
                >
                  {featuredCount}
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-6 max-[820px]:grid-cols-1">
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

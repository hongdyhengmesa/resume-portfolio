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
          <div className="section-header flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end lg:gap-6">
            <div>
              <span className="section-label">Projects</span>
              <h2 className="section-title">Selected work</h2>
              <p className="section-description">
                Academic and internship projects focused on clean architecture, REST APIs, and dependable user experiences.
              </p>
            </div>

            <div
              className="inline-flex w-full shrink-0 items-center gap-1 rounded-full border border-line bg-elevated p-1 shadow-xs sm:w-auto"
              role="tablist"
              aria-label="Filter projects"
            >
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-2 py-1.5 sm:px-4 text-sm font-semibold transition-all duration-200 sm:flex-initial ${
                  filter === 'all'
                    ? 'bg-ink text-white shadow-xs dark:bg-white dark:text-slate-950'
                    : 'text-ink-muted hover:text-ink'
                }`}
                onClick={() => setFilter('all')}
              >
                All
                <span
                  className={`rounded-full px-1.5 py-px text-[11px] font-bold tabular-nums ${
                    filter === 'all'
                      ? 'bg-white/20 text-white dark:bg-slate-950/15 dark:text-slate-950'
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
                className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-2 py-1.5 sm:px-4 text-sm font-semibold transition-all duration-200 sm:flex-initial ${
                  filter === 'featured'
                    ? 'bg-ink text-white shadow-xs dark:bg-white dark:text-slate-950'
                    : 'text-ink-muted hover:text-ink'
                }`}
                onClick={() => setFilter('featured')}
              >
                Featured
                <span
                  className={`rounded-full px-1.5 py-px text-[11px] font-bold tabular-nums ${
                    filter === 'featured'
                      ? 'bg-white/20 text-white dark:bg-slate-950/15 dark:text-slate-950'
                      : 'bg-subtle text-ink-soft'
                  }`}
                >
                  {featuredCount}
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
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

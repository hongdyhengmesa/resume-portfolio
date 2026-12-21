const accentThemes = {
  violet: {
    bg: 'from-[#f5f3ff] via-[#faf8ff] to-[#ede9fe]',
    ring: 'ring-violet-200/80',
    badge: 'text-violet-700 bg-violet-50 border-violet-200/70',
    monogram: 'from-violet-600 to-indigo-600',
    glow: 'bg-violet-400/18',
  },
  blue: {
    bg: 'from-[#eff6ff] via-[#f7fbff] to-[#dbeafe]',
    ring: 'ring-blue-200/80',
    badge: 'text-blue-700 bg-blue-50 border-blue-200/70',
    monogram: 'from-blue-600 to-sky-500',
    glow: 'bg-blue-400/18',
  },
  emerald: {
    bg: 'from-[#ecfdf5] via-[#f6fefb] to-[#d1fae5]',
    ring: 'ring-emerald-200/80',
    badge: 'text-emerald-700 bg-emerald-50 border-emerald-200/70',
    monogram: 'from-emerald-600 to-teal-500',
    glow: 'bg-emerald-400/18',
  },
  amber: {
    bg: 'from-[#fffbeb] via-[#fffdf5] to-[#fef3c7]',
    ring: 'ring-amber-200/80',
    badge: 'text-amber-700 bg-amber-50 border-amber-200/70',
    monogram: 'from-amber-500 to-orange-500',
    glow: 'bg-amber-400/18',
  },
  rose: {
    bg: 'from-[#fff1f2] via-[#fff8f9] to-[#ffe4e6]',
    ring: 'ring-rose-200/80',
    badge: 'text-rose-700 bg-rose-50 border-rose-200/70',
    monogram: 'from-rose-500 to-pink-600',
    glow: 'bg-rose-400/18',
  },
}

function isRealLink(url) {
  return typeof url === 'string' && /^(https?:)?\/\//.test(url)
}

function ProjectCard({ project, spotlight = false }) {
  const hasLive = isRealLink(project.live)
  const hasSource = isRealLink(project.source)
  const theme = accentThemes[project.accent] || accentThemes.blue

  const cardLayout = spotlight
    ? 'col-span-2 grid grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] max-[820px]:col-auto max-[820px]:flex max-[820px]:flex-col'
    : 'flex flex-col'

  const mediaLayout = spotlight
    ? 'min-h-[300px] border-r border-line-soft max-[820px]:aspect-[16/10] max-[820px]:min-h-0 max-[820px]:border-r-0 max-[820px]:border-b'
    : 'aspect-[16/10] border-b border-line-soft'

  const bodyLayout = spotlight
    ? 'justify-center px-9 py-9 max-[820px]:p-6'
    : 'p-6'

  return (
    <article
      className={`group overflow-hidden rounded-[24px] border border-line/85 bg-white shadow-xs transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-line-strong hover:shadow-card ${cardLayout}`}
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-linear-to-br p-7 ${theme.bg} ${mediaLayout}`}
        aria-hidden="true"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[length:20px_20px] opacity-60" />
        <div
          className={`pointer-events-none absolute size-44 rounded-full blur-3xl transition-transform duration-500 ease-smooth group-hover:scale-125 ${theme.glow}`}
        />

        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="rounded-full border border-white/80 bg-white/85 px-3 py-1 text-[11px] font-bold tracking-[0.06em] text-ink-muted uppercase shadow-xs backdrop-blur-md">
            {project.stack[0]}
          </span>
        </div>

        {project.featured && (
          <span className="absolute top-4 right-4 rounded-full bg-ink px-3 py-1 text-[11px] font-bold tracking-[0.07em] text-white uppercase shadow-xs">
            Featured
          </span>
        )}

        <div
          className={`relative z-[1] flex w-[min(100%,250px)] flex-col items-center gap-4 rounded-2xl bg-white/92 p-6 shadow-card ring-1 backdrop-blur-md transition-transform duration-300 ease-smooth group-hover:-translate-y-1.5 ${theme.ring}`}
        >
          <div
            className={`flex size-16 items-center justify-center rounded-2xl bg-linear-to-br text-2xl font-extrabold tracking-[-0.03em] text-white shadow-sm ${theme.monogram}`}
          >
            {project.initials}
          </div>
          <div className="flex w-full flex-col items-center gap-2">
            <span className="h-2 w-3/4 rounded-full bg-slate-200/90" />
            <span className="h-2 w-1/2 rounded-full bg-slate-200/65" />
          </div>
        </div>
      </div>

      <div className={`flex flex-1 flex-col gap-5 ${bodyLayout}`}>
        <div className="flex-1">
          <h3
            className={`mb-2.5 font-bold leading-snug tracking-[-0.02em] text-ink ${
              spotlight ? 'text-[26px] max-[820px]:text-[21px]' : 'text-[21px]'
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`leading-[1.7] text-ink-muted ${
              spotlight ? 'text-[16px] max-[820px]:text-[15px]' : 'text-[15px]'
            }`}
          >
            {project.description}
          </p>
        </div>

        <ul className="flex list-none flex-wrap gap-1.5">
          {project.stack.map((tag) => (
            <li
              className={`rounded-full border px-3 py-1 text-[12px] font-semibold ${theme.badge}`}
              key={tag}
            >
              {tag}
            </li>
          ))}
        </ul>

        {(hasLive || hasSource) && (
          <div className="flex items-center gap-5 border-t border-line-soft pt-4">
            {hasLive && (
              <a
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all duration-200 hover:gap-2 hover:text-primary-dark"
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Live demo</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
            {hasSource && (
              <a
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-all duration-200 hover:gap-2 hover:text-primary"
                href={project.source}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>View source</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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

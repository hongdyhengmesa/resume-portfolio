const accentThemes = {
  violet: {
    bg: 'from-[#f5f3ff] via-[#faf8ff] to-[#ede9fe] dark:from-[#1b1530] dark:via-[#141428] dark:to-[#111524]',
    ring: 'ring-violet-200/80 dark:ring-violet-400/20',
    badge:
      'text-violet-700 bg-violet-50 border-violet-200/70 dark:text-violet-300 dark:bg-violet-500/12 dark:border-violet-400/25',
    monogram: 'from-violet-600 to-indigo-600',
    glow: 'bg-violet-400/18 dark:bg-violet-500/22',
  },
  blue: {
    bg: 'from-[#eff6ff] via-[#f7fbff] to-[#dbeafe] dark:from-[#122038] dark:via-[#10192b] dark:to-[#0f1625]',
    ring: 'ring-blue-200/80 dark:ring-blue-400/20',
    badge:
      'text-blue-700 bg-blue-50 border-blue-200/70 dark:text-blue-300 dark:bg-blue-500/12 dark:border-blue-400/25',
    monogram: 'from-blue-600 to-sky-500',
    glow: 'bg-blue-400/18 dark:bg-blue-500/22',
  },
  emerald: {
    bg: 'from-[#ecfdf5] via-[#f6fefb] to-[#d1fae5] dark:from-[#0f2622] dark:via-[#101e23] dark:to-[#0f1722]',
    ring: 'ring-emerald-200/80 dark:ring-emerald-400/20',
    badge:
      'text-emerald-700 bg-emerald-50 border-emerald-200/70 dark:text-emerald-300 dark:bg-emerald-500/12 dark:border-emerald-400/25',
    monogram: 'from-emerald-600 to-teal-500',
    glow: 'bg-emerald-400/18 dark:bg-emerald-500/22',
  },
  amber: {
    bg: 'from-[#fffbeb] via-[#fffdf5] to-[#fef3c7] dark:from-[#261d12] dark:via-[#1a181c] dark:to-[#111521]',
    ring: 'ring-amber-200/80 dark:ring-amber-400/20',
    badge:
      'text-amber-700 bg-amber-50 border-amber-200/70 dark:text-amber-300 dark:bg-amber-500/12 dark:border-amber-400/25',
    monogram: 'from-amber-500 to-orange-500',
    glow: 'bg-amber-400/18 dark:bg-amber-500/20',
  },
  rose: {
    bg: 'from-[#fff1f2] via-[#fff8f9] to-[#ffe4e6] dark:from-[#281520] dark:via-[#1a1522] dark:to-[#111522]',
    ring: 'ring-rose-200/80 dark:ring-rose-400/20',
    badge:
      'text-rose-700 bg-rose-50 border-rose-200/70 dark:text-rose-300 dark:bg-rose-500/12 dark:border-rose-400/25',
    monogram: 'from-rose-500 to-pink-600',
    glow: 'bg-rose-400/18 dark:bg-rose-500/22',
  },
}

function isRealLink(url) {
  return typeof url === 'string' && /^(https?:)?\/\//.test(url)
}

function ProjectCard({ project, spotlight = false }) {
  const hasLive = isRealLink(project.live)
  const hasSource = isRealLink(project.source)
  const theme = accentThemes[project.accent] || accentThemes.blue
  const hasImage = typeof project.image === 'string' && project.image.trim().length > 0
  const meta = [project.category, project.year].filter(Boolean)
  const highlights = Array.isArray(project.highlights) ? project.highlights.filter(Boolean) : []

  const cardLayout = spotlight
    ? 'flex flex-col md:col-span-2 lg:grid lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]'
    : 'flex flex-col'

  const mediaLayout = spotlight
    ? 'aspect-[16/9] border-b border-line-soft lg:aspect-auto lg:border-r lg:border-b-0 lg:min-h-[300px]'
    : 'aspect-[16/9] border-b border-line-soft'

  const bodyLayout = spotlight
    ? 'p-4 min-[375px]:p-5 sm:p-6 md:justify-center md:p-7 lg:px-9 lg:py-9'
    : 'p-4 min-[375px]:p-5 sm:p-6'

  return (
    <article
      className={`group overflow-hidden rounded-[20px] border border-line/85 bg-elevated shadow-xs transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-line-strong hover:shadow-card sm:rounded-[24px] ${cardLayout}`}
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-linear-to-br ${hasImage ? 'px-4 pt-11 pb-4 sm:px-5 sm:pt-12 sm:pb-5' : 'min-h-52 px-5 pt-12 pb-4 sm:min-h-60 sm:pt-14'} ${theme.bg} ${mediaLayout}`}
        aria-hidden={!hasImage}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[length:20px_20px] opacity-60 dark:bg-[radial-gradient(rgba(226,232,240,0.12)_1px,transparent_1px)] dark:opacity-35" />
        <div
          className={`pointer-events-none absolute size-40 rounded-full blur-3xl transition-transform duration-500 ease-smooth group-hover:scale-125 sm:size-44 ${theme.glow}`}
        />

        <div className="absolute top-3 left-3 z-10 flex items-center gap-2 sm:top-4 sm:left-4">
          <span className="rounded-full border border-white/80 bg-white/85 px-2.5 py-1 text-[10.5px] font-bold tracking-[0.06em] text-ink-muted uppercase shadow-xs backdrop-blur-md sm:px-3 sm:text-[11px] dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-200">
            {project.category || project.stack?.[0] || 'Project'}
          </span>
        </div>

        {project.featured && (
          <span className="absolute top-3 right-3 z-10 rounded-full bg-ink px-2.5 py-1 text-[10.5px] font-bold tracking-[0.07em] text-white uppercase shadow-xs sm:top-4 sm:right-4 sm:px-3 sm:text-[11px] dark:bg-white dark:text-slate-950">
            Featured
          </span>
        )}

        {hasImage ? (
          <div className="relative z-[1] h-full w-full overflow-hidden rounded-xl border border-line/90 bg-elevated/95 p-1.5 shadow-sm ring-1 ring-white/70 transition-transform duration-500 ease-smooth group-hover:scale-[1.02] dark:border-white/15 dark:bg-slate-900/70 dark:ring-white/5">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="size-full rounded-lg object-contain"
              loading="lazy"
            />
          </div>
        ) : (
          <div
            className={`relative z-[1] flex w-[min(100%,220px)] flex-col items-center gap-3.5 rounded-2xl bg-white/92 p-5 shadow-card ring-1 backdrop-blur-md transition-transform duration-300 ease-smooth group-hover:-translate-y-1.5 sm:w-[min(100%,250px)] sm:gap-4 sm:p-6 dark:bg-slate-900/80 ${theme.ring}`}
          >
            <div
              className={`flex size-14 items-center justify-center rounded-2xl bg-linear-to-br text-xl font-extrabold tracking-[-0.03em] text-white shadow-sm sm:size-16 sm:text-2xl ${theme.monogram}`}
            >
              {project.initials}
            </div>
            <div className="flex w-full flex-col items-center gap-2">
              <span className="h-2 w-3/4 rounded-full bg-slate-200/90 dark:bg-slate-700/80" />
              <span className="h-2 w-1/2 rounded-full bg-slate-200/65 dark:bg-slate-700/50" />
            </div>
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col gap-4 sm:gap-5 ${bodyLayout}`}>
        <div className="flex-1">
          {meta.length > 0 && (
            <p className="mb-2 text-[12px] font-semibold tracking-[0.08em] text-ink-soft uppercase">
              {meta.join(' · ')}
            </p>
          )}
          <h3
            className={`mb-2 font-bold leading-snug tracking-[-0.02em] text-ink sm:mb-2.5 ${
              spotlight ? 'text-[20px] sm:text-[22px] lg:text-[26px]' : 'text-[19px] sm:text-[21px]'
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`leading-[1.68] text-ink-muted ${
              spotlight ? 'text-[14.5px] sm:text-[15.5px] lg:text-[16px]' : 'text-[14.5px] sm:text-[15px]'
            }`}
          >
            {project.description}
          </p>

          {highlights.length > 0 && (
            <ul className="mt-3 space-y-1.5 pl-4 text-[13.5px] leading-[1.65] text-ink-muted marker:text-primary sm:text-[14px]">
              {highlights.map((item) => (
                <li key={item} className="list-disc">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        <ul className="flex list-none flex-wrap gap-1.5">
          {project.stack.map((tag) => (
            <li
              className={`rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold sm:px-3 sm:py-1 sm:text-[12px] ${theme.badge}`}
              key={tag}
            >
              {tag}
            </li>
          ))}
        </ul>

        {(hasLive || hasSource) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line-soft pt-3.5 sm:pt-4">
            {hasLive && (
              <a
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary transition-all duration-200 hover:gap-2 hover:text-primary-dark"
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
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink transition-all duration-200 hover:gap-2 hover:text-primary"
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

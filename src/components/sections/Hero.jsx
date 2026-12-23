import { education, personal, skillGroups, stats } from '../../data/portfolio'
import personalImage from '../../assets/images/personal-img.png'

// Derived from the same skill groups printed on the CV.
const focusAreas = skillGroups.map((group) => ({
  label: group.title,
  value: group.items.join(', '),
}))

const primarySchool = education[0]

function Hero() {
  return (
    <section
      className="relative overflow-clip border-b border-line-soft bg-linear-to-b from-elevated via-elevated to-bg pt-24 pb-14 transition-colors duration-200 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
      id="home"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-[length:24px_24px] opacity-45 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,black_10%,transparent_100%)] dark:bg-[radial-gradient(#334155_1px,transparent_1px)] dark:opacity-35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-36 right-[-4%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.09)_0%,rgba(14,165,233,0.04)_45%,transparent_72%)] blur-3xl sm:h-[520px] sm:w-[520px] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.18)_0%,rgba(56,189,248,0.08)_45%,transparent_72%)]"
        aria-hidden="true"
      />

      <div className="page-container relative z-[1] grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12 xl:gap-16">
        <div>
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3.5 py-1.5 text-[12.5px] font-semibold text-emerald-800 backdrop-blur-sm sm:mb-7 sm:text-[13px] dark:border-emerald-500/30 dark:bg-emerald-500/12 dark:text-emerald-300">
            <span
              className="size-2 animate-pulse-dot rounded-full bg-emerald"
              aria-hidden="true"
            />
            <span>{personal.availability}</span>
          </div>

          <p className="mb-1.5 text-[15px] font-semibold tracking-[0.02em] text-primary sm:mb-2 sm:text-[16px]">
            {personal.greeting}
          </p>
          <h1 className="mb-4 text-[clamp(34px,7.5vw,66px)] leading-[1.04] font-extrabold tracking-[-0.03em] text-ink sm:mb-5">
            <span className="block">{personal.name}</span>
            <span className="mt-1.5 block text-[clamp(20px,4.4vw,38px)] leading-[1.16] font-semibold tracking-[-0.02em] text-ink-soft sm:mt-2">
              {personal.role}
            </span>
          </h1>

          <p className="mb-7 max-w-[540px] text-[16px] leading-[1.68] text-ink-muted sm:mb-8 sm:text-[17.5px] lg:text-[18px]">
            {personal.tagline}
          </p>

          <div className="mb-7 flex flex-wrap items-center gap-3 max-[440px]:flex-col max-[440px]:items-stretch sm:mb-9">
            <a className="btn btn-primary max-[440px]:w-full" href="#projects">
              Explore projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              className="btn btn-outline max-[440px]:w-full"
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <div className="flex items-center gap-2">
              {personal.socials.github && (
                <a
                  className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-elevated text-ink-muted shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:text-ink hover:shadow-sm"
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.566 2.341 1.114 2.91.852.091-.662.35-1.114.636-1.37-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.03-2.754-.103-.26-.447-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.678.944.678 1.903 0 1.374-.012 2.482-.012 2.82 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
                  </svg>
                </a>
              )}
              {personal.socials.linkedin && (
                <a
                  className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-elevated text-ink-muted shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:text-primary hover:shadow-sm"
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 20.45h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.354V9h3.414v1.561h.046c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.284ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM3.56 20.45h3.556V9H3.56v11.45ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
                  </svg>
                </a>
              )}
              <a
                className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-elevated text-ink-muted shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:text-primary hover:shadow-sm"
                href={`mailto:${personal.email}`}
                aria-label="Email"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 6h16v12H4V6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <div className="hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="12" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.7" />
              </svg>
              {personal.location}
            </p>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="w-full overflow-hidden rounded-[22px] border border-line/90 bg-elevated shadow-lg transition-all duration-300 ease-smooth hover:-translate-y-1 sm:rounded-[26px] lg:max-w-[450px]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                <div className="size-12 shrink-0 overflow-hidden rounded-2xl border border-line bg-linear-to-b from-[#edf2f8] to-[#dfe7f2] sm:size-14 dark:from-[#1e293b] dark:to-[#0f172a]">
                  <img
                    src={personalImage}
                    alt={personal.name}
                    width="1102"
                    height="1416"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[16px] leading-tight font-bold text-ink sm:text-[17px]">
                    {personal.name}
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-ink-soft sm:text-[13.5px]">
                    {personal.shortRole}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary-border bg-primary-light px-2.5 py-1 text-[11.5px] font-semibold text-primary-dark sm:px-3 sm:text-xs">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                {primarySchool.shortName} · {primarySchool.detail}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 p-4 sm:grid-cols-2 sm:gap-3 sm:p-5">
              {focusAreas.map((item) => (
                <div
                  className="flex flex-col gap-1 rounded-2xl border border-line-soft bg-bg p-3.5 transition-colors duration-200 hover:border-line hover:bg-subtle/70"
                  key={item.label}
                >
                  <span className="text-[11px] font-bold tracking-[0.1em] text-primary uppercase">
                    {item.label}
                  </span>
                  <span className="text-[13.5px] leading-snug font-semibold text-ink sm:text-[14px]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 divide-x divide-line-soft border-t border-line-soft bg-subtle/60">
              {stats.map((stat) => (
                <div className="flex flex-col px-2 py-3.5 text-center sm:px-4 sm:py-4" key={stat.label}>
                  <span className="text-[16px] leading-tight font-bold tabular-nums text-ink sm:text-[19px]">
                    {stat.value}
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-ink-soft sm:text-[12px]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

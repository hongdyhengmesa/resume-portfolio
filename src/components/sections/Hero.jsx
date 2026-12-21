import { personal, stats } from '../../data/portfolio'
import personalImage from '../../assets/images/personal-img.png'

const focusAreas = [
  { label: 'Backend', value: 'NestJS, Spring Boot, Express' },
  { label: 'Frontend', value: 'Vue.js, Pinia, Tailwind CSS' },
  { label: 'Databases', value: 'PostgreSQL, MySQL' },
  { label: 'Workflow', value: 'REST APIs, Docker, Scrum' },
]

function Hero() {
  return (
    <section
      className="relative overflow-clip border-b border-line-soft bg-linear-to-b from-white via-white to-bg pt-36 pb-24 max-[640px]:pt-28 max-[640px]:pb-16"
      id="home"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-[length:24px_24px] opacity-45 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,black_10%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-36 right-[-4%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.09)_0%,rgba(14,165,233,0.04)_45%,transparent_72%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="page-container relative z-[1] grid grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] items-center gap-16 max-[1020px]:grid-cols-1 max-[1020px]:gap-12">
        <div>
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3.5 py-1.5 text-[13px] font-semibold text-emerald-800 backdrop-blur-sm">
            <span
              className="size-2 animate-pulse-dot rounded-full bg-emerald"
              aria-hidden="true"
            />
            <span>{personal.availability}</span>
          </div>

          <p className="mb-2 text-[16px] font-semibold tracking-[0.02em] text-primary">
            {personal.greeting}
          </p>
          <h1 className="mb-5 text-[clamp(42px,5.8vw,68px)] leading-[1.03] font-extrabold tracking-[-0.03em] text-ink">
            <span className="block">{personal.name}</span>
            <span className="mt-2 block text-[clamp(24px,3.2vw,38px)] leading-[1.15] font-semibold tracking-[-0.02em] text-ink-soft">
              {personal.role}
            </span>
          </h1>

          <p className="mb-8 max-w-[520px] text-[18px] leading-[1.7] text-ink-muted max-[640px]:text-[16.5px]">
            {personal.tagline}
          </p>

          <div className="mb-9 flex flex-wrap items-center gap-3">
            <a className="btn btn-primary" href="#projects">
              Explore projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              className="btn btn-outline"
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

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              {personal.socials.github && (
                <a
                  className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink-muted shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:text-ink hover:shadow-sm"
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
                  className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink-muted shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:text-primary hover:shadow-sm"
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
                className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink-muted shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:text-primary hover:shadow-sm"
                href={`mailto:${personal.email}`}
                aria-label="Email"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 6h16v12H4V6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <div className="h-5 w-px bg-line max-[640px]:hidden" aria-hidden="true" />
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="12" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.7" />
              </svg>
              {personal.location}
            </p>
          </div>
        </div>

        <div className="flex justify-end max-[1020px]:justify-start">
          <div className="w-[min(100%,450px)] overflow-hidden rounded-[26px] border border-line/90 bg-white shadow-lg transition-transform duration-300 ease-smooth hover:-translate-y-1 max-[1020px]:w-[min(100%,520px)]">
            <div className="flex items-center justify-between gap-4 border-b border-line-soft px-6 py-5 max-[500px]:flex-col max-[500px]:items-start">
              <div className="flex items-center gap-3.5">
                <div className="size-14 shrink-0 overflow-hidden rounded-2xl border border-line bg-linear-to-b from-[#edf2f8] to-[#dfe7f2]">
                  <img
                    src={personalImage}
                    alt={personal.name}
                    width="1102"
                    height="1416"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-[17px] leading-tight font-bold text-ink">{personal.name}</p>
                  <p className="mt-0.5 text-[13.5px] font-medium text-ink-soft">{personal.shortRole}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-border bg-primary-light px-3 py-1 text-xs font-semibold text-primary-dark">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                ITC · Year 5
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 p-5 max-[520px]:grid-cols-1">
              {focusAreas.map((item) => (
                <div
                  className="flex flex-col gap-1 rounded-2xl border border-line-soft bg-bg p-3.5 transition-colors duration-200 hover:border-line hover:bg-subtle/70"
                  key={item.label}
                >
                  <span className="text-[11px] font-bold tracking-[0.1em] text-primary uppercase">
                    {item.label}
                  </span>
                  <span className="text-[14px] leading-snug font-semibold text-ink">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 divide-x divide-line-soft border-t border-line-soft bg-subtle/60">
              {stats.map((stat) => (
                <div className="flex flex-col px-4 py-4 text-center" key={stat.label}>
                  <span className="text-[19px] leading-tight font-bold tabular-nums text-ink">
                    {stat.value}
                  </span>
                  <span className="mt-0.5 text-[12px] font-medium text-ink-soft">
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

import { personal } from '../../data/portfolio'
import ArchitectureDiagram from '../common/ArchitectureDiagram'
import { skillLogos } from '../../data/skillLogos'

function Hero() {
  return (
    <section id="home" className="overflow-clip bg-elevated">
      <div className="page-container grid items-center gap-9 pt-24 pb-10 sm:pt-28 md:grid-cols-[1.05fr_1fr] md:gap-6 md:pb-14 lg:gap-10 lg:pt-39 lg:pb-21">
        <div>
          <div className="mb-5 inline-flex lg:mb-7 items-center gap-3 text-sm font-medium text-ink-muted">
            <span className="ml-1 size-2 animate-pulse-dot rounded-full bg-emerald" />
            {personal.availability}
          </div>
          <h1 className="font-display font-extrabold leading-[1.12] tracking-[-0.035em] text-[clamp(1.85rem,9.5vw,4rem)] md:text-[clamp(2rem,4.75vw,3.8rem)]">
            <span className="mb-2 block text-xl font-medium tracking-tight sm:text-2xl">{personal.greeting}</span>
            {personal.name}
            <span className="mt-1 block text-primary">{personal.role}</span>
          </h1>
          <p className="mt-6 mb-7 max-w-[510px] text-base leading-relaxed sm:text-lg">
            {personal.tagline}
          </p>
          <div className="mb-7 flex flex-wrap items-center gap-3 max-[359px]:flex-col max-[359px]:items-stretch sm:mb-9">
            <a className="btn btn-primary bg-blue-600! text-white! hover:bg-blue-700! max-[359px]:w-full max-lg:px-3! max-lg:text-sm!" href="#projects">
              View projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              className="btn btn-outline max-[359px]:w-full max-lg:px-3! max-lg:text-sm!"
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

          <div className="flex flex-wrap items-center gap-x-2 gap-y-0 sm:gap-x-3">
            <div className="-ml-3 flex items-center gap-0.5">
              {personal.socials.github && (
                <a
                  className="grid size-11 place-items-center text-ink-muted transition-colors hover:text-primary"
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
                  className="grid size-11 place-items-center text-ink-muted transition-colors hover:text-primary"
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
                className="grid size-11 place-items-center text-ink-muted transition-colors hover:text-primary"
                href={`mailto:${personal.email}`}
                aria-label="Email"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 6h16v12H4V6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <div className="h-5 w-px bg-line max-[374px]:hidden" aria-hidden="true" />
            <p className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-medium text-ink-soft">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="12" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.7" />
              </svg>
              {personal.location}
            </p>
          </div>
        </div>

        <ArchitectureDiagram />
      </div>
      <div className="border-y border-line bg-elevated">
        <div className="page-container flex flex-col items-center gap-6 py-8 lg:flex-row lg:gap-10 lg:py-10">
          <h2 className="shrink-0 text-xs font-bold tracking-[0.14em] text-ink-soft uppercase lg:border-r lg:border-line lg:pr-10">Tech stack</h2>
          <ul className="grid w-full grid-cols-2 gap-x-4 gap-y-4 min-[500px]:grid-cols-3 lg:flex lg:justify-between">
            {['Vue.js', 'NestJS', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'].map(name => (
              <li key={name} className="flex items-center gap-2 text-sm font-semibold tracking-tight max-[360px]:text-[13px] text-ink-muted sm:text-base">
                <img className="size-6 object-contain sm:size-7" src={skillLogos[name]} alt="" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero

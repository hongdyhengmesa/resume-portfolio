import { personal } from '../../data/portfolio'
import personalImage from '../../assets/images/personal-img.png'
import Reveal from '../common/Reveal'

const facts = [
  { label: 'Focus', value: personal.role },
  { label: 'Education', value: 'ICE · Institute of Technology of Cambodia' },
  { label: 'Location', value: personal.location },
  { label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
]

function About() {
  return (
    <section className="section border-b border-line-soft bg-bg" id="about">
      <div className="page-container">
        <Reveal>
          <div className="section-header">
            <span className="section-label">About</span>
            <h2 className="section-title">Engineering student, full-stack builder</h2>
            <p className="section-description">
              A quick look at my background, the technologies I work with, and how I approach building reliable full-stack applications.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid grid-cols-1 items-center gap-7 rounded-[22px] border border-line/80 bg-elevated p-5 shadow-sm sm:rounded-[26px] sm:p-7 md:grid-cols-[230px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[285px_minmax(0,1fr)] lg:gap-12 lg:p-9">
            <div className="relative mx-auto w-full max-w-[230px] overflow-hidden rounded-[20px] border border-line-soft bg-linear-to-b from-[#eef3f9] via-[#f5f8fc] to-[#e3ebf5] pt-4 sm:max-w-[250px] md:max-w-none dark:from-[#1b263b] dark:via-[#152036] dark:to-[#0f172a]">
              <img
                src={personalImage}
                alt={personal.name}
                width="1102"
                height="1416"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2 rounded-xl border border-white/70 bg-white/85 px-3 py-2 backdrop-blur-md sm:inset-x-3 sm:bottom-3 sm:px-3.5 dark:border-slate-700/70 dark:bg-slate-900/85">
                <span className="truncate text-xs font-bold text-ink">{personal.name}</span>
                <span className="shrink-0 text-[11px] font-semibold text-primary">Year 5 · ICE</span>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:gap-7">
              <div className="space-y-3.5 sm:space-y-4">
                {personal.about.map((paragraph, index) => (
                  <p key={index} className="text-[15.5px] leading-[1.75] text-ink-muted sm:text-[16.5px] lg:text-[17px]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <dl className="grid grid-cols-1 gap-x-6 gap-y-4 border-t border-line-soft pt-5 sm:grid-cols-2 sm:gap-y-5 sm:pt-6 lg:gap-x-8">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-1">
                    <dt className="text-[11px] font-bold tracking-[0.1em] text-ink-soft uppercase sm:text-[11.5px]">
                      {fact.label}
                    </dt>
                    <dd className="text-[14.5px] font-semibold text-ink sm:text-[15px]">
                      {fact.href ? (
                        <a
                          href={fact.href}
                          className="break-all text-primary transition-colors hover:text-primary-dark hover:underline hover:underline-offset-4"
                        >
                          {fact.value}
                        </a>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default About

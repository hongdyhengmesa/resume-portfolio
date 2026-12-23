import { education, personal } from '../../data/portfolio'
import personalImage from '../../assets/images/personal-img.png'
import Reveal from '../common/Reveal'

const primarySchool = education[0]

const facts = [
  { label: 'Focus', value: personal.role },
  { label: 'Education', value: `${primarySchool.shortName} · ${primarySchool.school}` },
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
            <div className="group relative mx-auto w-full max-w-[250px] md:max-w-none">
              <div
                className="pointer-events-none absolute -inset-3 rounded-[28px] bg-linear-to-br from-primary/15 via-accent/10 to-transparent blur-2xl dark:from-primary/25"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[22px] border border-line/90 bg-linear-to-b from-[#eef3f9] via-[#f5f8fc] to-[#e3ebf5] shadow-card ring-1 ring-white/70 transition-all duration-300 ease-smooth group-hover:-translate-y-1 group-hover:shadow-lg dark:border-line dark:from-[#1b263b] dark:via-[#152036] dark:to-[#0f172a] dark:ring-white/10 sm:rounded-[24px]">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={personalImage}
                    alt={personal.name}
                    width="1102"
                    height="1416"
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-smooth group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-slate-950/55 via-slate-950/15 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/85 px-2.5 py-1 text-[11px] font-bold text-ink shadow-xs backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/80 dark:text-slate-100">
                    <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                    {primarySchool.detail} · {primarySchool.shortName}
                  </span>
                  <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/60 bg-white/85 px-3.5 py-2.5 shadow-sm backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/85">
                    <p className="truncate text-[13px] leading-tight font-bold text-ink">
                      {personal.name}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] font-semibold text-primary">
                      {personal.shortRole}
                    </p>
                  </div>
                </div>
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

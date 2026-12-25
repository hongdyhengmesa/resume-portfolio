import { education, languages } from '../../data/portfolio'
import Reveal from '../common/Reveal'

const levelProgress = {
  Native: '100%',
  Good: '82%',
}

function Education() {
  return (
    <section className="section border-b border-line-soft bg-bg" id="education">
      <div className="page-container">
        <Reveal>
          <div className="section-header">
            <span className="section-label">Education</span>
            <h2 className="section-title">Academic background</h2>
            <p className="section-description">
              Engineering foundations and languages I communicate in every day.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)] lg:gap-6">
          <Reveal delay={60}>
            <div className="flex flex-col gap-4">
              {education.map((item) => (
                <article
                  className="rounded-[20px] border border-line/85 bg-elevated p-4 min-[375px]:p-5 shadow-xs transition-all duration-200 ease-smooth hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card sm:grid sm:grid-cols-[44px_minmax(0,1fr)] sm:gap-4 sm:rounded-[22px] sm:p-6"
                  key={item.school}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3 sm:mb-0 sm:block">
                    {(() => {
                      const logos = item.logos?.length ? item.logos : item.logo ? [item.logo] : []
                      return logos.length > 0 ? (
                        <div className="flex items-center gap-2 sm:flex-col sm:items-start">
                          {logos.map((logo, index) => (
                            <div
                              key={index}
                              className="inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-bg sm:size-11"
                              aria-hidden="true"
                            >
                              <img
                                src={logo}
                                alt=""
                                className="h-full w-full object-contain p-1.5"
                                loading="lazy"
                              />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div
                          className="inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-bg text-primary sm:size-11"
                          aria-hidden="true"
                        >
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M12 4 2 9l10 5 10-5-10-5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                            <path d="M6 11.5V17c0 1.2 2.7 2.5 6 2.5s6-1.3 6-2.5v-5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                          </svg>
                        </div>
                      )
                    })()}
                    <span className="rounded-full border border-primary-border bg-primary-light px-3 py-0.5 text-xs font-bold whitespace-nowrap text-primary-dark sm:hidden">
                      {item.detail}
                    </span>
                  </div>
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-[18px] font-bold tracking-[-0.015em] text-ink sm:text-[19px]">
                        {item.school}
                      </h3>
                      <span className="hidden rounded-full border border-primary-border bg-primary-light px-3 py-0.5 text-xs font-bold whitespace-nowrap text-primary-dark sm:inline-flex">
                        {item.detail}
                      </span>
                    </div>
                    <p className="mb-2 text-[14.5px] font-semibold text-primary sm:text-[15px]">{item.degree}</p>
                    <p className="text-[14.5px] leading-[1.68] text-ink-muted sm:text-[15px]">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <aside className="rounded-[20px] border border-line/85 bg-elevated p-4 min-[375px]:p-5 shadow-xs sm:rounded-[22px] sm:p-7">
              <div className="mb-5 flex items-center justify-between border-b border-line-soft pb-4">
                <span className="text-xs font-bold tracking-[0.12em] text-primary uppercase">
                  Languages
                </span>
                <svg className="text-ink-soft" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              </div>
              <ul className="grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
                {languages.map((language) => (
                  <li className="flex flex-col gap-2" key={language.name}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[15.5px] font-bold text-ink">{language.name}</span>
                      <span className="text-[13px] font-semibold text-ink-soft">{language.level}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-subtle" aria-hidden="true">
                      <span
                        className="block h-full rounded-full bg-linear-to-r from-primary to-accent"
                        style={{ width: levelProgress[language.level] || '75%' }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line-soft pt-5 text-sm leading-[1.65] text-ink-muted">
                I work comfortably in English and Khmer across academic, team, and project settings.
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Education

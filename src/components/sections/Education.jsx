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

        <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)] items-start gap-6 max-[900px]:grid-cols-1">
          <Reveal delay={60}>
            <div className="flex flex-col gap-4">
              {education.map((item) => (
                <article
                  className="grid grid-cols-[44px_minmax(0,1fr)] gap-4 rounded-[22px] border border-line/85 bg-white p-6 shadow-xs transition-all duration-200 ease-smooth hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card max-[540px]:grid-cols-1 max-[540px]:p-5"
                  key={item.school}
                >
                  <div
                    className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-bg text-primary"
                    aria-hidden="true"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M12 4 2 9l10 5 10-5-10-5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                      <path d="M6 11.5V17c0 1.2 2.7 2.5 6 2.5s6-1.3 6-2.5v-5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-[19px] font-bold tracking-[-0.015em] text-ink">
                        {item.school}
                      </h3>
                      <span className="rounded-full border border-primary-border bg-primary-light px-3 py-0.5 text-xs font-bold whitespace-nowrap text-primary-dark">
                        {item.detail}
                      </span>
                    </div>
                    <p className="mb-2 text-[15px] font-semibold text-primary">{item.degree}</p>
                    <p className="text-[15px] leading-[1.7] text-ink-muted">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <aside className="rounded-[22px] border border-line/85 bg-white p-7 shadow-xs">
              <div className="mb-5 flex items-center justify-between border-b border-line-soft pb-4">
                <span className="text-xs font-bold tracking-[0.12em] text-primary uppercase">
                  Languages
                </span>
                <svg className="text-ink-soft" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              </div>
              <ul className="flex list-none flex-col gap-5">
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

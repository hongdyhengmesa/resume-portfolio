import { experiences } from '../../data/portfolio'
import Reveal from '../common/Reveal'

function Experience() {
  return (
    <section className="section border-b border-line-soft bg-elevated" id="experience">
      <div className="page-container">
        <Reveal>
          <div className="section-header">
            <span className="section-label">Experience</span>
            <h2 className="section-title">Where I&apos;ve worked</h2>
            <p className="section-description">
              Hands-on experience from a backend internship and Agile academic software teams.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="divide-y divide-line-soft overflow-hidden rounded-[20px] border border-line/85 bg-elevated shadow-xs sm:rounded-[24px]">
            {experiences.map((item, index) => (
              <article
                className="grid grid-cols-1 gap-3 p-4 min-[375px]:p-5 transition-colors duration-200 hover:bg-bg/70 sm:p-7 md:grid-cols-[190px_minmax(0,1fr)] md:gap-5 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8 lg:p-8"
                key={`${item.company}-${item.role}-${index}`}
              >
                <div className="flex flex-row flex-wrap items-center gap-2.5 md:flex-col md:items-start md:gap-2">
                  <span className="inline-flex max-w-full items-center rounded-full border border-primary-border bg-primary-light px-3 py-1 text-xs font-bold tracking-[0.03em] text-primary-dark">
                    {item.period}
                  </span>
                  <p className="text-[14px] font-semibold leading-snug text-ink-soft sm:text-[14.5px]">
                    {item.company}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-[19px] font-bold tracking-[-0.015em] text-ink sm:text-[21px]">
                    {item.role}
                  </h3>
                  <p className="max-w-[640px] text-[14.5px] leading-[1.7] text-ink-muted sm:text-[15.5px]">
                    {item.description}
                  </p>
                  <ul className="mt-4 flex list-none flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li className="tag" key={tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Experience

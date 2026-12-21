import { experiences } from '../../data/portfolio'
import Reveal from '../common/Reveal'

function Experience() {
  return (
    <section className="section border-b border-line-soft bg-white" id="experience">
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
          <div className="divide-y divide-line-soft overflow-hidden rounded-[24px] border border-line/85 bg-white shadow-xs">
            {experiences.map((item, index) => (
              <article
                className="grid grid-cols-[240px_minmax(0,1fr)] gap-8 p-8 transition-colors duration-200 hover:bg-bg/70 max-[780px]:grid-cols-1 max-[780px]:gap-3 max-[600px]:p-6"
                key={`${item.company}-${item.role}-${index}`}
              >
                <div className="flex flex-col items-start gap-2">
                  <span className="inline-flex items-center rounded-full border border-primary-border bg-primary-light px-3 py-1 text-xs font-bold tracking-[0.03em] text-primary-dark">
                    {item.period}
                  </span>
                  <p className="text-[14.5px] font-semibold leading-snug text-ink-soft">
                    {item.company}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-[21px] font-bold tracking-[-0.015em] text-ink max-[600px]:text-[19px]">
                    {item.role}
                  </h3>
                  <p className="max-w-[640px] text-[15.5px] leading-[1.72] text-ink-muted">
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

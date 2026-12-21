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
          <div className="grid grid-cols-[290px_minmax(0,1fr)] items-center gap-12 rounded-[26px] border border-line/80 bg-white p-8 shadow-sm max-[860px]:grid-cols-1 max-[860px]:gap-8 max-[640px]:p-6">
            <div className="relative mx-auto w-full max-w-[290px] overflow-hidden rounded-[20px] border border-line-soft bg-linear-to-b from-[#eef3f9] via-[#f5f8fc] to-[#e3ebf5] pt-4">
              <img
                src={personalImage}
                alt={personal.name}
                width="1102"
                height="1416"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/70 bg-white/85 px-3.5 py-2 backdrop-blur-md">
                <span className="text-xs font-bold text-ink">{personal.name}</span>
                <span className="text-[11px] font-semibold text-primary">Year 5 · ITC</span>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-7">
              <div className="space-y-4">
                {personal.about.map((paragraph, index) => (
                  <p key={index} className="text-[17px] leading-[1.78] text-ink-muted max-[640px]:text-[16px]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <dl className="grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line-soft pt-6 max-[600px]:grid-cols-1">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-1">
                    <dt className="text-[11.5px] font-bold tracking-[0.1em] text-ink-soft uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-[15px] font-semibold text-ink">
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

import { useState } from 'react'
import { personal } from '../../data/portfolio'
import Reveal from '../common/Reveal'

function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${personal.email}`
    }
  }

  return (
    <section className="section bg-white" id="contact">
      <div className="page-container">
        <Reveal>
          <div className="relative grid grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] items-center gap-12 overflow-hidden rounded-[28px] border border-slate-800/80 bg-dark px-14 py-14 shadow-lg max-[920px]:grid-cols-1 max-[920px]:gap-8 max-[920px]:px-8 max-[920px]:py-10 max-[600px]:rounded-[22px] max-[600px]:px-6 max-[600px]:py-8">
            <div
              className="pointer-events-none absolute -top-40 -right-24 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.28)_0%,transparent_70%)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-36 left-[15%] size-[320px] rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.16)_0%,transparent_70%)]"
              aria-hidden="true"
            />

            <div className="relative z-[1]">
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-blue-300 uppercase">
                Contact
              </span>
              <h2 className="section-title text-[clamp(30px,4vw,42px)]! text-white!">
                Let&apos;s build something together
              </h2>
              <p className="section-description mb-8! max-w-[520px]! text-slate-400!">
                I&apos;m open to internships, collaborative projects, and opportunities where I can keep learning while shipping useful software.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  className="btn bg-white text-ink shadow-[0_6px_18px_rgba(0,0,0,0.22)] hover:-translate-y-0.5 hover:bg-primary-light hover:text-primary-dark"
                  href={`mailto:${personal.email}`}
                >
                  Send an email
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <button
                  type="button"
                  className="btn border-white/15 bg-white/6 text-slate-100 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/12"
                  onClick={handleCopyEmail}
                >
                  {copied ? 'Email copied' : 'Copy email'}
                  {copied ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                  )}
                </button>
                <a
                  className="btn border-white/15 bg-white/6 text-slate-100 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/12"
                  href={personal.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download CV
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="relative z-[1] flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md max-[600px]:p-5">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold tracking-[0.12em] text-slate-400 uppercase">
                  Email
                </span>
                <a
                  className="text-[15.5px] font-semibold break-all text-white transition-colors hover:text-blue-300"
                  href={`mailto:${personal.email}`}
                >
                  {personal.email}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold tracking-[0.12em] text-slate-400 uppercase">
                  Phone
                </span>
                <a
                  className="text-[15.5px] font-semibold text-white transition-colors hover:text-blue-300"
                  href={`tel:${personal.phone.replace(/\s/g, '')}`}
                >
                  {personal.phone}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold tracking-[0.12em] text-slate-400 uppercase">
                  Location
                </span>
                <p className="text-[15.5px] font-semibold text-white">{personal.location}</p>
              </div>
              <div className="flex flex-col gap-2 border-t border-white/10 pt-4">
                <span className="text-[11px] font-bold tracking-[0.12em] text-slate-400 uppercase">
                  Socials
                </span>
                <div className="flex flex-wrap gap-2">
                  {personal.socials.github && (
                    <a
                      className="rounded-full border border-white/14 bg-white/8 px-3.5 py-1.5 text-[13px] font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/16 hover:text-white"
                      href={personal.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  )}
                  {personal.socials.linkedin && (
                    <a
                      className="rounded-full border border-white/14 bg-white/8 px-3.5 py-1.5 text-[13px] font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/16 hover:text-white"
                      href={personal.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact

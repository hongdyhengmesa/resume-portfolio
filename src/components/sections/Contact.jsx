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
    <section className="section bg-elevated" id="contact">
      <div className="page-container">
        <Reveal>
          <div className="relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[22px] border border-slate-800/80 bg-[#0b1120] p-4 min-[375px]:p-6 shadow-lg sm:rounded-[26px] sm:p-9 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] lg:gap-12 lg:rounded-[28px] lg:p-14 dark:border-slate-700/70 dark:bg-[#11192c]">
            <div
              className="pointer-events-none absolute -top-40 -right-24 size-[340px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.28)_0%,transparent_70%)] sm:size-[420px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-36 left-[15%] size-[260px] rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.16)_0%,transparent_70%)] sm:size-[320px]"
              aria-hidden="true"
            />

            <div className="relative z-[1]">
              <span className="mb-2.5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-blue-300 uppercase sm:mb-3">
                Contact
              </span>
              <h2 className="section-title text-[clamp(26px,4.5vw,42px)]! text-white!">
                Let&apos;s build something together
              </h2>
              <p className="section-description mb-7! max-w-[520px]! text-slate-400! sm:mb-8!">
                I&apos;m open to internships, collaborative projects, and opportunities where I can keep learning while shipping useful software.
              </p>
              <div className="grid gap-3 min-[460px]:grid-cols-2 min-[580px]:grid-cols-3 [&_.btn]:px-2! [&_.btn]:text-sm!">
                <a
                  className="btn min-[460px]:max-[580px]:col-span-2 bg-white text-slate-950 shadow-[0_6px_18px_rgba(0,0,0,0.22)] hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700"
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

            <div className="relative z-[1] grid grid-cols-1 gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md sm:grid-cols-[1.2fr_1fr] sm:p-7 lg:grid-cols-1">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold tracking-[0.12em] text-slate-400 uppercase">
                  Email
                </span>
                <a
                  className="text-sm min-[375px]:text-[15px] font-semibold [overflow-wrap:anywhere] text-white transition-colors hover:text-blue-300 sm:text-[15.5px]"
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
                  className="text-[15px] font-semibold text-white transition-colors hover:text-blue-300 sm:text-[15.5px]"
                  href={`tel:${personal.phone.replace(/\s/g, '')}`}
                >
                  {personal.phone}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold tracking-[0.12em] text-slate-400 uppercase">
                  Location
                </span>
                <p className="text-[15px] font-semibold text-white sm:text-[15.5px]">{personal.location}</p>
              </div>
              <div className="flex flex-col gap-2 border-t border-white/10 pt-4 sm:border-t-0 sm:pt-0 lg:border-t lg:pt-4">
                <span className="text-[11px] font-bold tracking-[0.12em] text-slate-400 uppercase">
                  Socials
                </span>
                <div className="flex flex-wrap gap-2">
                  {personal.socials.github && (
                    <a
                      className="rounded-full border border-white/14 bg-white/8 inline-flex min-h-11 items-center px-3.5 py-1.5 text-[13px] font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/16 hover:text-white"
                      href={personal.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  )}
                  {personal.socials.linkedin && (
                    <a
                      className="rounded-full border border-white/14 bg-white/8 inline-flex min-h-11 items-center px-3.5 py-1.5 text-[13px] font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/16 hover:text-white"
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

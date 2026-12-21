import { useState, useEffect } from 'react'
import { navLinks, personal } from '../../data/portfolio'

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 16)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace('#', ''))
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleNavClick = () => setOpen(false)

  const initials = personal.name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')

  return (
    <header
      className={`fixed top-0 left-0 z-[100] w-full transition-all duration-300 ease-smooth ${
        scrolled
          ? 'border-b border-line/80 bg-white/85 py-3 shadow-[0_1px_16px_rgba(15,23,42,0.04)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div
        className="pointer-events-none absolute top-0 left-0 h-[2px] bg-linear-to-r from-primary to-accent transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="page-container flex items-center justify-between gap-6">
        <a
          className="group z-[5] inline-flex shrink-0 items-center gap-2.5 text-[16px] font-bold text-ink"
          href="#home"
          aria-label="Go to top"
          onClick={() => {
            setActiveSection('')
            handleNavClick()
          }}
        >
          <span className="inline-flex size-8 items-center justify-center rounded-lg bg-ink text-xs font-bold tracking-[0.04em] text-white transition-colors duration-200 group-hover:bg-primary">
            {initials}
          </span>
          <span className="tracking-[-0.02em] max-[440px]:text-[15px]">{personal.name}</span>
        </a>

        <button
          className={`z-[5] ml-auto hidden size-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line bg-elevated transition-colors duration-200 max-[960px]:inline-flex ${
            open ? 'border-primary-border bg-primary-light' : ''
          }`}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="navbar-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-[1.5px] w-[16px] rounded-full bg-ink transition-transform duration-200 ${
              open ? 'translate-y-[3.75px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-[1.5px] w-[16px] rounded-full bg-ink transition-transform duration-200 ${
              open ? '-translate-y-[3.75px] -rotate-45' : ''
            }`}
          />
        </button>

        <nav
          id="navbar-menu"
          className={`flex items-center gap-5 max-[960px]:absolute max-[960px]:top-[calc(100%+10px)] max-[960px]:right-4 max-[960px]:left-4 max-[960px]:flex-col max-[960px]:items-stretch max-[960px]:gap-3 max-[960px]:rounded-2xl max-[960px]:border max-[960px]:border-line max-[960px]:bg-white max-[960px]:p-4 max-[960px]:shadow-lg ${
            open ? 'max-[960px]:flex' : 'max-[960px]:hidden'
          }`}
        >
          <ul className="flex list-none items-center gap-0.5 rounded-full border border-line/80 bg-white/80 p-1 shadow-xs backdrop-blur-md max-[960px]:flex-col max-[960px]:items-stretch max-[960px]:gap-1 max-[960px]:rounded-none max-[960px]:border-0 max-[960px]:bg-transparent max-[960px]:p-0 max-[960px]:shadow-none">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href
              return (
                <li key={link.href}>
                  <a
                    className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-all duration-200 max-[960px]:w-full max-[960px]:rounded-xl max-[960px]:px-3.5 max-[960px]:py-2.5 ${
                      isActive
                        ? 'bg-ink font-semibold text-white shadow-xs'
                        : 'text-ink-muted hover:bg-subtle hover:text-ink'
                    }`}
                    href={link.href}
                    onClick={handleNavClick}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <a
            className="btn btn-primary px-4! py-2! text-[13.5px]! max-[960px]:w-full max-[960px]:justify-center max-[960px]:py-2.5!"
            href={personal.resume}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleNavClick}
          >
            Resume
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar

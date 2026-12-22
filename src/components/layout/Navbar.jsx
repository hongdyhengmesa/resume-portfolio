import { useState, useEffect } from 'react'
import { navLinks, personal } from '../../data/portfolio'
import { useTheme } from '../../hooks/useTheme'

function ThemeToggleButton({ isDark, onToggle, className = '' }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-elevated text-ink-muted shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:text-ink hover:shadow-sm lg:size-9 ${className}`}
    >
      {isDark ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20.4 14.8A8.5 8.5 0 0 1 9.2 3.6a8.5 8.5 0 1 0 11.2 11.2Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('')
  const { isDark, toggleTheme } = useTheme()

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
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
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
          ? 'border-b border-line/80 bg-elevated/88 py-2.5 shadow-[0_1px_16px_rgba(15,23,42,0.04)] backdrop-blur-xl sm:py-3 dark:shadow-[0_1px_20px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-transparent py-3.5 sm:py-5'
      }`}
    >
      <div
        className="pointer-events-none absolute top-0 left-0 h-[2px] bg-linear-to-r from-primary to-accent transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {open && (
        <div
          className="fixed inset-0 top-0 z-[2] bg-slate-950/25 backdrop-blur-[2px] lg:hidden dark:bg-black/50"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}

      <div className="page-container relative z-[5] flex items-center justify-between gap-3 sm:gap-4">
        <a
          className="group inline-flex min-w-0 shrink-0 items-center gap-2.5 text-[15px] font-bold text-ink sm:text-[16px]"
          href="#home"
          aria-label="Go to top"
          onClick={() => {
            setActiveSection('')
            handleNavClick()
          }}
        >
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-ink text-xs font-bold tracking-[0.04em] text-white transition-colors duration-200 group-hover:bg-primary dark:bg-white dark:text-slate-950 dark:group-hover:bg-primary dark:group-hover:text-white">
            {initials}
          </span>
          <span className="truncate tracking-[-0.02em]">{personal.name}</span>
        </a>

        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <ThemeToggleButton isDark={isDark} onToggle={toggleTheme} />
          <button
            type="button"
            className={`inline-flex size-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line bg-elevated transition-colors duration-200 ${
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
        </div>

        <nav
          id="navbar-menu"
          className={`${
            open ? 'flex' : 'hidden'
          } absolute top-[calc(100%+10px)] right-4 left-4 max-h-[calc(100dvh-84px)] flex-col items-stretch gap-3 overflow-y-auto rounded-2xl border border-line bg-elevated p-4 shadow-lg sm:right-6 sm:left-6 lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-2.5 lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none xl:gap-3`}
        >
          <ul className="flex list-none flex-col items-stretch gap-1 lg:flex-row lg:items-center lg:gap-0.5 lg:rounded-full lg:border lg:border-line/80 lg:bg-elevated/80 lg:p-1 lg:shadow-xs lg:backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href
              return (
                <li key={link.href}>
                  <a
                    className={`inline-flex min-h-[44px] w-full items-center rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-all duration-200 lg:min-h-0 lg:w-auto lg:rounded-full lg:px-3 lg:py-1.5 lg:text-[14px] xl:px-3.5 ${
                      isActive
                        ? 'bg-ink font-semibold text-white shadow-xs dark:bg-white dark:text-slate-950'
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

          <ThemeToggleButton isDark={isDark} onToggle={toggleTheme} className="hidden lg:inline-flex" />

          <a
            className="btn btn-primary w-full justify-center lg:min-h-0 lg:w-auto lg:px-4! lg:py-2! lg:text-[13.5px]!"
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

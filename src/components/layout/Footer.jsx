import { personal } from '../../data/portfolio'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line-soft bg-white py-12">
      <div className="page-container">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-line-soft pb-8">
          <div>
            <span className="block text-[17px] font-bold tracking-[-0.015em] text-ink">
              {personal.name}
            </span>
            <p className="mt-1 text-sm text-ink-soft">
              {personal.role} · {personal.location}
            </p>
          </div>

          <ul className="flex list-none flex-wrap items-center gap-6">
            {personal.socials.github && (
              <li>
                <a
                  className="text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-ink"
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
            )}
            {personal.socials.linkedin && (
              <li>
                <a
                  className="text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-ink"
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            )}
            <li>
              <a
                className="text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-ink"
                href={`mailto:${personal.email}`}
              >
                Email
              </a>
            </li>
            <li>
              <a
                className="text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-ink"
                href={personal.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
          <p className="text-[13px] text-ink-soft">
            &copy; {year} {personal.name}. All rights reserved.
          </p>
          <a
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3.5 py-1.5 text-[13px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:bg-white hover:text-primary"
            href="#home"
          >
            Back to top
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

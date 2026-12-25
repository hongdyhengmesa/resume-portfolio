import { personal } from '../../data/portfolio'

const links = [
  ['GitHub', personal.socials.github],
  ['LinkedIn', personal.socials.linkedin],
  ['Email', `mailto:${personal.email}`],
  ['Resume', personal.resume],
]

function Footer() {
  return (
    <footer className="border-t border-line bg-bg py-8 text-sm">
      <div className="page-container flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-ink">&copy; {new Date().getFullYear()} {personal.name}</p>
          <p className="mt-1">{personal.role} · {personal.location}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 items-center gap-x-5 font-medium min-[460px]:flex min-[460px]:flex-wrap lg:gap-x-7">
          {links.map(([label, href]) => href && (
            <a
              className="inline-flex min-h-11 items-center text-ink-muted hover:text-primary"
              key={label}
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
            >
              {label}
            </a>
          ))}
          <a className="col-span-2 inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline" href="#home">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </nav>
      </div>
    </footer>
  )
}

export default Footer

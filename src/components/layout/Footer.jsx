import { personal } from '../../data/portfolio'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-name">{personal.name}</span>
          <p className="footer-tagline">{personal.role} · {personal.location}</p>
        </div>

        <div className="footer-right">
          <ul className="footer-links">
            <li>
              <a className="footer-link" href={personal.socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </li>
            <li>
              <a className="footer-link" href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </li>
            <li>
              <a className="footer-link" href={`mailto:${personal.email}`}>Email</a>
            </li>
            <li>
              <a
                className="footer-link"
                href={personal.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            </li>
          </ul>
          <div className="footer-bottom-meta">
            <p className="footer-copy">&copy; {year} {personal.name}. All rights reserved.</p>
            <a className="footer-top" href="#home">
              Back to top
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

import { useState } from 'react'
import { personal } from '../../data/portfolio'
import './Contact.css'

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
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact-card">
          <div className="contact-copy">
            <span className="section-label">Contact</span>
            <h2 className="section-title">Let&apos;s build something together</h2>
            <p className="section-description contact-description">
              I&apos;m open to internships, collaborative projects, and opportunities where I can keep learning while building useful software.
            </p>
            <div className="contact-actions">
              <a className="btn contact-btn-primary" href={`mailto:${personal.email}`}>
                Send an email
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <button type="button" className="btn contact-btn-secondary" onClick={handleCopyEmail}>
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
                className="btn contact-btn-secondary"
                href={personal.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          <div className="contact-side">
            <div className="contact-info-item">
              <span className="contact-info-label">Email</span>
              <a className="contact-info-value" href={`mailto:${personal.email}`}>{personal.email}</a>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-label">Phone</span>
              <a className="contact-info-value" href={`tel:${personal.phone.replace(/\s/g, '')}`}>{personal.phone}</a>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-label">Location</span>
              <p className="contact-info-value">{personal.location}</p>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-label">Socials</span>
              <div className="contact-socials">
                {personal.socials.github && (
                  <a className="contact-social-link" href={personal.socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                )}
                {personal.socials.linkedin && (
                  <a className="contact-social-link" href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

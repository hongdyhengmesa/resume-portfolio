// Renders the printable CV from the same data object that drives the website.
// Keep this file free of Node-only APIs so it can be reused anywhere.

function esc(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function bulletList(items = []) {
  const clean = items.filter(Boolean)
  if (clean.length === 0) return ''
  return `<ul>${clean.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`
}

function section(title, body) {
  if (!body) return ''
  return `<section class="section">
    <h2>${esc(title)}</h2>
    ${body}
  </section>`
}

export function renderCvHtml(data, fingerprint = '') {
  const {
    personal,
    resumeMeta,
    skillGroups = [],
    experiences = [],
    projects = [],
    education = [],
    languages = [],
  } = data

  const contact = [
    personal.location && `Address: ${personal.location}`,
    personal.phone && `Phone: ${personal.phone}`,
    personal.email && `Email: ${personal.email}`,
    personal.socials?.github && `GitHub: ${personal.socials.github.replace(/^https?:\/\//, '')}`,
    personal.socials?.linkedin && `LinkedIn: ${personal.socials.linkedin.replace(/^https?:\/\//, '')}`,
  ].filter(Boolean)

  const skillsBody = skillGroups
    .map(
      (group) =>
        `<p class="skill-line"><strong>${esc(group.title)}:</strong> ${esc(group.items.join(', '))}</p>`,
    )
    .join('')

  const workBody = experiences
    .filter((item) => item.includeInCV !== false)
    .map((item) => {
      const meta = [item.period, item.company].filter(Boolean).join(' | ')
      const bullets = bulletList(item.highlights)
      return `<article class="entry">
        <div class="entry-head">
          <h3>${esc(item.role)}</h3>
          <p class="meta">${esc(meta)}</p>
        </div>
        ${bullets || `<p>${esc(item.description)}</p>`}
      </article>`
    })
    .join('')

  const projectsBody = projects
    .filter((item) => item.includeInCV !== false)
    .map((item) => {
      const stack = Array.isArray(item.stack) ? item.stack.join(', ') : ''
      return `<article class="entry">
        <div class="entry-head">
          <h3>${esc(item.cvTitle || item.title)}</h3>
          ${stack ? `<p class="meta">${esc(stack)}</p>` : ''}
        </div>
        ${bulletList(item.highlights) || `<p>${esc(item.description)}</p>`}
      </article>`
    })
    .join('')

  const educationBody = education
    .filter((item) => item.includeInCV !== false)
    .map(
      (item) => `<article class="entry">
        <div class="entry-head">
          <h3>${esc(item.school)}</h3>
          <p class="meta">${esc(item.degree)}${item.detail ? ` | ${esc(item.detail)}` : ''}</p>
        </div>
      </article>`,
    )
    .join('')

  const languagesBody = languages.length
    ? `<p>${languages.map((l) => `${esc(l.name)}: ${esc(l.level)}`).join(' &nbsp;|&nbsp; ')}</p>`
    : ''

  const footer = `Generated from src/data/portfolio.js &middot; v${esc(resumeMeta.version)} &middot; Updated ${esc(resumeMeta.updated)}${fingerprint ? ` &middot; ${esc(fingerprint)}` : ''}`

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(personal.name)} — CV v${esc(resumeMeta.version)}</title>
  <style>
    @page { size: A4; margin: 14mm 16mm; }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
      color: #111827;
      font-size: 10pt;
      line-height: 1.42;
      background: #fff;
    }
    header { border-bottom: 2px solid #1d4ed8; padding-bottom: 10px; margin-bottom: 14px; }
    h1 { margin: 0; font-size: 22pt; letter-spacing: 0.04em; text-transform: uppercase; color: #0f172a; }
    .role { margin: 2px 0 8px; font-size: 10.5pt; font-weight: 600; color: #1d4ed8; }
    .contact { display: grid; grid-template-columns: 1fr 1fr; gap: 3px 12px; font-size: 8.6pt; color: #374151; }
    .section { margin-top: 13px; break-inside: auto; }
    h2 {
      margin: 0 0 7px; padding-bottom: 3px;
      border-bottom: 1px solid #cbd5e1;
      font-size: 9.5pt; font-weight: 800; letter-spacing: 0.1em;
      text-transform: uppercase; color: #1d4ed8;
    }
    p { margin: 0 0 5px; }
    .skill-line { margin: 0 0 3px; }
    .entry { margin-bottom: 9px; break-inside: avoid; }
    .entry:last-child { margin-bottom: 0; }
    .entry-head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 12px; align-items: baseline; }
    h3 { margin: 0; font-size: 10.2pt; font-weight: 700; color: #0f172a; }
    .meta { margin: 0; font-size: 8.8pt; color: #475569; }
    ul { margin: 4px 0 0; padding-left: 16px; }
    li { margin-bottom: 2px; }
    footer {
      margin-top: 16px; padding-top: 6px; border-top: 1px solid #e2e8f0;
      font-size: 7.5pt; color: #64748b;
    }
    @media screen { body { max-width: 210mm; margin: 24px auto; padding: 0 18px; } }
  </style>
</head>
<body>
  <header>
    <h1>${esc(personal.name)}</h1>
    <p class="role">${esc(personal.role)}</p>
    <div class="contact">${contact.map((line) => `<span>${esc(line)}</span>`).join('')}</div>
  </header>

  ${section('Professional Summary', `<p>${esc(personal.summary || (personal.about || []).join(' '))}</p>`)}
  ${section('Technical Skills', skillsBody)}
  ${section('Work Experiences', workBody)}
  ${section('Projects', projectsBody)}
  ${section('Education', educationBody)}
  ${section('Languages', languagesBody)}

  <footer>${footer}</footer>
</body>
</html>
`
}

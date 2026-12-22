import { useState } from 'react'
import { skillGroups } from '../../data/portfolio'
import Reveal from '../common/Reveal'

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

const skillLogos = {
  Java: `${DEVICON_BASE}/java/java-original.svg`,
  JavaScript: `${DEVICON_BASE}/javascript/javascript-original.svg`,
  'C/C++': `${DEVICON_BASE}/cplusplus/cplusplus-original.svg`,
  Dart: `${DEVICON_BASE}/dart/dart-original.svg`,
  'Vue.js': `${DEVICON_BASE}/vuejs/vuejs-original.svg`,
  'Node.js': `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
  'Express.js': `${DEVICON_BASE}/express/express-original.svg`,
  NestJS: `${DEVICON_BASE}/nestjs/nestjs-original.svg`,
  'Spring Boot': `${DEVICON_BASE}/spring/spring-original.svg`,
  Flutter: `${DEVICON_BASE}/flutter/flutter-original.svg`,
  PostgreSQL: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
  MySQL: `${DEVICON_BASE}/mysql/mysql-original.svg`,
  Git: `${DEVICON_BASE}/git/git-original.svg`,
  GitHub: `${DEVICON_BASE}/github/github-original.svg`,
  Docker: `${DEVICON_BASE}/docker/docker-original.svg`,
  Postman: `${DEVICON_BASE}/postman/postman-original.svg`,
}

const darkInvertLogos = new Set(['Express.js', 'GitHub'])

function SqlLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="size-[18px] shrink-0 sm:size-5" aria-hidden="true">
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#3b82f6" />
      <path d="M4.5 5.5v4.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5" fill="#2563eb" fillOpacity="0.22" stroke="#3b82f6" strokeWidth="1.6" />
      <path d="M4.5 10v4.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V10" fill="#0ea5e9" fillOpacity="0.18" stroke="#3b82f6" strokeWidth="1.6" />
      <path d="M4.5 14.5V19c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-4.5" fill="#0ea5e9" fillOpacity="0.12" stroke="#60a5fa" strokeWidth="1.6" />
    </svg>
  )
}

function SkillLogo({ name }) {
  const [failed, setFailed] = useState(false)
  const src = skillLogos[name]

  if (name === 'SQL') {
    return <SqlLogo />
  }

  if (!src || failed) {
    return (
      <span
        className="inline-flex size-[18px] shrink-0 items-center justify-center rounded-md bg-primary-light text-[10px] font-bold text-primary sm:size-5"
        aria-hidden="true"
      >
        {name.slice(0, 2).toUpperCase()}
      </span>
    )
  }

  return (
    <img
      src={src}
      alt=""
      width="20"
      height="20"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`size-[18px] shrink-0 object-contain sm:size-5 ${
        darkInvertLogos.has(name) ? 'dark:invert dark:brightness-110' : ''
      }`}
    />
  )
}

const groupIcons = {
  Languages: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m8 9-4 3 4 3m8-6 4 3-4 3M13.5 5l-3 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Frameworks: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3 3 7.5 12 12l9-4.5L12 3ZM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Databases: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="8" ry="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  Tools: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14.7 6.3a4 4 0 0 0 5 5l-9.2 9.2a2.1 2.1 0 0 1-3-3l9.2-9.2a4 4 0 0 0-2-2Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

function Skills() {
  return (
    <section className="section border-b border-line-soft bg-elevated" id="skills">
      <div className="page-container">
        <Reveal>
          <div className="section-header section-header-center">
            <span className="section-label">Skills</span>
            <h2 className="section-title">Tools I work with</h2>
            <p className="section-description mx-auto">
              A practical stack for building full-stack products — from database design to the user interface.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 60}>
              <article className="h-full rounded-[20px] border border-line/80 bg-bg/60 p-5 transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-line-strong hover:bg-elevated hover:shadow-card sm:rounded-[22px] sm:p-6 lg:p-7">
                <div className="mb-4 flex items-center justify-between gap-4 border-b border-line-soft pb-3.5 sm:mb-5 sm:pb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-line bg-elevated text-primary shadow-xs sm:size-10"
                      aria-hidden="true"
                    >
                      {groupIcons[group.title] || groupIcons.Tools}
                    </span>
                    <h3 className="text-[18px] font-bold tracking-[-0.015em] text-ink sm:text-[19px]">
                      {group.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-elevated px-2.5 py-0.5 text-xs font-bold tabular-nums text-ink-soft ring-1 ring-line-soft">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>
                <ul className="flex list-none flex-wrap gap-2 sm:gap-2.5">
                  {group.items.map((item) => (
                    <li
                      className="inline-flex items-center gap-2 rounded-xl border border-line/90 bg-elevated px-3 py-1.5 text-[13.5px] font-semibold text-ink shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-border hover:bg-primary-light hover:shadow-sm sm:gap-2.5 sm:px-3.5 sm:py-2 sm:text-[14.5px]"
                      key={item}
                    >
                      <SkillLogo name={item} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

import { useEffect, useState } from 'react'

const icons = {
  browser: <path d="M2 4h20v15H2zM2 8h20M6 22h12M12 19v3M5 6h.2M8 6h.2" />,
  proxy: <path d="M2 3h20v18H2zM2 8h20M9 12l-3 3 3 3m6-6 3 3-3 3" />,
  api: <path d="M6 2 2 12l4 10M18 2l4 10-4 10M15 1 9 23" />,
  database: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0" />
    </>
  ),
}

const services = [
  { icon: 'browser', name: 'Browser', role: 'Client', action: 'The browser requests the project list.' },
  { icon: 'proxy', name: 'Nginx', role: 'Proxy', action: 'Nginx forwards the request to the API.' },
  { icon: 'api', name: 'NestJS', role: 'Backend API', action: 'NestJS queries the database for projects.' },
  { icon: 'database', name: 'PostgreSQL', role: 'Database', action: 'PostgreSQL returns the matching rows.' },
]

const steps = [
  ...services.map(({ action }, index) => ({ index, action })),
  { index: 2, action: 'NestJS formats the project list as JSON.' },
  { index: 1, action: 'Nginx sends the response to the browser.' },
  { index: 0, action: '200 OK · The browser displays the projects.' },
]

function Connector({ direction, reverse, active }) {
  const rotation = { right: '', down: 'rotate-90', left: 'rotate-180' }[direction]
  return (
    <div className={`grid size-12 place-items-center justify-self-center self-center ${rotation}`} aria-hidden="true">
      <svg viewBox="0 0 48 16" className={`${reverse ? 'rotate-180' : ''} ${active ? 'text-primary' : 'text-ink-soft'}`}>
        <path d="M0 8h46m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        {active && <circle key={String(reverse)} className="request-dot" cx="4" cy="8" r="4" fill="currentColor" />}
      </svg>
    </div>
  )
}

export default function ArchitectureDiagram() {
  const [step, setStep] = useState(0)
  const current = steps[step]
  const complete = step === steps.length - 1

  useEffect(() => {
    const timer = setTimeout(() => setStep(complete ? 0 : step + 1), complete ? 2400 : 1350)
    return () => clearTimeout(timer)
  }, [step, complete])

  const connector = (index, direction) => (
    <Connector
      direction={direction}
      active={step === index || step === steps.length - 2 - index}
      reverse={!complete && step >= services.length - 1}
    />
  )

  return (
    <figure className="mx-auto w-full max-w-[500px]" aria-label="Web request simulation">
      <h2 className="font-display text-base font-bold tracking-tight sm:text-xl">Web architecture</h2>
      <ol className="mt-6 grid grid-cols-[1fr_48px_1fr] grid-rows-[auto_48px_auto]">
        {services.map(({ icon, role, name }, index) => (
          <li
            key={icon}
            aria-current={current.index === index ? 'step' : undefined}
            className={`flex flex-col items-center justify-center gap-2 rounded-xl border border-line-strong bg-elevated py-4 shadow-xs transition-colors aria-[current=step]:border-primary aria-[current=step]:bg-primary-light lg:flex-row lg:gap-3 lg:py-6 ${['col-start-1 row-start-1', 'col-start-3 row-start-1', 'col-start-3 row-start-3', 'col-start-1 row-start-3'][index]}`}
          >
            <svg className="size-6 text-primary lg:size-7" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" aria-hidden="true">
              {icons[icon]}
            </svg>
            <div className="text-center lg:text-left">
              <span className="block text-xs text-ink-muted">{role}</span>
              <span className="text-sm font-semibold lg:text-base">{name}</span>
            </div>
          </li>
        ))}
        <li className="col-start-2 row-start-1 grid" aria-hidden="true">{connector(0, 'right')}</li>
        <li className="col-start-3 row-start-2 grid" aria-hidden="true">{connector(1, 'down')}</li>
        <li className="col-start-2 row-start-3 grid" aria-hidden="true">{connector(2, 'left')}</li>
      </ol>
      <figcaption className="mt-4 flex min-h-12 items-baseline gap-3 text-sm text-ink-muted">
        <span className="shrink-0 font-mono text-xs font-semibold text-primary">{step + 1}/{steps.length}</span>
        {current.action}
      </figcaption>
    </figure>
  )
}

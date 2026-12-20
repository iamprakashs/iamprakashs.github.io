import { useEffect, useRef, useState } from 'react'
import './App.css'
import { about, lessons, links, profile, research, toolbox } from './data'
import { useContributions } from './useContributions'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'open-source', label: 'Open source' },
  { id: 'toolbox', label: 'Toolbox' },
]

function Icon({ name }: { name: (typeof links)[number]['icon'] | 'arrow' }) {
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', 'aria-hidden': true }
  switch (name) {
    case 'github':
      return (
        <svg {...common} fill="currentColor">
          <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
        </svg>
      )
    case 'notes':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5M9 13h6M9 17h6" />
        </svg>
      )
    case 'mail':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      )
    case 'arrow':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="arrow">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      )
  }
}

function useActiveSection() {
  const [active, setActive] = useState(sections[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return active
}

function useSpotlight() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const move = (event: PointerEvent) => {
      ref.current?.style.setProperty('--x', `${event.clientX}px`)
      ref.current?.style.setProperty('--y', `${event.clientY}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return ref
}

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function Orbit() {
  return (
    <svg className="orbit" viewBox="0 0 200 200" aria-hidden>
      <circle cx="100" cy="100" r="26" className="ring" />
      <g className="spin fast">
        <circle cx="100" cy="100" r="50" className="ring dashed" />
        <circle cx="150" cy="100" r="3.5" className="dot pink" />
      </g>
      <g className="spin slow">
        <circle cx="100" cy="100" r="74" className="ring faint" />
        <circle cx="100" cy="26" r="3" className="dot violet" />
      </g>
      <circle cx="100" cy="100" r="5" className="dot pink core" />
    </svg>
  )
}

function Status({ merged, open }: { merged: number; open: number }) {
  return (
    <span className="status-group">
      {merged > 0 && <span className="status merged">{merged > 1 ? `${merged} merged` : 'merged'}</span>}
      {open > 0 && <span className="status open">{open > 1 ? `${open} in review` : 'in review'}</span>}
    </span>
  )
}

function App() {
  const active = useActiveSection()
  const spotlight = useSpotlight()
  const contributions = useContributions()
  useReveal()

  return (
    <div className="page" ref={spotlight}>
      <div className="spotlight" aria-hidden />
      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <div className="layout">
        <header className="sidebar">
          <div>
            <Orbit />
            <h1 className="name">
              <a href="/">{profile.name}</a>
            </h1>
            <p className="role">{profile.role}</p>
            <p className="tagline">{profile.tagline}</p>

            <nav className="nav" aria-label="Sections">
              <ul>
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className={active === s.id ? 'active' : undefined} aria-current={active === s.id ? 'true' : undefined}>
                      <span className="nav-line" />
                      <span className="nav-label">{s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <ul className="socials" aria-label="Elsewhere">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={l.label} title={l.label}>
                  <Icon name={l.icon} />
                </a>
              </li>
            ))}
          </ul>
        </header>

        <main id="content" className="content">
          <section id="about" className="section" aria-label="About">
            <h2 className="section-title">About</h2>
            {about.map((p) => (
              <p key={p.slice(0, 24)} className="prose reveal">
                {p}
              </p>
            ))}
          </section>

          <section id="research" className="section" aria-label="Research">
            <h2 className="section-title">Research</h2>
            <p className="prose reveal">
              Seven working notes on ideas that could reshape commerce. Each comes with a small experiment that runs on a
              laptop with a local model, meant to find out whether the idea deserves a proper study, not to settle it.
            </p>

            <ol className="cards">
              {research.map((r, i) => (
                <li key={r.title} className="card reveal">
                  <span className="card-index">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="card-title">
                      <a href={r.note} target="_blank" rel="noreferrer">
                        <span className="card-link-overlay" />
                        {r.title}
                        <Icon name="arrow" />
                      </a>
                    </h3>
                    <p className="card-idea">{r.idea}</p>
                    <p className="card-finding">
                      <span className="finding-label">Finding</span>
                      {r.finding}
                    </p>
                    <a className="card-secondary" href={r.experiment} target="_blank" rel="noreferrer">
                      Experiment and results
                    </a>
                  </div>
                </li>
              ))}
            </ol>

            <h3 className="subheading reveal">Three lessons that kept coming back</h3>
            <div className="lessons">
              {lessons.map((l, i) => (
                <article key={l.title} className="lesson reveal">
                  <span className="lesson-number">{i + 1}</span>
                  <h4>{l.title}</h4>
                  <p>{l.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="open-source" className="section" aria-label="Open source">
            <h2 className="section-title">Open source</h2>
            <p className="prose reveal">
              Fixes and small features I have sent to other people's projects. Most start from a bug someone reported,
              and each one comes with a test and changes as little as it can.
            </p>
            <ul className="oss">
              {contributions.map((c) => (
                <li key={c.repo} className="oss-row reveal">
                  <a href={c.url} target="_blank" rel="noreferrer">
                    <span className="oss-repo">
                      {c.repo}
                      <Icon name="arrow" />
                    </span>
                    <span className="oss-title">{c.title}</span>
                    <Status merged={c.merged} open={c.open} />
                  </a>
                </li>
              ))}
            </ul>
            <a className="more-link reveal" href={`https://github.com/pulls?q=author%3A${profile.github}+is%3Apr+-user%3A${profile.github}`} target="_blank" rel="noreferrer">
              All pull requests on GitHub <Icon name="arrow" />
            </a>
          </section>

          <section id="toolbox" className="section" aria-label="Toolbox">
            <h2 className="section-title">Toolbox</h2>
            <div className="toolbox">
              {toolbox.map((t) => (
                <div key={t.group} className="tool-group reveal">
                  <h3>{t.group}</h3>
                  <ul>
                    {t.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <footer className="footer">
            <p>
              Say hello at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
            <p className="footer-small">Built with React and Vite. Layout inspired by Brittany Chiang.</p>
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App

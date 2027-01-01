import { useEffect, useState } from 'react'
import { profile, skills, softSkills, languages, projects, timeline } from './data.js'
import { useTyping, useReveal } from './hooks.js'

const sections = ['About', 'Skills', 'Projects', 'Education', 'Contact']
const filters = ['All', 'Full Stack', 'Frontend']

function savedTheme() {
  try { return localStorage.getItem('theme') !== 'light' } catch { return true }
}

export default function App() {
  const [dark, setDark] = useState(savedTheme)
  const [menu, setMenu] = useState(false)
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const typed = useTyping(profile.roles)
  useReveal()

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch {}
  }, [dark])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function sendMail(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    const subject = encodeURIComponent(`Portfolio message from ${f.get('name')}`)
    const body = encodeURIComponent(f.get('message'))
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <div className="progress" />
      <div className="blobs" aria-hidden="true"><i /><i /><i /></div>

      <nav>
        <a className="logo" href="#top">DC<span>.</span></a>
        <button className="menu" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
        <div className={menu ? 'links open' : 'links'}>
          {sections.map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`} onClick={() => setMenu(false)}>{s}</a>
          ))}
          <button onClick={() => setDark(!dark)}>{dark ? '☀ Light' : '☾ Dark'}</button>
        </div>
      </nav>

      <main id="top">
        <header className="hero">
          <div>
            <p className="accent">Hello, I am</p>
            <h1>{profile.name}</h1>
            <h2>{typed}<span className="cursor">|</span></h2>
            <p>{profile.intro}</p>
            <div className="actions">
              <a className="btn" href="#projects">View my work</a>
              <a className="btn outline" href={profile.resume} download>Download resume</a>
            </div>
          </div>
          <img className="avatar" src="./photo.jpg" alt="Dnyaneshwari Chavan" />
        </header>

        <section id="about" className="reveal">
          <h3>About me</h3>
          <p>{profile.about}</p>
          <p className="muted">Languages: {languages.join(', ')}</p>
        </section>

        <section id="skills" className="reveal">
          <h3>Skills</h3>
          <div className="grid">
            {Object.entries(skills).map(([group, list]) => (
              <article key={group}>
                <h4>{group}</h4>
                <ul className="chips">{list.map((s) => <li key={s}>{s}</li>)}</ul>
              </article>
            ))}
            <article>
              <h4>Soft Skills</h4>
              <ul className="chips">{softSkills.map((s) => <li key={s}>{s}</li>)}</ul>
            </article>
          </div>
        </section>

        <section id="projects" className="reveal">
          <h3>Projects</h3>
          <div className="filters">
            {filters.map((f) => (
              <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="grid">
            {projects.filter((p) => filter === 'All' || p.type === filter).map((p) => (
              <article key={p.title} className="project">
                <small className="accent">{p.type}</small>
                <h4>{p.title}</h4>
                <p>{p.summary}</p>
                <ul className="chips">{p.tech.slice(0, 4).map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="actions">
                  <button onClick={() => setActive(p)}>Details</button>
                  <a href={p.link} target="_blank" rel="noreferrer">Live demo ↗</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="reveal">
          <h3>Education & Certification</h3>
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.title}>
                <small className="accent">{t.when}</small>
                <h4>{t.title}</h4>
                <p>{t.place}</p>
                <p className="muted">{t.note}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="reveal">
          <h3>Get in touch</h3>
          <form onSubmit={sendMail}>
            <input name="name" placeholder="Your name" required />
            <textarea name="message" rows="5" placeholder="Your message" required />
            <button className="btn">Send email</button>
          </form>
          <p className="actions">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>

      {active && (
        <div className="overlay" onClick={() => setActive(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={active.title} onClick={(e) => e.stopPropagation()}>
            <h3>{active.title}</h3>
            <p>{active.summary}</p>
            <ul className="points">{active.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <ul className="chips">{active.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="actions">
              <a className="btn" href={active.link} target="_blank" rel="noreferrer">Live demo</a>
              <button onClick={() => setActive(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

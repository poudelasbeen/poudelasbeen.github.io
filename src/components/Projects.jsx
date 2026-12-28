import { profile, projects } from '../data/profile.js'

export default function Projects() {
  return (
    <section className="block" id="projects">
      <div className="wrap">
        <div className="sec-head">
          <h2>Projects</h2>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub profile →</a>
        </div>
        <div className="grid">
          {projects.map((p) => (
            <a className="card" key={p.title} href={p.link} target="_blank" rel="noopener noreferrer">
              <div className="thumb">{p.letter}</div>
              <div className="body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

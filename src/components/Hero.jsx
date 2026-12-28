import { profile } from '../data/profile.js'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <span className="eyebrow">{profile.role}</span>
        <h1>
          Hi, I'm <em>{profile.name}</em>. I keep banking IT secure and resilient.
        </h1>
        <p>{profile.intro}</p>
        <div className="actions">
          <a className="btn primary" href="#/experience">View my experience</a>
          <a className="btn ghost" href="#/blog">Read my articles</a>
        </div>
      </div>
    </section>
  )
}

import { profile } from '../data/profile.js'

export default function About() {
  return (
    <section className="block" id="about">
      <div className="wrap about">
        <div>
          <div className="sec-head"><h2>About me</h2></div>
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
          <div className="chips" style={{ marginTop: 22 }}>
            {profile.interests.map((i) => <span className="chip" key={i}>{i}</span>)}
          </div>
        </div>
        <div className="stats">
          {profile.stats.map((s) => (
            <div className="stat" key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

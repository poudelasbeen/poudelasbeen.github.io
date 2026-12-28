import { skillGroups } from '../data/profile.js'

export default function Skills() {
  return (
    <section className="block" id="skills">
      <div className="wrap">
        <div className="sec-head"><h2>Skills</h2></div>
        <div className="grid">
          {skillGroups.map((g) => (
            <div className="card" key={g.title}>
              <div className="body">
                <h3>{g.title}</h3>
                <div className="chips">
                  {g.items.map((item) => <span className="chip" key={item}>{item}</span>)}
                </div>
                {g.note && <p className="meta" style={{ marginTop: 8 }}>{g.note}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

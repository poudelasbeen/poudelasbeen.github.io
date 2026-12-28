import { experience } from '../data/profile.js'

export default function Experience() {
  return (
    <section className="block" id="experience">
      <div className="wrap">
        <div className="sec-head"><h2>Work experience</h2></div>
        <div className="timeline">
          {experience.map((job) => (
            <div className="t-item" key={job.date}>
              <div className="t-date">{job.date}</div>
              <div className="t-body">
                <h3>{job.title}</h3>
                <div className="t-org">{job.org}</div>
                <ul>
                  {job.points.map((pt, i) => (
                    <li key={i}>
                      {pt.label ? <><b>{pt.label}:</b> </> : null}
                      {pt.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

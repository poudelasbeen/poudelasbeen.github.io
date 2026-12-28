import { education, certifications } from '../data/profile.js'

function List({ items }) {
  return (
    <ul className="plain">
      {items.map((it) => (
        <li key={it.title}>
          <b>{it.title}</b>
          <span>{it.detail}</span>
        </li>
      ))}
    </ul>
  )
}

export default function EducationCerts() {
  return (
    <section className="block" id="education">
      <div className="wrap two-col">
        <div>
          <div className="sec-head"><h2>Education</h2></div>
          <List items={education} />
        </div>
        <div>
          <div className="sec-head"><h2>Certifications</h2></div>
          <List items={certifications} />
        </div>
      </div>
    </section>
  )
}

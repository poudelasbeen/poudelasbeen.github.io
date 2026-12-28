import { profile } from '../data/profile.js'

export default function Contact() {
  return (
    <section className="block" id="contact">
      <div className="wrap contact">
        <h2>Let's connect</h2>
        <p>Interested in working together, or want to talk about IT and information security? Send me an email.</p>
        <a className="btn primary" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
        <p className="meta" style={{ marginTop: 22 }}>{profile.location}</p>
      </div>
    </section>
  )
}

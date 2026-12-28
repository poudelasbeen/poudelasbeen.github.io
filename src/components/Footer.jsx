import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span>{profile.location}</span>
      </div>
    </footer>
  )
}

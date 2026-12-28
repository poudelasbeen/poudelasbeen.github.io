import { useState } from 'react'
import { profile } from '../data/profile.js'

const links = [
  ['About', '#/about'],
  ['Experience', '#/experience'],
  ['Skills', '#/skills'],
  ['Projects', '#/projects'],
  ['Blog', '#/blog'],
  ['Contact', '#/contact'],
]

export default function Header({ route, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [first, last] = profile.name.split(' ')
  const onBlogPages = route.name === 'blog' || route.name === 'post'

  return (
    <header className="site">
      <div className="wrap nav">
        <a className="logo" href="#/">
          {first}
          <span>{last}</span>
        </a>

        <ul
          id="nav-list"
          className={open ? 'open' : ''}
          onClick={(e) => { if (e.target.tagName === 'A') setOpen(false) }}
        >
          {links.map(([label, href]) => (
            <li key={label}>
              <a href={href} className={label === 'Blog' && onBlogPages ? 'active' : ''}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <button className="icon-btn" onClick={onToggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? '☀' : '☾'}
            </button>
          </li>
        </ul>

        <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          ☰
        </button>
      </div>
    </header>
  )
}

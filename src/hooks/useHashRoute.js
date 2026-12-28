import { useEffect, useState } from 'react'

// Hash routing works on every static host (no server rewrite rules needed).
//   #/           -> home
//   #/about      -> home, scrolled to the #about section
//   #/blog       -> blog list
//   #/post/slug  -> single article
function parse() {
  const path = window.location.hash.replace(/^#\/?/, '')
  if (path === 'blog') return { name: 'blog', key: 'blog' }
  if (path.startsWith('post/')) {
    return { name: 'post', slug: decodeURIComponent(path.slice(5)), key: path }
  }
  return { name: 'home', section: path || null, key: 'home:' + path }
}

export default function useHashRoute() {
  const [route, setRoute] = useState(parse)
  useEffect(() => {
    const onChange = () => setRoute(parse())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

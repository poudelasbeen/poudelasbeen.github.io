import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Blog from './pages/Blog.jsx'
import Post from './pages/Post.jsx'
import useHashRoute from './hooks/useHashRoute.js'
import useTheme from './hooks/useTheme.js'

export default function App() {
  const route = useHashRoute()
  const [theme, toggleTheme] = useTheme()

  // Scroll to the requested section, or to the top on page changes.
  useEffect(() => {
    if (route.name === 'home' && route.section) {
      const el = document.getElementById(route.section)
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [route.key])

  return (
    <>
      <Header route={route} theme={theme} onToggleTheme={toggleTheme} />
      {route.name === 'blog' && <Blog />}
      {route.name === 'post' && <Post slug={route.slug} />}
      {route.name === 'home' && <Home />}
      <Footer />
    </>
  )
}

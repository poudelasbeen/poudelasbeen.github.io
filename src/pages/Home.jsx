import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Experience from '../components/Experience.jsx'
import Skills from '../components/Skills.jsx'
import EducationCerts from '../components/EducationCerts.jsx'
import Projects from '../components/Projects.jsx'
import LatestPosts from '../components/LatestPosts.jsx'
import Contact from '../components/Contact.jsx'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <EducationCerts />
      <Projects />
      <LatestPosts />
      <Contact />
    </main>
  )
}

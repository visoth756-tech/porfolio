import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Build from './components/Build.jsx'
import Learning from './components/Learning.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        {/* <Experience /> */}
        <Skills />
        <Projects />
        <Build />
        <Learning />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

import { useLanguage } from './i18n/useLanguage'
import './components/Landing.css'
import { About } from './components/About'
import { Achievements } from './components/Achievements'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Technologies } from './components/Technologies'

function App() {
  const { ui } = useLanguage()
  return (
    <>
      <a className="skip-link" href="#conteudo">{ui.skip}</a>
      <Navbar />
      <main className="container" id="conteudo" tabIndex={-1}>
        <Hero />

        <About />

        <Technologies />

        <Experience />

        <Education />

        <Certifications />

        <Achievements />

        <Projects />

        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

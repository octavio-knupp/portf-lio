import './components/Landing.css'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Technologies } from './components/Technologies'

function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Navbar />
      <main className="container" id="conteudo" tabIndex={-1}>
        <Hero />

        <About />

        <Technologies />

        <Experience />

        <Projects />

        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

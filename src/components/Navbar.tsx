import { useRef, useState } from 'react'
import { anchors, contact } from '../data/contact'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  function closeMenu() {
    setOpen(false)
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open && toggle.current?.offsetWidth) {
        closeMenu()
        toggle.current.focus()
      }
    }}>
      <div className="container navbar">
        <a className="wordmark" href={anchors.home} onClick={closeMenu}>
          <span aria-hidden="true">&lt;/&gt;</span> Octavio Lucio
        </a>
        <button
          className="menu-toggle action"
          ref={toggle}
          type="button"
          aria-controls="site-menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
        <nav id="site-menu" className="site-menu" aria-label="Navegação principal" data-open={open}>
          <a href={anchors.home} onClick={closeMenu}>Início</a>
          <a href={anchors.about} onClick={closeMenu}>Sobre</a>
          <a href={anchors.technologies} onClick={closeMenu}>Tecnologias</a>
          <a href={anchors.experience} onClick={closeMenu}>Experiência</a>
          <a href={anchors.projects} onClick={closeMenu}>Projetos</a>
          <a href={anchors.contact} onClick={closeMenu}>Contato</a>
          {contact.resume && <a className="action" href={contact.resume} onClick={closeMenu}>Currículo</a>}
        </nav>
      </div>
    </header>
  )
}

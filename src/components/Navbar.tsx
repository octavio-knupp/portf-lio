import { locales } from '../i18n/content'
import { useLanguage } from '../i18n/useLanguage'
import { useEffect, useRef, useState } from 'react'
import { anchors } from '../data/contact'

export function Navbar() {
  const { ui, locale, setLocale, achievementCopy, education, certificationCopy } = useLanguage()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  function closeMenu() {
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const mobile = window.matchMedia('(max-width: 72rem)')
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeMenu()
    }
    document.addEventListener('pointerdown', dismiss)
    mobile.addEventListener('change', closeMenu)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      mobile.removeEventListener('change', closeMenu)
    }
  }, [open])

  return (
    <header className="site-header" ref={header} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
    }} onKeyDown={(event) => {
      if (event.key === 'Escape' && open && toggle.current?.offsetWidth) {
        closeMenu()
        toggle.current.focus()
      }
    }}>
      <div className="container navbar">
        <a className="wordmark" aria-label="Octavio Lucio" href={anchors.home} onClick={closeMenu}>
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
          {open ? ui.close : ui.menu}
        </button>
        <nav id="site-menu" className="site-menu" aria-label={ui.nav} data-open={open}>
          <a href={anchors.home} onClick={closeMenu}>{ui.home}</a>
          <a href={anchors.about} onClick={closeMenu}>{ui.about}</a>
          <a href={anchors.technologies} onClick={closeMenu}>{ui.skills}</a>
          <a href={anchors.experience} onClick={closeMenu}>{ui.experience}</a>
          <a href={anchors.education} onClick={closeMenu}>{education.navLabel}</a>
          <a href={anchors.certifications} onClick={closeMenu}>{certificationCopy.nav}</a>
          <a href={anchors.achievements} onClick={closeMenu}>{achievementCopy.nav}</a>
          <a href={anchors.projects} onClick={closeMenu}>{ui.projects}</a>
          <a href={anchors.contact} onClick={closeMenu}>{ui.contact}</a>
        </nav>
        <div className="language-switch" role="group" aria-label={ui.language}>
          {locales.map((code) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={locale === code}
              onClick={() => setLocale(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}

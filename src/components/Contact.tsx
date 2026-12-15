import { useLanguage } from '../i18n/useLanguage'
import { ContactIcon } from './ContactIcon'
import { ResumeLinks } from './ResumeLinks'
import './Contact.css'

export function Contact() {
  const { ui, contactChannels } = useLanguage()
  return (
    <section className="contact" id="contato" aria-labelledby="contato-titulo">
      <h2 id="contato-titulo">{ui.talk}</h2>
      <p>{ui.available}</p>

      <ul className="contact-grid" role="list">
        {contactChannels.map(({ id, label, href }) => {
          const content = <><ContactIcon channel={id} />{label}</>

          return (
            <li key={id}>
              {href ? (
                <a className="contact-card" href={href}>{content}</a>
              ) : (
                <span className="contact-card">{content} ({ui.unavailable})</span>
              )}
            </li>
          )
        })}
      </ul>
      <ResumeLinks includeAlternative />
    </section>
  )
}

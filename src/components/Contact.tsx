import { contactChannels } from '../data/contact'
import { ContactIcon } from './ContactIcon'
import './Contact.css'

export function Contact() {
  return (
    <section className="contact" id="contato" aria-labelledby="contato-titulo">
      <h2 id="contato-titulo">Vamos conversar?</h2>
      <p>Estou aberto a novas oportunidades profissionais, projetos e conexões na área de tecnologia.</p>

      <ul className="contact-grid" role="list">
        {contactChannels.map(({ id, label, href }) => {
          const content = <><ContactIcon channel={id} />{label}</>

          return (
            <li key={id}>
              {href ? (
                <a className="contact-card" href={href}>{content}</a>
              ) : (
                <span className="contact-card">{content} (indisponível)</span>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

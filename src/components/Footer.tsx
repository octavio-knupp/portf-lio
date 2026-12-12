import { anchors, contactChannels } from '../data/contact'
import { ContactIcon } from './ContactIcon'
import './Footer.css'

const copyrightYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <div className="footer-credits">
          <a className="wordmark" href={anchors.home}>
            <span aria-hidden="true">&lt;/&gt;</span> Octavio Lucio
          </a>
          <p>© {copyrightYear} Octavio Lucio. Desenvolvido com React e TypeScript.</p>
        </div>

        <div className="footer-actions">
          {contactChannels.map(({ id, label, href }) => href && (
            <a className="action footer-social" href={href} key={id} aria-label={label}>
              <ContactIcon channel={id} />
            </a>
          ))}
          <a className="action" href={anchors.home}>
            <span aria-hidden="true">↑</span> Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  )
}

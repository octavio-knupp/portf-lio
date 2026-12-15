import { useLanguage } from '../i18n/useLanguage'
import { anchors } from '../data/contact'
import { ContactIcon } from './ContactIcon'
import './Footer.css'

const copyrightYear = new Date().getFullYear()

export function Footer() {
  const { ui, contactChannels } = useLanguage()
  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <div className="footer-credits">
          <a className="wordmark" href={anchors.home}>
            <span aria-hidden="true">&lt;/&gt;</span> Octavio Lucio
          </a>
          <p>© {copyrightYear} Octavio Lucio. {ui.credits}</p>
        </div>

        <div className="footer-actions">
          {contactChannels.map(({ id, label, href }) => href && (
            <a className="action footer-social" href={href} key={id} aria-label={label}>
              <ContactIcon channel={id} />
            </a>
          ))}
          <a className="action" href={anchors.home}>
            <span aria-hidden="true">↑</span> {ui.top}
          </a>
        </div>
      </div>
    </footer>
  )
}

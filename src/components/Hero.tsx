import { useLanguage } from '../i18n/useLanguage'
import { anchors, contact } from '../data/contact'
import { ResumeLinks } from './ResumeLinks'

export function Hero() {
  const { profile, ui } = useLanguage()
  return (
    <section className="hero" id="inicio" aria-labelledby="inicio-titulo">
      <div className="hero-copy">
        <h1 id="inicio-titulo">
          Octavio Henrique <span>Knupp Lucio</span>
        </h1>
        <p className="hero-role">{profile.hero.role}</p>
        <p className="hero-description">{profile.hero.description}</p>
        <div className="hero-actions">
          <a className="action action-primary" href={anchors.projects}>{ui.view}</a>
          {contact.linkedin && <a className="action" href={contact.linkedin}>LinkedIn</a>}
          <ResumeLinks />
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="code-window">
          <div className="code-header">
            <span className="code-dots"><i /><i /><i /></span>
            <span>{ui.file}</span>
          </div>
          <pre className="code-content"><code>
            <span className="code-comment"># {profile.about.highlights.automation.title}</span>{'\n\n'}
            <span className="code-keyword">def</span>{' '}{ui.filter}{':\n'}
            {'    '}<span className="code-keyword">return</span>{' [\n'}
            {'        item '}<span className="code-keyword">for</span>{' item '}
            <span className="code-keyword">in</span>{' '}{ui.items}{'\n'}
            {'        '}<span className="code-keyword">if</span>{' item['}
            <span className="code-string">"status"</span>{'] == '}
            <span className="code-string">"{ui.pending}"</span>{'\n'}
            {'    ]'}
          </code></pre>
        </div>
      </div>
    </section>
  )
}

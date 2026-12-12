import { anchors, contact } from '../data/contact'

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="inicio-titulo">
      <div className="hero-copy">
        <h1 id="inicio-titulo">
          Octavio Henrique <span>Knupp Lucio</span>
        </h1>
        <p className="hero-role">Desenvolvedor Python | Backend | RPA</p>
        <p className="hero-description">
          Desenvolvo automações, integrações e soluções que otimizam processos e geram resultados reais.
        </p>
        <div className="hero-actions">
          <a className="action action-primary" href={anchors.projects}>Ver projetos</a>
          {contact.linkedin && <a className="action" href={contact.linkedin}>LinkedIn</a>}
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="code-window">
          <div className="code-header">
            <span className="code-dots"><i /><i /><i /></span>
            <span>automacao.py</span>
          </div>
          <pre className="code-content"><code>
            <span className="code-comment"># Automação de processos</span>{'\n\n'}
            <span className="code-keyword">def</span>{' filtrar_pendentes(itens):\n'}
            {'    '}<span className="code-keyword">return</span>{' [\n'}
            {'        item '}<span className="code-keyword">for</span>{' item '}
            <span className="code-keyword">in</span>{' itens\n'}
            {'        '}<span className="code-keyword">if</span>{' item['}
            <span className="code-string">"status"</span>{'] == '}
            <span className="code-string">"pendente"</span>{'\n'}
            {'    ]'}
          </code></pre>
        </div>
      </div>
    </section>
  )
}

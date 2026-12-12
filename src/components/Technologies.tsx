import { technologyGroups } from '../data/technologies'
import './Technologies.css'

export function Technologies() {
  return (
    <section className="technologies" id="tecnologias" aria-labelledby="tecnologias-titulo">
      <h2 id="tecnologias-titulo">Tecnologias e competências</h2>
      <p>Ferramentas e tecnologias que utilizo no desenvolvimento de soluções.</p>

      {technologyGroups.map(({ title, items, featured }) => (
        <div className="technology-group" data-featured={featured} key={title}>
          <h3>{title}</h3>
          <ul className="technology-grid" role="list">
            {items.map((technology) => (
              <li className="technology-card" key={technology.name}>
                {'iconFile' in technology ? (
                  <img src={import.meta.env.BASE_URL + 'icons/' + technology.iconFile} alt="" />
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={technology.iconPath} />
                  </svg>
                )}
                <span>{technology.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

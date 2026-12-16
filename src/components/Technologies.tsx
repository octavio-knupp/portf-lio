import { useLanguage } from '../i18n/useLanguage'
import './Technologies.css'

export function Technologies() {
  const { technologyCopy, technologyGroups } = useLanguage()
  return (
    <section className="technologies" id="tecnologias" aria-labelledby="tecnologias-titulo">
      <h2 id="tecnologias-titulo">{technologyCopy.title}</h2>
      <p>{technologyCopy.intro}</p>

      <div className="technology-groups">
        {technologyGroups.map(({ title, items, secondary }) => (
          <div className="technology-group" data-secondary={secondary} key={title}>
            <h3>{title}</h3>
            <ul className="technology-grid" role="list">
              {items.map((technology) => (
                <li className="technology-card" data-primary={technology.primary} key={technology.name}>
                  {'iconFile' in technology ? (
                    <img src={import.meta.env.BASE_URL + 'icons/' + technology.iconFile} width="26" height="26" alt="" decoding="async" />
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
      </div>
    </section>
  )
}

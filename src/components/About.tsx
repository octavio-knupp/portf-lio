import { useLanguage } from '../i18n/useLanguage'
import './About.css'

export function About() {
  const { profile } = useLanguage()
  const { about } = profile
  const highlights = [
    {
      ...about.highlights.automation,
      icon: 'M4 7h14m-3-3 3 3-3 3M20 17H6m3-3-3 3 3 3',
    },
    {
      ...about.highlights.recognition,
      icon: 'M7 3h10v6a5 5 0 0 1-10 0ZM7 5H3v1a5 5 0 0 0 5 5m9-6h4v1a5 5 0 0 1-5 5m-4 3v6m-4 1h8',
    },
    {
      ...about.highlights.learning,
      icon: 'm2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v7',
    },
  ]
  return (
    <section className="about" id="sobre" aria-labelledby="sobre-titulo">
      <h2 id="sobre-titulo">{about.title}</h2>
      <div className="about-layout">
        <div className="about-copy">
          <p>{about.introduction}</p>
          <p>{about.work}</p>
          <p>{about.practice}</p>
        </div>
        <ul className="about-highlights" role="list">
          {highlights.map(({ title, text, icon }) => (
            <li key={title}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={icon} />
              </svg>
              <div>
                <strong>{title}</strong>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

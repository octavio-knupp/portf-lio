import { useLanguage } from '../i18n/useLanguage'
import './Achievements.css'

export function Achievements() {
  const { achievementCopy, achievements } = useLanguage()
  return (
    <section id="conquistas" aria-labelledby="conquistas-titulo">
      <h2 id="conquistas-titulo">{achievementCopy.title}</h2>
      {achievements.map((award) => (
        <article className="achievement-card" key={award.id}>
          <div className="achievement-rank">
            <svg
              width="32" height="32" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true"
            >
              <path d="M7 3h10v6a5 5 0 0 1-10 0ZM7 5H3v1a5 5 0 0 0 5 5m9-6h4v1a5 5 0 0 1-5 5m-4 3v6m-4 1h8" />
            </svg>
            {award.placement}
          </div>
          <div className="achievement-info">
            <h3>{award.title} <time>{award.year}</time></h3>
            <strong>{award.event} · {award.organization}</strong>
            <p>{award.type}</p>
            {award.description && <p>{award.description}</p>}
            {award.photos?.map(({ src, alt }) => (
              <img key={src} src={src} alt={alt} loading="lazy" />
            ))}
            {award.documents?.map(({ href, label }) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </div>
        </article>
      ))}
    </section>
  )
}

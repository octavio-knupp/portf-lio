import { useLanguage } from '../i18n/useLanguage'
import {
  summarizeHours,
  type Certification,
} from '../data/certifications'
import './Certifications.css'

function CertificationCard({ entry }: { entry: Certification }) {
  const { certificationCopy: copy, hours } = useLanguage()
  return (
    <article className="certification-card" data-featured={entry.featured}>
      <div className="certification-meta">
        <span>{entry.kind === 'volunteering' ? copy.volunteer : entry.featured ? copy.featured : entry.issuer}</span>
        <span data-status={entry.status}>{copy.status[entry.status]}</span>
      </div>
      <h3>{entry.title}</h3>
      <p className="certification-facts">
        {[
          (entry.featured || entry.kind === 'volunteering') && entry.issuer,
          hours.format(entry.hours),
          entry.kind === 'course' && entry.lessons && `${entry.lessons} ${copy.lessons}`,
          entry.status === 'completed' && entry.period,
        ].filter(Boolean).join(' · ')}
      </p>
      {entry.kind === 'volunteering' && <p>{copy.organizer} · {entry.organizer}</p>}
      <p>{entry.description}</p>
      {entry.kind === 'course' && (
        <details>
          <summary>{copy.topics} ({entry.topics.length})</summary>
          <ul className="project-tags" role="list">
            {entry.topics.map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
        </details>
      )}
      {entry.status === 'completed' && entry.credential && (
        <p className="credential">{copy.credential} · <code>{entry.credential}</code></p>
      )}
      {entry.status === 'completed' && entry.certificateUrl && (
        <a href={entry.certificateUrl} aria-label={`${copy.certificate} — ${entry.title}`}>
          {copy.certificate}
        </a>
      )}
    </article>
  )
}

export function Certifications() {
  const { certificationCopy: copy, certifications, hours } = useLanguage()
  const totals = summarizeHours(certifications)
  return (
    <section id="cursos" aria-labelledby="cursos-titulo">
      <h2 id="cursos-titulo">{copy.title}</h2>
      <dl className="certification-totals">
        {Object.entries(totals).map(([key, value]) => (
          <div key={key}>
            <dt>{copy.totals[key as keyof typeof totals]}</dt>
            <dd>{hours.format(value)}</dd>
          </div>
        ))}
      </dl>
      <div className="certification-grid">
        {certifications.map((entry) => <CertificationCard key={entry.id} entry={entry} />)}
      </div>
    </section>
  )
}

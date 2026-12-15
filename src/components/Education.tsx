import { useLanguage } from '../i18n/useLanguage'
import './Education.css'

export function Education() {
  const { education } = useLanguage()
  const { title, degree, institution, status, start, expectedEnd, subjectsTitle, subjects } = education

  return (
    <section id="formacao" aria-labelledby="formacao-titulo">
      <h2 id="formacao-titulo">{title}</h2>
      <article className="education-card">
        <div className="education-heading">
          <div className="education-institution">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              <path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v7" />
            </svg>
            {institution}
          </div>
          <span className="education-status">{status}</span>
        </div>
        <h3>{degree}</h3>
        <p>
          <time dateTime={start.date}>{start.label}</time> · <time dateTime={expectedEnd.date}>{expectedEnd.label}</time>
        </p>
        <h4>{subjectsTitle}</h4>
        <ul>
          {subjects.map((subject) => <li key={subject}>{subject}</li>)}
        </ul>
      </article>
    </section>
  )
}

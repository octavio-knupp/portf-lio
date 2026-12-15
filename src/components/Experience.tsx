import { useLanguage } from '../i18n/useLanguage'
import './Experience.css'

export function Experience() {
  const { experiences, experienceTitle } = useLanguage()
  return (
    <section className="experience" id="experiencia" aria-labelledby="experiencia-titulo">
      <h2 id="experiencia-titulo">{experienceTitle}</h2>

      <ol className="experience-timeline" role="list">
        {experiences.map(({ id, company, role, period, location, workMode, employmentType, responsibilities, project }) => (
          <li className="experience-entry" key={id}>
            <article className="experience-card">
              <div className="experience-heading">
                <div>
                  <h3>{role} · {company}</h3>
                  <p>{location} · {workMode} · {employmentType}</p>
                </div>
                <span>{period}</span>
              </div>
              <ul className="experience-responsibilities">
                {responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>

              {project && (
                <div className="experience-achievement">
                  <h4>{project.title}</h4>
                  <p>{project.summary}</p>
                  <dl className="experience-details">
                    {project.details.map(({ title, text }) => (
                      <div key={title}>
                        <dt>{title}</dt>
                        <dd>{text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}

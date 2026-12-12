import { experiences } from '../data/experiences'
import './Experience.css'

export function Experience() {
  return (
    <section className="experience" id="experiencia" aria-labelledby="experiencia-titulo">
      <h2 id="experiencia-titulo">Experiência profissional</h2>

      <ol className="experience-timeline" role="list">
        {experiences.map(({ id, role, responsibilities, achievement, technologies }) => (
          <li className="experience-entry" key={id}>
            <article className="experience-card">
              <h3>{role}</h3>
              <ul className="experience-responsibilities">
                {responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>

              {achievement && (
                <div className="experience-achievement">
                  <h4>Realização em destaque</h4>
                  <p>{achievement}</p>
                </div>
              )}

              <ul className="experience-tags" role="list" aria-label="Tecnologias utilizadas">
                {technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}

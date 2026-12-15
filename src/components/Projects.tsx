import { useLanguage } from '../i18n/useLanguage'
import { githubProjectsUrl } from '../data/projects'
import './Projects.css'

export function Projects() {
  const { projectCopy, projects } = useLanguage()
  return (
    <section className="projects" id="projetos" aria-labelledby="projetos-titulo">
      <h2 id="projetos-titulo">{projectCopy.title}</h2>
      <ul className="projects-grid" role="list">
        {projects.map(({ id, name, description, technologies, image, codeUrl, demoUrl }) => (
          <li className="project-card" key={id}>
            <article>
              <div className="project-preview">
                {image ? (
                  <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
                ) : (
                  <span className="project-preview-empty">{projectCopy.previewUnavailable}</span>
                )}
              </div>
              <div className="project-content">
                <h3>{name}</h3>
                {description && <p>{description}</p>}
                {!!technologies?.length && (
                  <ul className="project-tags" role="list" aria-label={projectCopy.technologies}>
                    {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                )}
                {(codeUrl || demoUrl) && (
                  <div className="project-actions">
                    {demoUrl && (
                      <a
                        className="action action-primary"
                        href={demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={projectCopy.demo + ' — ' + name}
                      >
                        {projectCopy.demo}
                      </a>
                    )}
                    {codeUrl && (
                      <a
                        className="action"
                        href={codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={projectCopy.code + ' — ' + name}
                      >
                        {projectCopy.code}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>

      <a className="action projects-github" href={githubProjectsUrl} target="_blank" rel="noopener noreferrer">
        {projectCopy.github}
      </a>
    </section>
  )
}

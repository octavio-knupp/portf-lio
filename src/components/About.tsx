import './About.css'

const highlights = [
  {
    label: 'Automação de processos (RPA)',
    icon: 'M4 7h14m-3-3 3 3-3 3M20 17H6m3-3-3 3 3 3',
  },
  {
    label: 'Desenvolvimento backend e integração de sistemas',
    icon: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16',
  },
  {
    label: 'Engenharia de Software',
    icon: 'm2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v7',
  },
]

export function About() {
  return (
    <section className="about" id="sobre" aria-labelledby="sobre-titulo">
      <h2 id="sobre-titulo">Sobre mim</h2>
      <div className="about-layout">
        <div className="about-copy">
          <p>
            Sou desenvolvedor Python e estudante de Engenharia de Software no UniBrasil,
            com experiência no desenvolvimento e manutenção de automações RPA em ambientes de produção.
          </p>
          <p>
            Atuo com integração de sistemas, processamento de dados e automação de processos,
            buscando desenvolver soluções eficientes, confiáveis e de fácil manutenção.
          </p>
        </div>
        <ul className="about-highlights" role="list">
          {highlights.map(({ label, icon }) => (
            <li key={label}>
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
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

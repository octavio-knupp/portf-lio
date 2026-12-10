import './App.css'

function App() {
  return (
    <main>
      <section id="center" aria-labelledby="inicio-titulo">
        <h1 id="inicio-titulo">Octavio Henrique Knupp Lucio</h1>
        <p>Desenvolvedor Python</p>
        <p>Trabalho com automações RPA e tenho interesse em backend.</p>
      </section>

      <section className="about" aria-labelledby="sobre-titulo">
        <h2 id="sobre-titulo">Sobre mim</h2>
        <p>
          Tenho experiência com Python e automação de processos (RPA).
          Curso Engenharia de Software e quero aprofundar meus conhecimentos
          em desenvolvimento backend.
        </p>
      </section>

            <section className="about" aria-labelledby="tecnologias-titulo">
        <h2 id="tecnologias-titulo">Tecnologias</h2>

        <h3>Experiência</h3>
        <ul>
          <li className="language-icon">
            <img src={`${import.meta.env.BASE_URL}icons/python.svg`} alt="Python" />
          </li>
          <li>Automação de processos (RPA)</li>
        </ul>

        <h3>Vivência acadêmica</h3>
        <ul className="language-icons" role="list">
          <li><img src={`${import.meta.env.BASE_URL}icons/csharp.svg`} alt="C#" /></li>
          <li><img src={`${import.meta.env.BASE_URL}icons/php.svg`} alt="PHP" /></li>
          <li><img src={`${import.meta.env.BASE_URL}icons/java.svg`} alt="Java" /></li>
          <li><img src={`${import.meta.env.BASE_URL}icons/javascript.svg`} alt="JavaScript" /></li>
        </ul>

        <h3>Ferramentas deste portfólio</h3>
        <ul className="language-icons" role="list">
          <li><img src={`${import.meta.env.BASE_URL}icons/react.svg`} alt="React" /></li>
          <li><img src={`${import.meta.env.BASE_URL}icons/typescript.svg`} alt="TypeScript" /></li>
          <li><img src={`${import.meta.env.BASE_URL}icons/vitejs.svg`} alt="Vite" /></li>
          <li><img src={`${import.meta.env.BASE_URL}icons/css3.svg`} alt="CSS" /></li>
        </ul>
      </section>
    </main>
  )
}

export default App

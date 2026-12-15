# Portfólio 2.0 · Octavio Knupp

[Portfólio público](https://octavio-knupp.vercel.app/) em português brasileiro e inglês americano. A página apresenta experiência profissional, formação, cursos, voluntariado, conquistas, tecnologias, projetos pessoais e currículos.

## Executar localmente

Use Node.js e npm compatíveis com o Vite 8. O projeto foi testado com Node.js 26.13.1 e npm 11.20.0. Na raiz do repositório, execute

```sh
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite. Para verificar a versão de produção, execute na ordem

```sh
npm run lint
npm run build
npm test
npm audit
git diff --check
npm run preview
```

O build executa a verificação do TypeScript e grava os arquivos em `dist/`. O teste depende desse build e confere traduções, metadados, sitemap, robots e integridade básica dos currículos. A prévia local não aplica os cabeçalhos e redirecionamentos da Vercel.

## Arquitetura

- React 19, TypeScript em modo estrito, Vite, CSS responsivo e Oxlint. Inter e JetBrains Mono são servidas localmente em WOFF2, com licenças em `public/fonts/`.
- `src/App.tsx` organiza as seções. `src/components/` contém componentes e estilos. `src/index.css` define o tema, foco, espaçamentos e animações.
- `src/data/` concentra os dados compartilhados. `src/i18n/content.ts` combina esses dados com os textos de cada idioma. A preferência fica em `localStorage` na chave `portfolio.locale`. Sem preferência, o navegador seleciona inglês para idiomas iniciados por `en` e português nos demais casos.
- `public/` contém as imagens, os ícones, os currículos e as demonstrações estáticas. A aplicação Next Pay é externa.

## Atualizar conteúdo

Edite os textos em `src/i18n/pt-BR.json` e `src/i18n/en-US.json` usando as mesmas chaves. Vincule novos campos às funções de `src/data/`. Preserve nomes próprios, IDs e URLs compartilhados. Execute o build e os testes após as alterações.

| Conteúdo | Como atualizar |
| --- | --- |
| Cursos e certificados | Em `src/data/certifications.ts`, adicione um ID único, tipo, instituição, horas numéricas e textos localizados. Use `course` com tópicos ou `volunteering` com organizador. Para `completed`, informe período e, se disponíveis, `credential` e `certificateUrl` (HTTPS oficial ou caminho a partir de `public/`, como `/certificates/arquivo.pdf`). Para `ongoing`, omita certificado e conclusão. As horas são calculadas automaticamente. |
| Conquistas | Adicione um objeto em `src/data/achievements.ts` com ID, título, ano, evento, organização e tipo. Preencha `placement`, `photos` com `src` e `alt`, ou `documents` com `href` e `label` quando aplicável. Localize os textos e publique apenas material autorizado. |
| Projetos | Em `src/data/projects.ts`, use ID estável, nome, descrição, tecnologias, imagem com dimensões reais e texto alternativo, `demoUrl` e `codeUrl`. Coloque as prévias em `public/projects/`. Confira a demo e o código antes da publicação. |
| Contatos | Edite `src/data/contact.ts` e `src/data/publicProfiles.ts`. Os perfis também alimentam o JSON-LD. |

### Currículos

Substitua os PDFs em `public/resumes/` mantendo os nomes definidos em `src/data/resumes.json`.

- `octavio-knupp-curriculo-pt-br.pdf`
- `octavio-knupp-resume-en-us.pdf`

Recarregue a página em desenvolvimento ou gere um novo build para publicar. O Vite verifica o início e o final de cada PDF antes de habilitar os links. O Hero usa o idioma ativo e Contato oferece as versões disponíveis. Revise os dados pessoais antes de publicar. Os arquivos são públicos mesmo com a diretiva `noindex`.

## SEO e Vercel

O Vite inclui os metadados PT-BR e o JSON-LD Person no HTML inicial. A troca de idioma atualiza título, descrição, Open Graph e Twitter Cards. Uma única URL atende aos dois idiomas. O conteúdo das seções depende do JavaScript. Veja o [guia do Search Console](docs/search-console.md).

1. Na Vercel, importe o repositório com a raiz do projeto, preset Vite, comando `npm run build` e saída `dist`. Use uma versão de Node.js compatível com o lockfile.
2. O endereço padrão é `https://octavio-knupp.vercel.app/`. Se mudar, configure `PORTFOLIO_SITE_URL` em Production com a origem HTTPS oficial, sem caminho, consulta ou fragmento. O build gera canonical, URLs sociais, sitemap e robots com essa origem.
3. Antes de promover uma prévia autorizada, valide os cabeçalhos de `vercel.json`, a imagem `/social-card.png`, as duas línguas, os PDFs e as rotas diretas da Barbearia em `/demos/barbearia-vintage/`, inclusive `agendar/`, `servicos/` e `perfil/`. Confira também `/demos/lucio-gesso/index.html`.
4. Depois da publicação, confira `/robots.txt`, `/sitemap.xml`, as prévias sociais e a inspeção de URL. Nunca inclua segredos em variáveis expostas ao navegador.

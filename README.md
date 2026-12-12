# Portfólio de Octavio Henrique Knupp Lucio

Portfólio de um desenvolvedor Python com experiência em automação RPA e integração de sistemas. O site apresenta minha trajetória, minhas competências e projetos como Barbearia Vintage, Lucio Gesso e Next Pay.

O portfólio é uma aplicação de página única em React, TypeScript, Vite e CSS, com navegação por âncoras, layout responsivo e suporte à preferência por movimento reduzido. Os dados são estáticos e ficam no repositório.

## Executar localmente

Use Node.js 22.12+ na linha 22 ou uma versão LTS mais recente compatível com o Vite, como Node.js 24.

```sh
npm ci
npm run dev
```

Abra o endereço indicado no terminal. No PowerShell, use `npm.cmd` no lugar de `npm` se a execução de `npm.ps1` estiver bloqueada.

## Verificar e compilar

```sh
npm run lint
npm audit
npm run build
npm run preview
```

O build verifica o TypeScript e gera a versão estática em `dist/`. A prévia serve esse resultado localmente.

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `src/components/` | Navbar, Hero, seções do portfólio e rodapé, com estilos por componente |
| `src/data/` | Contatos, projetos, tecnologias e experiências |
| `src/index.css` | Paleta, tipografia, layout e regras compartilhadas de acessibilidade |
| `public/icons/` e `public/projects/` | Ícones de tecnologias e capturas usadas nos cards |
| `public/demos/` | Demonstrações estáticas da Barbearia Vintage e da Lucio Gesso e páginas com o código |
| `vite.config.ts` e `vercel.json` | Configuração de build, metadados e resolução dos caminhos da demonstração |

## Atualizar conteúdo

- **Projetos.** Adicione um item com `id` único e `name` em `src/data/projects.ts`. Preencha a descrição, as tecnologias e os links verificados em `codeUrl` e `demoUrl`. Cada botão aparece quando o respectivo link está cadastrado.
- **Capturas.** Coloque uma imagem WebP em `public/projects/`. Em `image`, informe `src` com `import.meta.env.BASE_URL + 'projects/nome.webp'`, texto alternativo em `alt` e as dimensões originais em `width` e `height`.
- **Contato e currículo.** Atualize `src/data/contact.ts`. O campo `resume` aceita o caminho de um PDF público ou um link confirmado.
- **Apresentação e experiência.** Edite `Hero.tsx`, `About.tsx`, `src/data/experiences.ts` e `src/data/technologies.ts` conforme o conteúdo. Se o nome, a área ou a descrição mudarem, atualize também os metadados em `index.html` e a imagem social em `public/social-card.png`.

As duas demos locais são publicadas como arquivos estáticos do próprio portfólio. A Barbearia usa uma exportação Next.js com caminho-base `/demos/barbearia-vintage`. Ao atualizar a demo, preserve esse caminho, a navegação das páginas internas e a configuração demonstrativa do agendamento. A Next Pay usa Django e fica vinculada ao repositório de código até que exista um endereço público para o backend.

## Preparar a publicação na Vercel

Use o preset **Vite** e o diretório de saída `dist`. O `vercel.json` inclui as regras das páginas internas da Barbearia e os cabeçalhos HTTP do site.

Quando o domínio definitivo estiver disponível, configure `PORTFOLIO_SITE_URL` como a origem HTTPS do portfólio, sem subdiretório, parâmetros ou fragmento. O próximo build vai gerar o canonical, a URL da imagem social, `sitemap.xml` e a referência ao sitemap em `robots.txt`. O build padrão funciona antes da definição do endereço.

Ao publicar, confira a página inicial e as rotas de serviços, agendamento e perfil da Barbearia diretamente no domínio publicado.

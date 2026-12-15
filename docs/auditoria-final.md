# Portfólio 2.0 — Auditoria da Etapa 12

**15 de dezembro de 2026 · main · Aprovado com ressalvas**

A avaliação cobre a árvore de trabalho local, incluindo arquivos ainda não adicionados ao Git. O domínio publicado continua com a versão anterior. Nenhum commit, push ou deploy foi realizado.

## Achados e correções

| Achado | Correção e evidência |
| --- | --- |
| Google Fonts exigia três requisições externas no carregamento | Inter e JetBrains Mono locais em WOFF2 latino, com preload e licenças. Os relatórios finais registraram apenas fontes da própria origem. |
| Duas requisições parciais verificavam os PDFs após a montagem do React | Vite verifica assinatura e marcador final ao gerar o HTML e informa os idiomas disponíveis. Os downloads reais foram comparados byte a byte com os originais. |
| Ícones sem dimensões explícitas e muitas animações individuais | Dimensões declaradas nos ícones e animação por grupo de tecnologia. O modo de movimento reduzido continua ativo. |
| Cinco traduções de contexto sem uso visual por idioma | Removidas as traduções redundantes. O contexto profissional ou acadêmico permanece tipado em cada item. |
| TypeScript sem modo estrito e sem teste de build versionável | Ativado strict na aplicação e na configuração Node. Três testes com o executor nativo do Node. |
| Política de segurança incompleta | CSP na página inicial, restrições de permissões, noindex para os PDFs e exclusão de chaves locais no Git. A CSP foi simulada no Chrome. Os PDFs continuam públicos. |
| Documentação anterior à versão bilíngue | README atualizado com instalação, arquitetura, manutenção dos dados, testes e publicação. |

Uma rodada intermediária do Lighthouse detectou contraste incorreto após a migração das fontes. Foi removido um marcador de codificação no meio do CSS e as duas medições foram repetidas.

## Lighthouse 13.8.0

Chrome headless sobre a prévia do build local, na raiz do site, perfis mobile e desktop. Valores de laboratório de uma execução inicial e uma final por perfil, sem mediana. A carga da máquina pode influenciar os tempos. O Lighthouse alertou sobre CPU lenta no perfil mobile.

| Métrica | Mobile inicial | Mobile final | Desktop inicial | Desktop final |
| --- | ---: | ---: | ---: | ---: |
| Performance | 75 | 89 | 66 | 100 |
| Acessibilidade | 100 | 100 | 100 | 100 |
| Boas práticas | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |
| LCP (ms) | 1558 | 939 | 687 | 226 |
| FCP (ms) | 1558 | 939 | 687 | 226 |
| CLS | 0,031 | 0 | 0,004 | 0 |
| TBT (ms) | 1245 | 432 | 1248 | 10 |
| Speed Index (ms) | 2594 | 2096 | 2066 | 564 |

O build final produziu 255,43 kB de JS (79,95 kB gzip), 18,98 kB de CSS (4,50 kB gzip) e 3,31 kB de HTML (1,05 kB gzip). Fontes locais somam 88.772 bytes antes da transferência. O Lighthouse estimou 38 KiB de JS sem uso na carga inicial. A estimativa não identifica automaticamente código removível. As imagens de projetos usam WebP, dimensões declaradas e carregamento sob demanda.

## Cobertura

- Lint, build, três testes de produção e verificação de espaços do Git passaram. O npm audit retornou zero vulnerabilidades conhecidas para o grafo do lockfile. Essa consulta não cobre dependências internas das demos pré-compiladas.
- Chrome em PT-BR e EN-US, larguras de 320, 375, 390, 425, 768, 1024, 1280, 1440, 1920, 2560 e 3440 px. Nenhum overflow horizontal, erro ou aviso de console na matriz. Foram exercitados menu, âncoras, teclado, seletor, cartões, imagens e download. Verificações adicionais de salto para o conteúdo, Escape, retorno ao topo, animações e redução de movimento.
- axe-core 4.14.1 em 375 e 1280 px, nos dois idiomas. Trinta regras passaram por cenário, sem violações detectadas. O contraste sobre fundos compostos ficou parcialmente inconclusivo no axe. Sem certificação WCAG ou testes com leitores de tela, Safari, Firefox e dispositivos físicos.
- 131 chaves por idioma, sem vazios ou divergências. Revisão de referências incluiu os campos de SEO desestruturados em src/metadata.ts. O texto Menu é igual intencionalmente. Detecção PT-BR e EN-GB, fallback ES-ES para PT-BR, persistência, rolagem, lang e metadados testados. Os conteúdos externos e capturas de projetos preservam o idioma original.
- Totais conferidos nos dois idiomas. Cursos concluídos 144,5 h, voluntariado 24 h, total concluído 168,5 h e formação em andamento 52 h. Existem três códigos de credencial, sem PDF ou URL de certificado cadastrados.
- Os dois PDFs de uma página foram analisados e renderizados. Há aviso de tabela de referências não iniciada em zero, sem falha de abertura. Cada PDF contém um anexo Content Credentials C2PA e links HTTPS e mailto. Nenhuma ação JavaScript ou de lançamento encontrada na inspeção. Não houve validação criptográfica do anexo nem análise antivírus.
- Barbearia Vintage gerou uma prévia com dados de teste. Lucio Gesso avançou da seleção de Drywall à pergunta de local. Ambas as páginas de código abriram. Next Pay abriu o painel temporário com dados fictícios. Nenhuma cobrança ou mensagem enviada. GitHub exibiu perfil, lista e repositório. LinkedIn exigiu login (HTTP 999). O destino de e-mail foi verificado sem envio.
- HTML estático com metadados PT-BR, JSON-LD Person, canonical https://octavio-knupp.vercel.app/, robots e sitemap verificados. A página usa uma URL e depende de JavaScript para as seções. Campos usados do vercel.json conferidos com o schema público. A validação integral do próprio schema falhou em uma definição de funções não utilizada pelo projeto. Não foi verificado o painel privado da Vercel.
- Revisão de arquivos rastreados e novos, padrões de credenciais, dados corporativos e caminhos de renderização. Nenhum segredo confirmado. Sem auditoria completa do histórico Git ou garantia de ausência de vulnerabilidades. Os arquivos públicos devem ser tratados como material de divulgação.

## Avaliação de engenharia

Média aritmética simples das onze dimensões. Cada dimensão parte de 100. Os descontos representam a avaliação de impacto e cobertura do auditor, não uma conversão automática do Lighthouse.

| Dimensão | Nota | Desconto principal |
| --- | ---: | --- |
| Arquitetura | 92 | Acoplamento entre a montagem do HTML, o catálogo de dados e o cliente |
| Qualidade de código | 91 | Testes persistentes ainda concentrados no build |
| Segurança | 89 | Artefatos de terceiros pré-compilados e cabeçalhos ainda sem validação no novo ambiente publicado |
| Desempenho | 88 | TBT mobile e JS não usado na primeira tela |
| Acessibilidade | 93 | Contraste parcialmente inconclusivo e ausência de testes assistivos reais |
| Responsividade | 96 | Ampla matriz de larguras, limitada ao Chrome emulado |
| SEO | 92 | SPA de URL única, sem validação pós-publicação ou dados do Search Console |
| UX/UI | 91 | Página longa e ausência de testes de usabilidade com visitantes |
| Internacionalização | 94 | Datas editoriais manuais e ausência de revisão linguística independente |
| Manutenibilidade | 89 | Cenários completos de navegador ainda fora da suíte do repositório |
| Documentação | 94 | Publicação e reversão ainda sem ensaio no ambiente de destino |

**Total de 1.009 pontos em 1.100 possíveis, média de 91,7/100.** A diferença de 1,3 ponto em relação aos 93 anteriores não comprova regressão. Não foi disponibilizada a mesma matriz de critérios e medições para aquela nota.

## Antes e depois da publicação

1. Confirmar que todos os novos arquivos de código, traduções, fontes, licenças, imagens e currículos entrarão na revisão do Git. A publicação dos PDFs expõe seu conteúdo mesmo com noindex.
2. Validar o LinkedIn em sessão autorizada. Adicionar comprovantes apenas se houver URLs oficiais ou arquivos aprovados.
3. Após autorização para uma prévia na Vercel, conferir os cabeçalhos, os PDFs, as rotas das demos e a política de segurança. Repetir o Lighthouse fora do ambiente local.
4. Após publicação autorizada, conferir compartilhamento e seguir o [guia do Search Console](search-console.md).

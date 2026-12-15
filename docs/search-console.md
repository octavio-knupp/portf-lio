# Google Search Console

## Cadastrar e verificar o site

1. Entre no [Search Console](https://search.google.com/search-console/) e selecione **Adicionar propriedade**.
2. Para a Vercel, escolha **Prefixo do URL** e informe `https://octavio-knupp.vercel.app/`. Se você tiver um domínio próprio e controlar o DNS, pode escolher **Domínio** e informar apenas o domínio, sem protocolo. Veja [tipos de propriedade](https://support.google.com/webmasters/answer/34592?hl=pt-BR).
3. Para o prefixo, escolha **Arquivo HTML**. Baixe o arquivo fornecido pelo Google e coloque-o em `public/`, mantendo nome e conteúdo originais. Após a publicação autorizada, confirme que a URL indicada pelo Google abre o arquivo, sem autenticação ou redirecionamento para o portfólio. Clique em **Verificar** e mantenha o arquivo publicado.
4. Para uma propriedade de domínio, adicione ao DNS o registro TXT fornecido pelo Google. Aguarde a propagação, clique em **Verificar** e mantenha o registro. Consulte os [métodos de verificação](https://support.google.com/webmasters/answer/9008080?hl=pt-BR).

## Enviar o sitemap e solicitar indexação

- Após publicar, abra [robots.txt](https://octavio-knupp.vercel.app/robots.txt) e [sitemap.xml](https://octavio-knupp.vercel.app/sitemap.xml). Confira se ambos apontam para o domínio oficial. Se o domínio mudar, use o novo endereço em todas as etapas.
- Em **Indexação → Sitemaps**, envie `sitemap.xml` no campo que já exibe a origem ou informe a URL completa se o campo estiver vazio. Confira o status no [relatório de sitemaps](https://support.google.com/webmasters/answer/7451001?hl=pt-BR).
- Em **Inspeção de URL**, cole a URL canônica da página inicial, escolha **Testar URL publicada** e confira o HTML renderizado e a disponibilidade para indexação. Use **Solicitar indexação**. O [pedido de rastreamento](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=pt-br) não garante prazo nem inclusão nos resultados.

## Acompanhar resultados

Em **Desempenho → Resultados da pesquisa**, compare períodos equivalentes e acompanhe cliques, impressões, CTR e posição média por consulta, país e dispositivo. Em **Indexação → Páginas**, investigue exclusões inesperadas da página inicial. As demos devem permanecer fora do índice. Consulte o [relatório de desempenho](https://support.google.com/webmasters/answer/7576553?hl=pt-BR).

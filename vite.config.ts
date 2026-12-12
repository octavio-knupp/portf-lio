import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite'

const barberPages = new Set([
  '/demos/barbearia-vintage',
  '/demos/barbearia-vintage/agendar',
  '/demos/barbearia-vintage/perfil',
  '/demos/barbearia-vintage/servicos',
])

const barberDirectoryIndex: Connect.NextHandleFunction = (request, _response, next) => {
  const url = request.url ?? ''
  const queryStart = url.indexOf('?')
  const path = (queryStart === -1 ? url : url.slice(0, queryStart)).replace(/\/$/, '')
  if (barberPages.has(path)) {
    const query = queryStart === -1 ? '' : url.slice(queryStart)
    request.url = path + '/index.html' + query
  }
  next()
}

const barberDemo: Plugin = {
  name: 'barber-demo-directory-index',
  configureServer(server) {
    server.middlewares.use(barberDirectoryIndex)
  },
  configurePreviewServer(server) {
    server.middlewares.use(barberDirectoryIndex)
  },
}

function productionMetadata(siteUrl?: string): Plugin {
  const canonical = siteUrl ? new URL(siteUrl.trim()) : undefined
  if (canonical && (
    canonical.protocol !== 'https:' || canonical.pathname !== '/' ||
    canonical.search || canonical.hash || canonical.username || canonical.password
  )) {
    throw new Error('PORTFOLIO_SITE_URL deve ser a origem HTTPS do portfólio, sem caminho ou parâmetros.')
  }

  return {
    name: 'portfolio-production-metadata',
    apply: 'build',
    transformIndexHtml(html) {
      if (!canonical) return

      const image = new URL('social-card.png', canonical).href
      const imageAlt = 'Octavio Henrique Knupp Lucio | Desenvolvedor Python, Backend e RPA'
      return {
        html: html.replace('name="twitter:card" content="summary"', 'name="twitter:card" content="summary_large_image"'),
        tags: [
          { tag: 'link', attrs: { rel: 'canonical', href: canonical.href }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: canonical.href }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:image', content: image }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:image:alt', content: imageAlt }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:image:height', content: '630' }, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'twitter:image', content: image }, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'twitter:image:alt', content: imageAlt }, injectTo: 'head' },
        ],
      }
    },
    generateBundle() {
      if (!canonical) return

      const sitemap = new URL('sitemap.xml', canonical).href
      const robots = readFileSync(new URL('./public/robots.txt', import.meta.url), 'utf8').trimEnd()
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots + '\nSitemap: ' + sitemap + '\n' })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          '  <url><loc>' + canonical.href + '</loc></url>\n</urlset>\n',
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'PORTFOLIO_SITE_URL')
  return { plugins: [react(), barberDemo, productionMetadata(env.PORTFOLIO_SITE_URL)] }
})

import react from '@vitejs/plugin-react'
import { existsSync, readFileSync } from 'node:fs'
import resumeFiles from './src/data/resumes.json' with { type: 'json' }
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite'
import { publicProfiles } from './src/data/publicProfiles.ts'
import { pageMetadata } from './src/metadata.ts'
import pt from './src/i18n/pt-BR.json' with { type: 'json' }

function availableResumes() {
  return Object.entries(resumeFiles).filter(([, file]) => {
    const path = new URL('./public/resumes/' + file, import.meta.url)
    if (!existsSync(path)) return false
    const pdf = readFileSync(path)
    return pdf.toString('ascii', 0, 5) === '%PDF-' && pdf.subarray(-1024).includes('%%EOF')
  }).map(([locale]) => locale).join(' ')
}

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
  const canonical = new URL(siteUrl?.trim() || 'https://octavio-knupp.vercel.app/')
  if (canonical.protocol !== 'https:' || canonical.href !== canonical.origin + '/') {
    throw new Error('PORTFOLIO_SITE_URL deve ser a origem HTTPS do portfólio, sem caminho ou parâmetros.')
  }

  const image = new URL('social-card.png', canonical).href
  const robots = readFileSync(new URL('./public/robots.txt', import.meta.url), 'utf8').trimEnd()
  const files = {
    'robots.txt': robots + '\nSitemap: ' + new URL('sitemap.xml', canonical).href + '\n',
    'sitemap.xml': '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      '  <url><loc>' + canonical.href + '</loc></url>\n</urlset>\n',
  }
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Octavio Henrique Knupp Lucio',
    alternateName: 'Octavio Knupp',
    url: canonical.href,
    sameAs: Object.values(publicProfiles),
    jobTitle: pt.experiences.role,
    worksFor: { '@type': 'Organization', name: 'Grupo GPS' },
    affiliation: { '@type': 'CollegeOrUniversity', name: 'UniBrasil Centro Universitário' },
    description: pt.profile.introduction,
    knowsAbout: ['Python', 'SQL', 'Selenium', 'RPA', pt.technologies.integration, pt.education.engineering],
  }

  return {
    name: 'portfolio-production-metadata',
    transformIndexHtml(html) {
      const tags = [
        { tag: 'title', children: pt.ui.title },
        ...pageMetadata('pt-BR', pt.ui).map(attrs => ({ tag: 'meta', attrs })),
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(person).replaceAll('<', '\\u003c'),
        },
        { tag: 'link', attrs: { rel: 'canonical', href: canonical.href } },
        { tag: 'meta', attrs: { property: 'og:url', content: canonical.href } },
        { tag: 'meta', attrs: { property: 'og:image', content: image } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
      ].map(tag => ({ ...tag, injectTo: 'head' as const }))
      return { html: html.replace('__RESUME_LOCALES__', availableResumes()), tags }
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split('?')[0]
        if (path !== '/robots.txt' && path !== '/sitemap.xml') return next()
        const xml = path === '/sitemap.xml'
        res.setHeader('Content-Type', (xml ? 'application/xml' : 'text/plain') + '; charset=utf-8')
        res.end(xml ? files['sitemap.xml'] : files['robots.txt'])
      })
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(files)) {
        this.emitFile({ type: 'asset', fileName, source })
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'PORTFOLIO_SITE_URL')
  return { plugins: [react(), barberDemo, productionMetadata(env.PORTFOLIO_SITE_URL)] }
})

import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = path => readFileSync(path, 'utf8')
const json = path => JSON.parse(read(path))
const html = read('dist/index.html')
const pt = json('src/i18n/pt-BR.json')
const en = json('src/i18n/en-US.json')

function keys(catalog) {
  return Object.entries(catalog).flatMap(([section, messages]) =>
    Object.entries(messages).map(([key, value]) => {
      assert.ok(typeof value === 'string' && value.trim() && !value.includes('\uFFFD'), section + '.' + key)
      return section + '.' + key
    })
  ).sort()
}

test('PT-BR e EN-US têm as mesmas chaves e textos preenchidos', () => {
  assert.deepEqual(keys(pt), keys(en))
})

test('HTML inicial, JSON-LD e arquivos de indexação usam a mesma origem', () => {
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  assert.ok(canonical?.startsWith('https://'))
  assert.equal(new URL(canonical).origin + '/', canonical)
  assert.equal(html.match(/<title>/g)?.length, 1)
  assert.ok(html.includes('<title>' + pt.ui.title + '</title>'))
  assert.ok(html.includes('name="description" content="' + pt.ui.description + '"'))
  const person = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1])
  assert.equal(person['@type'], 'Person')
  assert.equal(person.url, canonical)
  assert.ok(read('dist/sitemap.xml').includes('<loc>' + canonical + '</loc>'))
  assert.ok(read('dist/robots.txt').includes('Sitemap: ' + canonical + 'sitemap.xml'))
  assert.ok(html.includes('property="og:image" content="' + canonical + 'social-card.png"'))
  assert.ok(existsSync('dist/social-card.png'))
})

test('Currículos anunciados existem e são cópias dos originais', () => {
  const languages = html.match(/data-resumes="([^"]*)"/)[1].split(' ').filter(Boolean)
  for (const [locale, file] of Object.entries(json('src/data/resumes.json'))) {
    const path = 'resumes/' + file
    assert.equal(languages.includes(locale), existsSync('public/' + path), file)
    if (!languages.includes(locale)) continue
    const pdf = readFileSync('dist/' + path)
    assert.ok(pdf.equals(readFileSync('public/' + path)))
    assert.equal(pdf.toString('ascii', 0, 5), '%PDF-')
    assert.ok(pdf.subarray(-1024).includes('%%EOF'))
  }
})

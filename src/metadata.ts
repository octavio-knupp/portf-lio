type PageCopy = { title: string; description: string; imageAlt: string }

export function pageMetadata(locale: string, { title, description, imageAlt }: PageCopy) {
  return [
    { name: 'description', content: description },
    { property: 'og:locale', content: locale.replace('-', '_') },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:image:alt', content: imageAlt },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image:alt', content: imageAlt },
  ]
}

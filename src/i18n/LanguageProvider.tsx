import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { content, type Locale } from './content'
import { LanguageContext } from './useLanguage'
import { pageMetadata } from '../metadata'

const storageKey = 'portfolio.locale'

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === 'pt-BR' || saved === 'en-US') return saved
  } catch {
    // Browser storage may be disabled.
  }
  return navigator.language.split('-')[0].toLowerCase() === 'en' ? 'en-US' : 'pt-BR'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, updateLocale] = useState(initialLocale)
  const position = useRef<number | null>(null)

  function setLocale(next: Locale) {
    try {
      localStorage.setItem(storageKey, next)
    } catch {
      // The selection still works for this session.
    }
    if (next === locale) return
    position.current = window.scrollY
    updateLocale(next)
  }

  useLayoutEffect(() => {
    document.documentElement.lang = locale
    const { ui } = content[locale]
    document.title = ui.title
    for (const tag of pageMetadata(locale, ui)) {
      const selector = tag.name ? `name="${tag.name}"` : `property="${tag.property}"`
      const meta = document.head.querySelector<HTMLMetaElement>(`meta[${selector}]`)
      if (meta) meta.content = tag.content
    }
    if (position.current !== null) {
      window.scrollTo({ top: position.current, behavior: 'instant' })
      position.current = null
    }
  }, [locale])

  return (
    <LanguageContext.Provider value={{ ...content[locale], setLocale }}>
      {children}
    </LanguageContext.Provider>
  )
}

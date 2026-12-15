import { createContext, useContext } from 'react'
import type { content, Locale } from './content'

type Language = (typeof content)[Locale] & { setLocale: (locale: Locale) => void }
export const LanguageContext = createContext<Language | null>(null)

export function useLanguage() {
  const language = useContext(LanguageContext)
  if (!language) throw new Error('Missing LanguageProvider')
  return language
}

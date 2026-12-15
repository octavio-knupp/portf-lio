import resumeFiles from '../data/resumes.json'
import { locales, type Locale } from '../i18n/content'
import { useLanguage } from '../i18n/useLanguage'
import './ResumeLinks.css'

const available = new Set(document.getElementById('root')?.dataset.resumes?.split(' '))

function ResumeActions({ language }: { language: Locale }) {
  const { ui } = useLanguage()
  if (!available.has(language)) return null

  const file = resumeFiles[language]
  const url = import.meta.env.BASE_URL + 'resumes/' + file
  const label = language.toUpperCase() + ' · PDF'
  return (
    <div className="resume-actions">
      <a className="action" href={url} hrefLang={language} target="_blank" rel="noopener noreferrer"
        aria-label={ui.resume + ' ' + label + ' · ' + ui.viewResume} title={ui.viewResume}>
        {ui.resume} <span>{language.toUpperCase()}</span>
      </a>
      <a className="action" href={url} hrefLang={language} download={file}
        aria-label={ui.downloadResume + ' · ' + label} title={ui.downloadResume}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
        </svg>
      </a>
    </div>
  )
}

export function ResumeLinks({ includeAlternative = false }) {
  const { locale } = useLanguage()
  const languages = includeAlternative ? [locale, ...locales.filter((code) => code !== locale)] : [locale]
  return (
    <div className="resume-links">
      {languages.map((language) => <ResumeActions key={language} language={language} />)}
    </div>
  )
}

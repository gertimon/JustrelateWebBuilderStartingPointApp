import { connect, currentPage, urlFor } from 'scrivito'

const LANGUAGE_NAMES: Record<string, string> = {
  de: 'Deutsch',
  en: 'English',
  fr: 'Français',
  pl: 'Polski',
}

export const LanguageSwitch = connect(function LanguageSwitch() {
  const page = currentPage()
  if (!page) return null

  const currentLanguage = page.language()

  const versions = page.versionsOnAllSites().flatMap((version) => {
    const language = version.language()
    return language ? [{ version, language }] : []
  })

  if (versions.length < 2) return null

  return (
    <ul className="language-switch" aria-label="Language switcher">
      {versions.map(({ version, language }) => (
        <li key={version.id()} className="language-switch__item">
          {language === currentLanguage ? (
            <span className="language-switch__current" aria-current="true">
              {languageLabel(language)}
            </span>
          ) : (
            <a href={urlFor(version)} className="language-switch__link">
              {languageLabel(language)}
            </a>
          )}
        </li>
      ))}
    </ul>
  )
})

function languageLabel(language: string): string {
  return LANGUAGE_NAMES[language] ?? language.toUpperCase()
}

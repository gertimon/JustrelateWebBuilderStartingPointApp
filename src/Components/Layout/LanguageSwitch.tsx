import { connect, currentPage, Obj, urlFor } from 'scrivito'
import { useTranslate } from 'src/Localization/useTranslate'

// Always show every language the site offers (per the homepage's versions),
// even if the current page itself has no version in a given language —
// in that case, link to the homepage's version instead, since there's no
// equivalent page to link to.
export const LanguageSwitch = connect(function LanguageSwitch() {
  const t = useTranslate()
  const page = currentPage()
  const root = Obj.root()
  if (!page || !root) return null

  const currentLanguage = page.language()

  const pageVersionByLanguage = new Map(
    page.versionsOnAllSites().flatMap((version) => {
      const language = version.language()
      return language ? [[language, version] as const] : []
    }),
  )

  const languages = root.versionsOnAllSites().flatMap((rootVersion) => {
    const language = rootVersion.language()
    return language ? [{ language, rootVersion }] : []
  })

  if (languages.length < 2) return null

  return (
    <ul className="language-switch" aria-label={t('LanguageSwitch.label')}>
      {languages.map(({ language, rootVersion }) => {
        const version = pageVersionByLanguage.get(language) ?? rootVersion

        return (
          <li key={language} className="language-switch__item">
            {language === currentLanguage ? (
              <span className="language-switch__current" aria-current="true">
                {t(`LanguageName.${language}`)}
              </span>
            ) : (
              <a href={urlFor(version)} className="language-switch__link">
                {t(`LanguageName.${language}`)}
              </a>
            )}
          </li>
        )
      })}
    </ul>
  )
})

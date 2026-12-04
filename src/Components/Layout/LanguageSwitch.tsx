import { connect, Obj, urlFor } from 'scrivito'
import { useTranslate } from 'src/Localization/useTranslate'

export const LanguageSwitch = connect(function LanguageSwitch() {
  const t = useTranslate()
  const root = Obj.root()
  if (!root) return null

  const currentLanguage = root.language()

  const versions = root.versionsOnAllSites().flatMap((version) => {
    const language = version.language()
    return language ? [{ version, language }] : []
  })

  if (versions.length < 2) return null

  return (
    <ul className="language-switch" aria-label={t('LanguageSwitch.label')}>
      {versions.map(({ version, language }) => (
        <li key={version.id()} className="language-switch__item">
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
      ))}
    </ul>
  )
})

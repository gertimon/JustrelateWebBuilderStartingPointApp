import { DEFAULT_LANGUAGE, Language } from 'src/Localization/Language'
import de from 'src/Localization/de.json'
import en from 'src/Localization/en.json'
import fr from 'src/Localization/fr.json'
import pl from 'src/Localization/pl.json'

type TranslationTree = { [key: string]: TranslationTree | string }
export type TranslationExtra = Partial<Record<Language, TranslationTree>>
export type TranslationParams = Record<string, string | number>

const CATALOGS: Record<Language, TranslationTree> = { de, en, fr, pl }

const PLACEHOLDER = /\{\{(\w+)\}\}/g

// Shared by both the global catalogs and a component's `extra` override
// tree: splits "Group.key" on '.' and walks the nested object.
function lookupInTree(
  tree: TranslationTree | undefined,
  key: string,
): string | undefined {
  if (!tree) return undefined

  const value = key
    .split('.')
    .reduce<TranslationTree | string | undefined>(
      (node, segment) =>
        typeof node === 'object' && node !== null ? node[segment] : undefined,
      tree,
    )

  return typeof value === 'string' ? value : undefined
}

// Replaces "{{name}}" placeholders with the matching value from `params`.
// A placeholder without a matching param is left in place, with a warning,
// the same way a missing translation key is handled below.
function interpolate(template: string, params?: TranslationParams): string {
  if (!params) return template

  return template.replace(PLACEHOLDER, (placeholder: string, name: string) => {
    if (!(name in params)) {
      console.warn(`Missing interpolation param "${name}" for "${template}"`)
      return placeholder
    }
    return String(params[name])
  })
}

export function translate(
  key: string,
  language: Language,
  extra?: TranslationExtra,
  params?: TranslationParams,
): string {
  const result =
    lookupInTree(extra?.[language], key) ??
    lookupInTree(CATALOGS[language], key) ??
    lookupInTree(extra?.[DEFAULT_LANGUAGE], key) ??
    lookupInTree(CATALOGS[DEFAULT_LANGUAGE], key)

  if (result !== undefined) return interpolate(result, params)

  console.warn(`Missing translation for key "${key}" (language: "${language}")`)
  return key
}

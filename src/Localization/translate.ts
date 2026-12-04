import { DEFAULT_LANGUAGE, Language } from 'src/Localization/Language'
import de from 'src/Localization/de.json'
import en from 'src/Localization/en.json'
import fr from 'src/Localization/fr.json'
import pl from 'src/Localization/pl.json'

type TranslationTree = { [key: string]: TranslationTree | string }
export type TranslationExtra = Partial<Record<Language, TranslationTree>>

const CATALOGS: Record<Language, TranslationTree> = { de, en, fr, pl }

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

export function translate(
  key: string,
  language: Language,
  extra?: TranslationExtra,
): string {
  const result =
    lookupInTree(extra?.[language], key) ??
    lookupInTree(CATALOGS[language], key) ??
    lookupInTree(extra?.[DEFAULT_LANGUAGE], key) ??
    lookupInTree(CATALOGS[DEFAULT_LANGUAGE], key)

  if (result !== undefined) return result

  console.warn(`Missing translation for key "${key}" (language: "${language}")`)
  return key
}

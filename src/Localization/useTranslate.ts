import { useMemo } from 'react'
import { currentLanguage } from 'scrivito'
import {
  DEFAULT_LANGUAGE,
  Language,
  LANGUAGES,
} from 'src/Localization/Language'
import {
  translate,
  TranslationExtra,
  TranslationParams,
} from 'src/Localization/translate'

// Keep calling this only from a component that is already (or becomes)
// wrapped in Scrivito's connect(), matching every existing call site this
// replaces (e.g. SkipToContent in App.tsx, which touches no other Scrivito
// data at all). A scratch test confirmed currentLanguage() doesn't throw
// Scrivito's "content not loaded yet" render-phase signal when called
// unconnected against the in-memory test tenant — but that tenant resolves
// content synchronously and can't reproduce real backend load latency (see
// docs/testing.md), so this isn't proof it's safe unconnected in production.
export function useTranslate(extra?: TranslationExtra) {
  const language = asLanguage(currentLanguage())
  return useMemo(
    () => (key: string, params?: TranslationParams) =>
      translate(key, language, extra, params),
    [language, extra],
  )
}

function asLanguage(language: string | null): Language {
  return (LANGUAGES as readonly string[]).includes(language ?? '')
    ? (language as Language)
    : DEFAULT_LANGUAGE
}

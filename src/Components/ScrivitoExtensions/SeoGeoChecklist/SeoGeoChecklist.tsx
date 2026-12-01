import { Obj, connect, uiContext } from 'scrivito'
import { evaluateSeoGeoChecks } from './seoGeoChecks'
import './SeoGeoChecklist.css'

export const SeoGeoChecklist = connect(({ obj }: { obj: Obj }) => {
  const { theme } = uiContext() || { theme: null }
  if (!theme) return null

  return (
    <ul className={`seo-geo-checklist scrivito_${theme}`}>
      {evaluateSeoGeoChecks(obj).map((result) => (
        <li
          key={result.id}
          className={`seo-geo-checklist-item seo-geo-checklist-item--${result.status}`}
        >
          <span className="seo-geo-checklist-icon" aria-hidden="true">
            {result.status === 'pass' ? '✓' : '!'}
          </span>
          <div className="seo-geo-checklist-text">
            <span className="seo-geo-checklist-label">{result.label}</span>
            {result.hint && (
              <span className="seo-geo-checklist-hint">{result.hint}</span>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
})

import { connect, currentLanguage, CurrentPage } from 'scrivito'

import { CurrentPageMetadata } from './Components/CurrentPageMetadata'
import { ErrorBoundary } from './Components/ErrorBoundary'
import { Favicon } from './Components/Favicon'
import { NotFoundErrorPage } from './Components/NotFoundErrorPage'

export function App({
  appWrapperRef,
}: {
  appWrapperRef?: React.RefCallback<HTMLElement>
}) {
  return (
    <ErrorBoundary>
      <div ref={appWrapperRef} id="app-wrapper">
        <Favicon />
        <SkipToContent />
        <CurrentPage />
        <NotFoundErrorPage />
        <CurrentPageMetadata />
      </div>
    </ErrorBoundary>
  )
}

const SkipToContent = connect(function SkipToContent() {
  return (
    <div className="skippy visually-hidden-focusable overflow-hidden">
      <div className="container my-4">
        <a href="#main" className="btn btn-primary">
          {localizeSkipToContent()}
        </a>
      </div>
    </div>
  )
})

function localizeSkipToContent(): string {
  switch (currentLanguage()) {
    case 'de':
      return 'Zum Inhalt springen'
    case 'fr':
      return 'Aller au contenu'
    case 'pl':
      return 'Przejdź do treści'
    default:
      return 'Skip to content'
  }
}

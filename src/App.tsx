import { connect, currentLanguage, CurrentPage } from 'scrivito'

import { CurrentPageMetadata } from './Components/CurrentPageMetadata'
import { ErrorBoundary } from './Components/ErrorBoundary'
import { Favicon } from './Components/Favicon'
import { Footer } from './Components/Footer'
import { Navigation } from './Components/Navigation'
import { NotFoundErrorPage } from './Components/NotFoundErrorPage'

import { PageWrapper } from './Components/PageWrapper'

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
        <PageWrapper>
          <Navigation />
          <CurrentPage />
          <Footer />
        </PageWrapper>
        <NotFoundErrorPage />
        <CurrentPageMetadata />
      </div>
    </ErrorBoundary>
  )
}

const SkipToContent = connect(function SkipToContent() {
  return (
    <a href="#main" className="sr-only-focusable">
      {localizeSkipToContent()}
    </a>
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

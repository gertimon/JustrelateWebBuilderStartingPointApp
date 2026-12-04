import { connect, CurrentPage } from 'scrivito'

import { CurrentPageMetadata } from 'src/Components/App/CurrentPageMetadata'
import { ErrorBoundary } from 'src/Components/App/ErrorBoundary'
import { Breadcrumb } from 'src/Components/Layout/Breadcrumb'
import { Footer } from 'src/Components/Layout/Footer'
import { Navigation } from 'src/Components/Layout/Navigation'
import { NotFoundErrorPage } from 'src/Components/App/NotFoundErrorPage'
import { StagingBanner } from 'src/Components/App/StagingBanner'
import { useTranslate } from 'src/Localization/useTranslate'

import { PageWrapper } from 'src/Components/Layout/PageWrapper'

export function App({
  appWrapperRef,
}: {
  appWrapperRef?: React.RefCallback<HTMLElement>
}) {
  return (
    <ErrorBoundary>
      <div ref={appWrapperRef} id="app-wrapper">
        <StagingBanner />
        <SkipToContent />
        <PageWrapper>
          <header>
            <Navigation />
          </header>
          <Breadcrumb />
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
  const t = useTranslate()

  return (
    <a href="#main" className="sr-only-focusable">
      {t('App.skipToContent')}
    </a>
  )
})

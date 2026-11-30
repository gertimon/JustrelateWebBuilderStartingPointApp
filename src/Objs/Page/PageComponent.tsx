import { provideComponent, ContentTag, Obj } from 'scrivito'
import { Page } from './PageObjClass'

export const PageComponent = ({ page }: { page: Obj }) => (
  <main id="main">
    <article>
      <ContentTag tag="div" content={page} attribute="body" />
    </article>
  </main>
)
provideComponent(Page, PageComponent)

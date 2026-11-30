import { ContentTag, Obj, provideComponent } from 'scrivito'
import { Homepage } from './HomepageObjClass'

export const HomepageComponent = ({ page }: { page: Obj }) => (
  <main id="main">
    <article>
      <ContentTag tag="div" content={page} attribute="body" />
    </article>
  </main>
)
provideComponent(Homepage, HomepageComponent)

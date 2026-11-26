import { ContentTag, Obj, provideComponent } from 'scrivito'
import { Homepage } from './HomepageObjClass'

export const HomepageComponent = ({ page }: { page: Obj }) => (
  <ContentTag tag="main" id="main" content={page} attribute="body" />
)
provideComponent(Homepage, HomepageComponent)

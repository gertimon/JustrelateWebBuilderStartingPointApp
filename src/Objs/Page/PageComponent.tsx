import { provideComponent, ContentTag, Obj } from 'scrivito'
import { Page } from './PageObjClass'

export const PageComponent = ({ page }: { page: Obj }) => (
  <ContentTag tag="main" id="main" content={page} attribute="body" />
)
provideComponent(Page, PageComponent)

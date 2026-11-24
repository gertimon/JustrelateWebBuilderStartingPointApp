import { provideComponent, ContentTag } from 'scrivito'
import { Page } from './PageObjClass'

provideComponent(Page, ({ page }) => (
  <ContentTag tag="main" id="main" content={page} attribute="body" />
))

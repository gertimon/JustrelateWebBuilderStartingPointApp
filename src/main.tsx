import { isEditorLoggedIn } from 'scrivito'

import './Objs'
import './Widgets'
import { configure } from './config'
import { renderOrHydrateApp } from './renderOrHydrateApp'
import { ensureSiteIsPresent } from './multiSite/ensureSiteIsPresent'
import './assets/stylesheets/index.scss'

boot()

async function boot() {
  const rootElement = document.getElementById('root')
  if (!rootElement) throw new Error("Root element with id 'root' not found")

  configure()
  ensureSiteIsPresent()
  renderOrHydrateApp(rootElement)

  if (isEditorLoggedIn()) {
    import('./Objs/editingConfigs')
    import('./Widgets/editingConfigs')
  }
}

import { configure } from 'scrivito'
import { baseUrlForSite, siteForUrl } from './scrivitoSites'

export function configureScrivito(options?: { priority?: 'background' }) {
  const instanceId = scrivitoInstanceId()
  if (!instanceId) throw new Error('No Scrivito instance ID found!')

  configure({
    activateDataIntegration: true,
    adoptUi: true,
    autoConvertAttributes: true,
    baseUrlForSite,
    contentTagsForEmptyAttributes: false,
    extensionsUrl: `/_scrivito_extensions.html?instanceId=${instanceId}`,
    instanceId,
    optimizedWidgetLoading: true,
    siteForUrl,
    strictSearchOperators: true,
    ...options,
  })
}

function scrivitoInstanceId(): string | null {
  return import.meta.env.SCRIVITO_INSTANCE_ID
}

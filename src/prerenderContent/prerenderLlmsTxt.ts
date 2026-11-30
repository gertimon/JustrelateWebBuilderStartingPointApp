import * as Scrivito from 'scrivito'
import { truncate } from 'lodash-es'
import { storeResult } from './storeResult'
import { getSiteIds } from './getSiteIds'
import { ensureString } from 'src/utils/ensureString'

export async function prerenderLlmsTxt(
  targetDir: string,
  objClassesWhitelist: string[],
): Promise<void> {
  if (process.env.PRERENDER_OBJ_ID) return

  console.time('[prerenderLlmsTxt]')

  const { siteName, siteDescription, pages } = await Scrivito.load(() =>
    buildLlmsTxtData(objClassesWhitelist),
  )

  const content = llmsTxtContent({ siteName, siteDescription, pages })

  storeResult(targetDir, { filename: '/llms.txt', content })

  console.log(
    `  📦 [prerenderLlmsTxt] Added llms.txt with ${pages.length} pages to ${targetDir}.`,
  )

  console.timeEnd('[prerenderLlmsTxt]')
}

function buildLlmsTxtData(objClassesWhitelist: string[]) {
  const root = Scrivito.Obj.root()
  const siteName = ensureString(root?.get('contentTitle')) || 'Site'
  const siteDescription = root
    ? ensureString(
        root.get('ogDescription') ||
          truncate(Scrivito.extractText(root, { length: 297 }), {
            length: 297,
            separator: /,? +/,
          }),
      )
    : ''

  const pages = Scrivito.Obj.onAllSites()
    .where('_objClass', 'equals', objClassesWhitelist)
    .and('robotsIndex', 'equals', true)
    .and('_siteId', 'equals', getSiteIds())
    .take()
    .map((page) => ({
      title: ensureString(page.get('title')) || Scrivito.urlFor(page) || '',
      url: Scrivito.urlFor(page) ?? '',
      description: ensureString(page.get('description')),
    }))

  return { siteName, siteDescription, pages }
}

function llmsTxtContent({
  siteName,
  siteDescription,
  pages,
}: {
  siteName: string
  siteDescription: string
  pages: { title: string; url: string; description: string }[]
}): string {
  const lines = [`# ${siteName}`, '']

  if (siteDescription) lines.push(`> ${siteDescription}`, '')

  lines.push('## Pages')
  for (const { title, url, description } of pages) {
    lines.push(`- [${title}](${url})${description ? `: ${description}` : ''}`)
  }

  return `${lines.join('\n')}\n`
}

import { Obj } from 'scrivito'
import { ensureString } from 'src/utils/ensureString'
import { headlineTag } from 'src/Widgets/HeadlineWidget/HeadlineWidgetComponent'

export type SeoGeoCheckStatus = 'pass' | 'attention'

export type SeoGeoCheckResult = {
  id: string
  label: string
  status: SeoGeoCheckStatus
  hint: string
}

export function evaluateSeoGeoChecks(page: Obj): SeoGeoCheckResult[] {
  return [
    checkSingleH1(page),
    checkTitle(page),
    checkDescription(page),
    checkImageAltTexts(page),
    checkOgImage(page),
    checkStructuredData(page),
  ]
}

function checkSingleH1(page: Obj): SeoGeoCheckResult {
  const h1Count = page
    .widgets()
    .filter((widget) => widget.objClass() === 'HeadlineWidget')
    .filter(
      (widget) =>
        headlineTag(
          (widget.get('level') as string) || null,
          ensureString(widget.get('style')) || 'h2',
        ) === 'h1',
    ).length

  if (h1Count === 1) {
    return pass('single-h1', 'Exactly one H1 headline')
  }

  return attention(
    'single-h1',
    'Exactly one H1 headline',
    h1Count === 0
      ? 'This page has no H1 headline. Search engines use it to understand the main topic.'
      : `This page has ${h1Count} H1 headlines. Having more than one can confuse search engines about the main topic.`,
  )
}

function checkTitle(page: Obj): SeoGeoCheckResult {
  const title = ensureString(page.get('title'))

  if (!title) {
    return attention(
      'title',
      'Title',
      'No title is set. It is used as the page title in search results.',
    )
  }

  if (title.length > 55) {
    return attention(
      'title',
      'Title',
      `The title is ${title.length} characters long. Search engines usually truncate it after ~55 characters.`,
    )
  }

  return pass('title', 'Title')
}

function checkDescription(page: Obj): SeoGeoCheckResult {
  const description = ensureString(page.get('description'))

  if (!description) {
    return attention(
      'description',
      'Page description',
      'No description is set. It is shown as the snippet in search results and used by AI answer engines.',
    )
  }

  if (description.length > 175) {
    return attention(
      'description',
      'Page description',
      `The description is ${description.length} characters long. Keep it under 175 characters, ideally 150.`,
    )
  }

  return pass('description', 'Page description')
}

function checkImageAltTexts(page: Obj): SeoGeoCheckResult {
  const imagesWithoutAltText = page
    .widgets()
    .filter((widget) => widget.objClass() === 'ImageWidget')
    .filter((widget) => widget.get('image'))
    .filter((widget) => !ensureString(widget.get('alternativeText'))).length

  if (imagesWithoutAltText === 0) {
    return pass('image-alt-texts', 'Image alt texts')
  }

  return attention(
    'image-alt-texts',
    'Image alt texts',
    `${imagesWithoutAltText} image(s) on this page have no alternative text set.`,
  )
}

function checkOgImage(page: Obj): SeoGeoCheckResult {
  if (page.get('ogImage')) return pass('og-image', 'Open Graph image')

  return attention(
    'og-image',
    'Open Graph image',
    'No Open Graph image is set. It is shown as the preview image when this page is shared on social media.',
  )
}

function checkStructuredData(page: Obj): SeoGeoCheckResult {
  const hasSchema = page
    .widgets()
    .some((widget) => widget.objClass() === 'SchemaWidget')

  if (hasSchema) return pass('structured-data', 'Structured data')

  return attention(
    'structured-data',
    'Structured data',
    'No structured data (Schema widget) found on this page. It helps search engines and AI answer engines understand the content.',
  )
}

function pass(id: string, label: string): SeoGeoCheckResult {
  return { id, label, status: 'pass', hint: '' }
}

function attention(id: string, label: string, hint: string): SeoGeoCheckResult {
  return { id, label, status: 'attention', hint }
}

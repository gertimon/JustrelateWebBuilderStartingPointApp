import { Widget } from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { Image } from 'src/Objs/Image/ImageObjClass'
import { SectionWidget } from 'src/Widgets/SectionWidget/SectionWidgetClass'
import { HeadlineWidget } from 'src/Widgets/HeadlineWidget/HeadlineWidgetClass'
import { ImageWidget } from 'src/Widgets/ImageWidget/ImageWidgetClass'
import { SchemaWidget } from 'src/Widgets/SchemaWidget/SchemaWidgetClass'
import { evaluateSeoGeoChecks } from './seoGeoChecks'

function statusOf(page: ReturnType<typeof Page.create>, id: string) {
  return evaluateSeoGeoChecks(page).find((result) => result.id === id)?.status
}

function pageWithContent(content: Widget[] = []) {
  return Page.create({
    title: 'My Page',
    body: [new SectionWidget({ content })],
  })
}

describe('evaluateSeoGeoChecks', () => {
  describe('single-h1', () => {
    it('flags a page without any H1 headline', () => {
      const page = pageWithContent([new HeadlineWidget({ style: 'h2' })])
      expect(statusOf(page, 'single-h1')).toBe('attention')
    })

    it('passes with exactly one H1 headline', () => {
      const page = pageWithContent([new HeadlineWidget({ style: 'h1' })])
      expect(statusOf(page, 'single-h1')).toBe('pass')
    })

    it('flags more than one H1 headline', () => {
      const page = pageWithContent([
        new HeadlineWidget({ style: 'h1' }),
        new HeadlineWidget({ style: 'h1' }),
      ])
      expect(statusOf(page, 'single-h1')).toBe('attention')
    })

    it('counts a display style as H1 when it resolves to the h1 tag', () => {
      const page = pageWithContent([new HeadlineWidget({ style: 'display-1' })])
      expect(statusOf(page, 'single-h1')).toBe('pass')
    })

    it('does not count an H1-styled headline rendered as a div via level', () => {
      const page = pageWithContent([
        new HeadlineWidget({ style: 'h1', level: 'div' }),
      ])
      expect(statusOf(page, 'single-h1')).toBe('attention')
    })
  })

  describe('title', () => {
    it('flags a missing title', () => {
      const page = Page.create({ body: [] })
      expect(statusOf(page, 'title')).toBe('attention')
    })

    it('flags a title over 55 characters', () => {
      const page = Page.create({ title: 'x'.repeat(56), body: [] })
      expect(statusOf(page, 'title')).toBe('attention')
    })

    it('passes with a reasonably short title', () => {
      const page = Page.create({ title: 'My Page', body: [] })
      expect(statusOf(page, 'title')).toBe('pass')
    })
  })

  describe('description', () => {
    it('flags a missing description', () => {
      const page = Page.create({ title: 'My Page', body: [] })
      expect(statusOf(page, 'description')).toBe('attention')
    })

    it('flags a description over 175 characters', () => {
      const page = Page.create({
        title: 'My Page',
        description: 'x'.repeat(176),
        body: [],
      })
      expect(statusOf(page, 'description')).toBe('attention')
    })

    it('passes with a reasonably short description', () => {
      const page = Page.create({
        title: 'My Page',
        description: 'A nice page',
        body: [],
      })
      expect(statusOf(page, 'description')).toBe('pass')
    })
  })

  describe('image-alt-texts', () => {
    it('ignores image widgets without an image reference', () => {
      const page = pageWithContent([new ImageWidget({})])
      expect(statusOf(page, 'image-alt-texts')).toBe('pass')
    })

    it('flags an image widget with an image but no alternative text', () => {
      const image = Image.create({})
      const page = pageWithContent([new ImageWidget({ image })])
      expect(statusOf(page, 'image-alt-texts')).toBe('attention')
    })

    it('passes when every image widget has alternative text', () => {
      const image = Image.create({})
      const page = pageWithContent([
        new ImageWidget({ image, alternativeText: 'A cat' }),
      ])
      expect(statusOf(page, 'image-alt-texts')).toBe('pass')
    })
  })

  describe('og-image', () => {
    it('flags a missing Open Graph image', () => {
      const page = Page.create({ title: 'My Page', body: [] })
      expect(statusOf(page, 'og-image')).toBe('attention')
    })

    it('passes when an Open Graph image is set', () => {
      const ogImage = Image.create({})
      const page = Page.create({ title: 'My Page', body: [], ogImage })
      expect(statusOf(page, 'og-image')).toBe('pass')
    })
  })

  describe('structured-data', () => {
    it('flags a page without a schema widget', () => {
      const page = pageWithContent([])
      expect(statusOf(page, 'structured-data')).toBe('attention')
    })

    it('passes when a schema widget is present', () => {
      const page = pageWithContent([new SchemaWidget({})])
      expect(statusOf(page, 'structured-data')).toBe('pass')
    })
  })
})

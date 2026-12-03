import { HeadlineWidget } from 'src/Widgets/HeadlineWidget/HeadlineWidgetClass'
import { Page } from 'src/Objs/Page/PageObjClass'
import { widgetSpacingStyle } from './widgetSpacingStyle'

// Widgets need to be saved inside an Obj before widget.get() works.
function makeWidget(attrs: ConstructorParameters<typeof HeadlineWidget>[0]) {
  const widget = new HeadlineWidget(attrs)
  Page.create({ body: [widget] })
  return widget
}

describe('widgetSpacingStyle', () => {
  it('falls back to the default margin-bottom when no spacing attributes are set', () => {
    const widget = makeWidget({})

    expect(widgetSpacingStyle(widget)).toEqual({ marginBottom: '1rem' })
  })

  it('includes only the spacing attributes that are set, plus the default margin-bottom', () => {
    const widget = makeWidget({ marginTop: '2rem', paddingLeft: '1rem' })

    expect(widgetSpacingStyle(widget)).toEqual({
      marginTop: '2rem',
      marginBottom: '1rem',
      paddingLeft: '1rem',
    })
  })

  it('includes all spacing properties when set', () => {
    const widget = makeWidget({
      marginTop: '1rem',
      marginBottom: '2rem',
      paddingTop: '3rem',
      paddingBottom: '4rem',
      paddingLeft: '5rem',
      paddingRight: '6rem',
    })

    expect(widgetSpacingStyle(widget)).toEqual({
      marginTop: '1rem',
      marginBottom: '2rem',
      paddingTop: '3rem',
      paddingBottom: '4rem',
      paddingLeft: '5rem',
      paddingRight: '6rem',
    })
  })

  it('ignores an explicitly empty string value', () => {
    const widget = makeWidget({ marginTop: '' })

    expect(widgetSpacingStyle(widget)).toEqual({ marginBottom: '1rem' })
  })

  it('falls back to widget-specific fallbacks when no spacing attributes are set', () => {
    const widget = makeWidget({})

    expect(
      widgetSpacingStyle(widget, { paddingTop: '3rem', paddingBottom: '3rem' }),
    ).toEqual({ marginBottom: '1rem', paddingTop: '3rem', paddingBottom: '3rem' })
  })

  it('prefers a set spacing attribute over a widget-specific fallback', () => {
    const widget = makeWidget({ paddingTop: '2rem' })

    expect(widgetSpacingStyle(widget, { paddingTop: '3rem' })).toEqual({
      marginBottom: '1rem',
      paddingTop: '2rem',
    })
  })
})

import { render } from '@testing-library/react'
import { Image } from 'src/Objs/Image/ImageObjClass'
import { Page } from 'src/Objs/Page/PageObjClass'
import { HorizontalLineWidget } from './HorizontalLineWidgetClass'
import { HorizontalLineWidgetComponent } from './HorizontalLineWidgetComponent'

const makeWidget = (
  attrs: ConstructorParameters<typeof HorizontalLineWidget>[0],
) => {
  const widget = new HorizontalLineWidget(attrs)
  Page.create({ body: [widget] })
  return widget
}

describe('HorizontalLineWidgetComponent', () => {
  it('renders a plain hr when no logo is shown', () => {
    const { container } = render(
      <HorizontalLineWidgetComponent widget={makeWidget({})} />,
    )
    expect(container.querySelector('hr')).toBeInTheDocument()
    expect(
      container.querySelector('.horizontal-line-widget__logo'),
    ).not.toBeInTheDocument()
  })

  it('applies the thickness attribute as the border-top-width', () => {
    const { container } = render(
      <HorizontalLineWidgetComponent
        widget={makeWidget({ thickness: '4px' })}
      />,
    )
    expect(container.querySelector('hr')).toHaveStyle({
      borderTopWidth: '4px',
    })
  })

  it('falls back to the favicon when showLogo is true but no logo is set', () => {
    const { container } = render(
      <HorizontalLineWidgetComponent widget={makeWidget({ showLogo: true })} />,
    )
    expect(container.querySelector('hr')).not.toBeInTheDocument()
    expect(
      container.querySelectorAll('.horizontal-line-widget__line'),
    ).toHaveLength(2)
    expect(
      container.querySelector('.horizontal-line-widget__logo img'),
    ).toHaveAttribute('src', '/favicon.svg')
  })

  it('renders the logo centered between two line segments when showLogo and logo are set', () => {
    const image = Image.create()
    const { container } = render(
      <HorizontalLineWidgetComponent
        widget={makeWidget({ showLogo: true, logo: image })}
      />,
    )
    expect(container.querySelector('hr')).not.toBeInTheDocument()
    expect(
      container.querySelectorAll('.horizontal-line-widget__line'),
    ).toHaveLength(2)
    expect(
      container.querySelector('.horizontal-line-widget__logo'),
    ).toBeInTheDocument()
  })
})

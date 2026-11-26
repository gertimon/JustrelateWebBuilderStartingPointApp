import { render } from '@testing-library/react'
import { Page } from './PageObjClass'
import { PageComponent } from './PageComponent'

const makePage = (attrs: Parameters<typeof Page.create>[0]) =>
  Page.create(attrs)

describe('PageComponent', () => {
  it('renders the body widgetlist inside a main element', () => {
    const page = makePage({ body: [] })
    const { container } = render(<PageComponent page={page} />)
    expect(container.querySelector('main#main')).toBeInTheDocument()
  })
})

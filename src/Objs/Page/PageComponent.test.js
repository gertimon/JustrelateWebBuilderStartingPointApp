import { render } from '@testing-library/react'
import * as Scrivito from 'scrivito'

// Classes must be registered before getClass() is called
import './PageObjClass'
import { PageComponent } from './PageComponent'

const makePage = (attrs) => Scrivito.getClass('Page').create(attrs)

describe('PageComponent', () => {
  it('renders the body widgetlist inside a main element', () => {
    const page = makePage({ body: [] })
    const { container } = render(<PageComponent page={page} />)
    expect(container.querySelector('main#main')).toBeInTheDocument()
  })
})

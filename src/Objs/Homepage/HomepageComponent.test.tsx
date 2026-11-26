import { render } from '@testing-library/react'
import { Homepage } from './HomepageObjClass'
import { HomepageComponent } from './HomepageComponent'

describe('HomepageComponent', () => {
  it('renders the body widgetlist inside a main element', () => {
    const page = Homepage.create({ body: [] })
    const { container } = render(<HomepageComponent page={page} />)
    expect(container.querySelector('main#main')).toBeInTheDocument()
  })
})

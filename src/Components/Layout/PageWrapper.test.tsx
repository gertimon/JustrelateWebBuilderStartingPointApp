import { render, screen } from '@testing-library/react'
import { PageWrapper } from './PageWrapper'

describe('PageWrapper', () => {
  it('renders its children inside a page-wrapper element', () => {
    const { container } = render(
      <PageWrapper>
        <div>Content</div>
      </PageWrapper>,
    )

    expect(screen.getByText('Content')).toBeInTheDocument()
    expect(container.querySelector('.page-wrapper')).toContainElement(
      screen.getByText('Content'),
    )
  })
})

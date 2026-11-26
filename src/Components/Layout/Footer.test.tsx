import { render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Homepage } from 'src/Objs/Homepage/HomepageObjClass'
import { Page } from 'src/Objs/Page/PageObjClass'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders nothing when there is no root object', () => {
    vi.spyOn(Scrivito.Obj, 'root').mockReturnValue(null)

    const { container } = render(<Footer />)

    expect(container).toBeEmptyDOMElement()
  })

  it('renders the footer content when viewing the root page', () => {
    const root = Homepage.create({ title: 'Home' })
    vi.spyOn(Scrivito.Obj, 'root').mockReturnValue(root)
    vi.spyOn(Scrivito, 'currentPage').mockReturnValue(root)

    render(<Footer />)

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('still renders the footer content on a non-root page', () => {
    const root = Homepage.create({ title: 'Home' })
    const other = Page.create({ title: 'Other' })
    vi.spyOn(Scrivito.Obj, 'root').mockReturnValue(root)
    vi.spyOn(Scrivito, 'currentPage').mockReturnValue(other)

    render(<Footer />)

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})

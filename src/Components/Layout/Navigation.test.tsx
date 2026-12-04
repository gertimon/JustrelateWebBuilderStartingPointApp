import { render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Homepage } from 'src/Objs/Homepage/HomepageObjClass'
import { Navigation } from './Navigation'

// Obj.root() and Scrivito.currentPage() rely on Scrivito's Search API,
// which is unsupported in-memory — stub them directly.
const makeRoot = () => {
  const root = Homepage.create({ title: 'Home' })
  vi.spyOn(Scrivito.Obj, 'root').mockReturnValue(root)
  vi.spyOn(Scrivito, 'currentPage').mockReturnValue(root)
  vi.spyOn(root, 'versionsOnAllSites').mockReturnValue([root])
  return root
}

describe('Navigation', () => {
  it('renders a logo link to the root page', () => {
    makeRoot()

    render(<Navigation />)

    expect(screen.getByRole('link', { name: 'Logo' }).tagName).toBe('A')
  })

  it('renders a child list for the root page', () => {
    makeRoot()

    const { container } = render(<Navigation />)

    expect(container.querySelector('ul.navigation__list')).toBeInTheDocument()
  })
})

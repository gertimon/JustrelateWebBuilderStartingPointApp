import { render, screen, waitFor } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Redirect } from './RedirectObjClass'
import { RedirectComponent } from './RedirectComponent'

// jsdom's window.location.replace can't be spied on directly (non-configurable).
function mockLocationReplace() {
  const replace = vi.fn()
  Object.defineProperty(window, 'location', {
    value: { ...window.location, replace },
    writable: true,
    configurable: true,
  })
  return replace
}

describe('RedirectComponent', () => {
  it('shows a warning for editors when no destination is set', () => {
    vi.spyOn(Scrivito, 'isEditorLoggedIn').mockReturnValue(true)
    const page = Redirect.create({})

    render(<RedirectComponent page={page} />)

    expect(
      screen.getByText(/Select a redirect target in the page properties/),
    ).toBeInTheDocument()
  })

  it('renders nothing when no destination is set and the editor is not logged in', () => {
    vi.spyOn(Scrivito, 'isEditorLoggedIn').mockReturnValue(false)
    const page = Redirect.create({})

    const { container } = render(<RedirectComponent page={page} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('redirects to the destination URL', async () => {
    vi.spyOn(Scrivito, 'isUserLoggedIn').mockReturnValue(true)
    vi.spyOn(Scrivito, 'urlFor').mockReturnValue('https://example.com/target')
    const replace = mockLocationReplace()

    const destination = new Scrivito.Link({ url: 'https://example.com/target' })
    const page = Redirect.create({ destination })

    render(<RedirectComponent page={page} />)

    await waitFor(() =>
      expect(replace).toHaveBeenCalledWith('https://example.com/target'),
    )
  })

  it('prompts login instead of redirecting when login is required', async () => {
    vi.spyOn(Scrivito, 'isUserLoggedIn').mockReturnValue(false)
    const ensureUserIsLoggedIn = vi
      .spyOn(Scrivito, 'ensureUserIsLoggedIn')
      .mockImplementation(() => {})
    vi.spyOn(Scrivito, 'urlFor').mockReturnValue('https://example.com/target')
    const replace = mockLocationReplace()

    const destination = new Scrivito.Link({ url: 'https://example.com/target' })
    const page = Redirect.create({ requireLogin: true, destination })

    render(<RedirectComponent page={page} />)

    await waitFor(() => expect(ensureUserIsLoggedIn).toHaveBeenCalled())
    expect(replace).not.toHaveBeenCalled()
  })
})

import { useEffect } from 'react'
import {
  ensureUserIsLoggedIn,
  isEditorLoggedIn,
  isUserLoggedIn,
  Link,
  load,
  Obj,
  provideComponent,
  urlFor,
} from 'scrivito'
import { Redirect } from './RedirectObjClass'

export const RedirectComponent = ({ page }: { page: Obj }) => {
  const requireLogin = page.get('requireLogin') as boolean
  const destination = page.get('destination') as Link | null

  useEffect(() => {
    if (requireLogin && !isUserLoggedIn()) {
      ensureUserIsLoggedIn()
      return
    }

    if (!destination) return

    load(() => urlFor(destination)).then((url) => {
      if (!url) return

      if (destination.isExternal() && window.top) {
        window.top.location.replace(url)
      } else {
        window.location.replace(url)
      }
    })
  }, [requireLogin, destination])

  if (!destination && isEditorLoggedIn()) {
    return (
      <main id="main">
        <div className="container d-flex h-100">
          <div className="alert alert-warning d-flex m-auto">
            <i
              className="bi bi-exclamation-circle bi-2x"
              aria-hidden="true"
            ></i>
            <div className="my-auto mx-2">
              This obj never renders any content but triggers a redirect to the
              specified target. <br />
              Select a redirect target in the page properties.
            </div>
          </div>
        </div>
      </main>
    )
  }

  return null
}
provideComponent(Redirect, RedirectComponent)

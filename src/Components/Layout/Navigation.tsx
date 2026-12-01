import { ChildListTag, connect, LinkTag, Obj } from 'scrivito'

export const Navigation = connect(function Navigation() {
  const root = Obj.root()

  return (
    <nav className="navigation">
      <div className="container">
        <LinkTag to={root} className="navigation__logo">
          <img
            src="/favicon.svg"
            alt="Logo"
            className="navigation__logo-image"
          />
        </LinkTag>
        <ChildListTag parent={root ?? undefined} className="navigation__list" />
      </div>
    </nav>
  )
})

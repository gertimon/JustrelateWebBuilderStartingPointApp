import { ChildListTag, connect, LinkTag, Obj } from 'scrivito'
import { LanguageSwitch } from './LanguageSwitch'
import { NavigationSearch } from './NavigationSearch'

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
        <ChildListTag
          parent={root ?? undefined}
          className="navigation__list"
          renderChild={(child) => {
            if (child.get('hideInNavigation')) return <></>
            return (
              <li>
                <LinkTag to={child} className="navigation__link">
                  {child.get('title') as string}
                </LinkTag>
              </li>
            )
          }}
        />
        <LanguageSwitch />
        <NavigationSearch />
      </div>
    </nav>
  )
})

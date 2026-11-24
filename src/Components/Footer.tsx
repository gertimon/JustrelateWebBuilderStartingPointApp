import {
  connect,
  ContentTag,
  currentPage,
  InPlaceEditingOff,
  Obj,
} from 'scrivito'

export const Footer = connect(function Footer() {
  const root = Obj.root()
  if (!root) return null

  const content = (
    <ContentTag
      tag="footer"
      className="footer"
      content={root}
      attribute="footer"
    />
  )

  if (currentPage()?.id() === root.id()) return content

  return <InPlaceEditingOff>{content}</InPlaceEditingOff>
})

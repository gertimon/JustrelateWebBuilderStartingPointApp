import { connect, currentPage, Obj, urlFor } from 'scrivito'
import { ensureString } from 'src/utils/ensureString'

export const Breadcrumb = connect(function Breadcrumb() {
  const page = currentPage()
  if (!page) return null

  const ancestors = page
    .ancestors()
    .filter((ancestor): ancestor is Obj => ancestor !== null)
  const trail = [...ancestors, page]

  if (trail.length < 2) return null

  return (
    <nav aria-label="Breadcrumb" className="breadcrumb container">
      <ol className="breadcrumb__list container">
        {trail.map((item, index) => (
          <BreadcrumbItem
            key={item.id()}
            item={item}
            isCurrent={index === trail.length - 1}
          />
        ))}
      </ol>
      {trail && <BreadcrumbJsonLd trail={trail} />}
    </nav>
  )
})

const BreadcrumbItem = connect(function BreadcrumbItem({
  item,
  isCurrent,
}: {
  item: Obj
  isCurrent: boolean
}) {
  const title = ensureString(item.get('title')) || item.id()

  return (
    <li className="breadcrumb__item" aria-current={isCurrent || undefined}>
      {isCurrent ? title : <a href={urlFor(item)}>{title}</a>}
    </li>
  )
})

const BreadcrumbJsonLd = connect(function BreadcrumbJsonLd({
  trail,
}: {
  trail: Obj[]
}) {
  const json = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: ensureString(item.get('title')) || item.id(),
      item: urlFor(item),
    })),
  }

  return (
    <script
      type="application/ld+json"
      // content is JSON.stringify of structured data, not user-supplied HTML
      // eslint-disable-next-line @eslint-react/dom-no-dangerously-set-innerhtml
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  )
})

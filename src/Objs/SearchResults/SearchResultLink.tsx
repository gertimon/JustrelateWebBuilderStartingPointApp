import { ReactNode } from 'react'
import { Binary, connect, LinkTag, Obj } from 'scrivito'
import { ensureString } from 'src/utils/ensureString'

export function titleFor(result: Obj): string {
  return (
    ensureString(result.get('title')) ||
    ensureString(result.get('alternativeText')) ||
    result.path() ||
    result.id()
  )
}

// Binary content (Image/Video/Download) isn't part of the page tree, so it's
// opened via its direct content URL instead of Scrivito's page routing.
export const SearchResultLink = connect(function SearchResultLink({
  result,
  title,
  className,
  children,
}: {
  result: Obj
  title: string
  className?: string
  children?: ReactNode
}) {
  const blob = result.get('blob')
  const isBinary = !!blob
  const linkText = (blob instanceof Binary && blob.filename()) || title

  if (isBinary) {
    return (
      <a
        href={result.contentUrl()}
        className={className}
        target="_blank"
        rel="noreferrer"
      >
        {children ?? linkText}
      </a>
    )
  }

  return (
    <LinkTag to={result} className={className}>
      {children ?? title}
    </LinkTag>
  )
})

import { connect, Obj } from 'scrivito'
import { ImageTag } from 'src/Components/Elements/ImageTag'
import { isImage } from 'src/Objs/Image/ImageObjClass'
import { usesAiForObj } from 'src/utils/usesAiForObj'
import { SearchResultLink, titleFor } from './SearchResultLink'

export function SearchResultsImageGrid({ results }: { results: Obj[] }) {
  return (
    <ul className="search-results__grid row">
      {results.map((result) => (
        <SearchResultsImageGridItem key={result.id()} result={result} />
      ))}
    </ul>
  )
}

const SearchResultsImageGridItem = connect(function SearchResultsImageGridItem({
  result,
}: {
  result: Obj
}) {
  const title = titleFor(result)

  return (
    <li className="search-results__grid-item col-mo-12 col-ta-6 col-de-4">
      <SearchResultLink
        result={result}
        title={title}
        className="search-results__grid-link"
      >
        {isImage(result) ? (
          // The caption below already labels the link, so the thumbnail
          // itself is decorative here and gets an empty alt text to avoid
          // announcing the same text twice to screen readers.
          <ImageTag
            content={result}
            alt=""
            usesAi={usesAiForObj(result)}
            className="search-results__grid-thumbnail aspect-ratio--4-3 img-fluid"
          />
        ) : (
          <div
            className="search-results__grid-placeholder aspect-ratio--4-3"
            aria-hidden="true"
          />
        )}
        <span className="search-results__grid-caption">{title}</span>
      </SearchResultLink>
    </li>
  )
})

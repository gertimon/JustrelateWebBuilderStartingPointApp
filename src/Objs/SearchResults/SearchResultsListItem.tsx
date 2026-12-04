import { connect, extractText, Obj } from 'scrivito'
import { ImageTag } from 'src/Components/Elements/ImageTag'
import { isImage } from 'src/Objs/Image/ImageObjClass'
import { alternativeTextForObj } from 'src/utils/alternativeTextForObj'
import { usesAiForObj } from 'src/utils/usesAiForObj'
import { SearchResultLink, titleFor } from './SearchResultLink'

export const SearchResultsListItem = connect(function SearchResultsListItem({
  result,
}: {
  result: Obj
}) {
  const title = titleFor(result)
  const description = extractText(result, { length: 200 })
  const descriptionParagraph = !!description && (
    <p className="search-results__description">{description}</p>
  )
  const link = (
    <SearchResultLink
      result={result}
      title={title}
      className="search-results__title"
    />
  )

  if (!isImage(result)) {
    return (
      <li className="search-results__item">
        {link}
        {descriptionParagraph}
      </li>
    )
  }

  return (
    <li className="search-results__item">
      <div className="row">
        <div className="col-de-2 col-ta-4 col-12">
          <ImageTag
            content={result}
            alt={alternativeTextForObj(result)}
            usesAi={usesAiForObj(result)}
            className="img-fluid"
          />
        </div>
        <div className="col-de-10 col-ta-8 col-12">
          {link}
          {descriptionParagraph}
        </div>
      </div>
    </li>
  )
})

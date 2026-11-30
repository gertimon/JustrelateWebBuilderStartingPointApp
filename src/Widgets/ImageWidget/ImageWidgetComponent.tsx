import {
  provideComponent,
  isInPlaceEditingActive,
  LinkTag,
  connect,
  Link,
  WidgetTag,
} from 'scrivito'
import { ImageWidget } from './ImageWidgetClass'
import { ImageTag } from 'src/Components/Elements/ImageTag'
import { alternativeTextForObj } from 'src/utils/alternativeTextForObj'
import { usesAiForObj } from 'src/utils/usesAiForObj'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'
import { CSSProperties } from 'react'

provideComponent(
  ImageWidget,
  connect(({ widget }) => {
    const classNames = ['widget', 'image-widget']
    const alignment = widget.get('alignment')
    if (alignment) classNames.push(`image-widget--align-${alignment}`)

    let style: CSSProperties | undefined
    const height = widget.get('height')
    if (height) style = { ...style, height }
    const width = widget.get('width')
    if (width) style = { ...style, width }
    const objectFit = widget.get('objectFit')
    if (height && objectFit === 'cover') style = { ...style, objectFit }

    return (
      <WidgetTag
        className={classNames.join(' ')}
        style={widgetSpacingStyle(widget)}
      >
        <LinkWrapper link={widget.get('link')}>
          <ImageTag
            alt={
              widget.get('alternativeText') ||
              alternativeTextForObj(widget.get('image'))
            }
            className={
              widget.get('roundCorners') ? 'image-widget--rounded' : undefined
            }
            attribute="image"
            content={widget}
            style={style}
            loading="lazy"
            usesAi={usesAiForObj(widget.get('image'))}
          />
        </LinkWrapper>
      </WidgetTag>
    )
  }),
)

const LinkWrapper = connect(function LinkWrapper({
  link,
  children,
}: {
  link: Link | null
  children: React.ReactNode
}) {
  if (isInPlaceEditingActive()) return children
  if (!link) return children

  return <LinkTag to={link}>{children}</LinkTag>
})

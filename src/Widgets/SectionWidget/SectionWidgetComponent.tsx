import { provideComponent, ContentTag, WidgetTag } from 'scrivito'
import { SectionWidget } from './SectionWidgetClass'
import { ImageOrVideo, TogglePlayPauseRef } from '../../Components/ImageOrVideo'
import { useRef } from 'react'

provideComponent(SectionWidget, ({ widget }) => {
  const togglePlayPauseRef = useRef<TogglePlayPauseRef>(null)
  const classNames = ['widget', 'section-widget']

  const backgroundColor = widget.get('backgroundColor')
  if (backgroundColor && backgroundColor !== 'transparent') {
    classNames.push(`section-widget--background-${backgroundColor}`)
  }

  if (widget.get('showPadding')) classNames.push('section-widget--padded')

  classNames.push(
    `section-widget--container-${widget.get('containerWidth') || 'fixed'}`,
  )

  return (
    <WidgetTag
      tag="section"
      className={classNames.join(' ')}
      onClick={(e) => togglePlayPauseRef.current?.togglePlayPause(e)}
    >
      <ImageOrVideo
        widget={widget}
        attribute="backgroundImage"
        className={
          widget.get('backgroundAnimateOnHover') ? 'img-zoom' : undefined
        }
        togglePlayPauseRef={togglePlayPauseRef}
      />
      <ContentTag
        tag="div"
        content={widget}
        className="section-widget__content"
        attribute="content"
      />
    </WidgetTag>
  )
})

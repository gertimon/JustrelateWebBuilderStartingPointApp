import { provideComponent, WidgetTag } from 'scrivito'
import { widgetSpacingStyle } from '../../utils/widgetSpacingStyle'
import './VimeoVideoWidget.scss'
import { VimeoVideoWidget } from './VimeoVideoWidgetClass'

provideComponent(VimeoVideoWidget, ({ widget }) => {
  const vimeoVideoId = widget.get('vimeoVideoId')
  const aspectRatioValue = widget.get('aspectRatio') || '16-9'

  if (!vimeoVideoId) {
    return (
      <div className="alert alert-info">
        Provide a Vimeo video ID in the widget properties.
      </div>
    )
  }

  return (
    <WidgetTag
      className="widget vimeo-video-widget"
      style={widgetSpacingStyle(widget)}
    >
      {/* The iframe is absolutely positioned to fill the aspect-ratio box, so
          that box has to be a separate element from the margin/padding set by
          editors above. */}
      <div
        className={`vimeo-video-widget__embed aspect-ratio--${aspectRatioValue}`}
      >
        <iframe
          title="Vimeo Video Widget"
          src={`https://player.vimeo.com/video/${vimeoVideoId}?dnt=1`}
          className="vimeo-video-widget--fullsize-iframe"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </WidgetTag>
  )
})

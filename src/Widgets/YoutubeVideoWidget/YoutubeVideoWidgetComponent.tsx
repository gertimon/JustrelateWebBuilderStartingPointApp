import { provideComponent, WidgetTag } from 'scrivito'
import { widgetSpacingStyle } from '../../utils/widgetSpacingStyle'
import './YoutubeVideoWidget.scss'
import { YoutubeVideoWidget } from './YoutubeVideoWidgetClass'

provideComponent(YoutubeVideoWidget, ({ widget }) => {
  const youtubeVideoId = widget.get('youtubeVideoId')
  const aspectRatioValue = widget.get('aspectRatio') || '16-9'

  if (!youtubeVideoId) {
    return (
      <div className="alert alert-info">
        Provide a YouTube video ID in the widget properties.
      </div>
    )
  }

  return (
    <WidgetTag
      className="widget youtube-video-widget"
      style={widgetSpacingStyle(widget)}
    >
      {/* The iframe is absolutely positioned to fill the aspect-ratio box, so
          that box has to be a separate element from the margin/padding set by
          editors above. */}
      <div
        className={`youtube-video-widget__embed aspect-ratio--${aspectRatioValue}`}
      >
        <iframe
          title="Youtube Video Widget"
          src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}`}
          className="youtube-video-widget--fullsize-iframe"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </WidgetTag>
  )
})

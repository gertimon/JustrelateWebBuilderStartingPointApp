import { connect, ContentTag, urlFor } from 'scrivito'
import { Coordinate } from './OpenStreetMapWidgetUtils'

export const MarkerPopup = connect(function MarkerPopup({
  coord,
}: {
  coord: Coordinate
}) {
  const link = coord.markerWidget.get('link')
  const url = link && urlFor(link)

  return (
    <div className="marker-popup">
      <h5>{coord.headline || coord.address}</h5>

      <ContentTag attribute="content" content={coord.markerWidget} tag="div" />

      {link && (
        <a
          className="cta bg-primary --small"
          href={url || '#'}
          target={link.target() || undefined}
          rel="noopener noreferrer nofollow"
        >
          {link.title() || url}
        </a>
      )}
    </div>
  )
})

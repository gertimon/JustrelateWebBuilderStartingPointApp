import { provideComponent, WidgetTag, Widget } from 'scrivito'
import { HorizontalLineWidget } from './HorizontalLineWidgetClass'
import { ImageTag } from 'src/Components/Elements/ImageTag'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'

export const HorizontalLineWidgetComponent = ({
  widget,
}: {
  widget: Widget
}) => {
  const thickness = widget.get('thickness') || '1px'
  const lineStyle = { borderTopWidth: thickness as string }
  const showLogo = widget.get('showLogo')
  const logo = widget.get('logo')

  return (
    <WidgetTag
      className="widget horizontal-line-widget"
      style={widgetSpacingStyle(widget)}
    >
      {showLogo ? (
        <div
          className="horizontal-line-widget__with-logo"
          role="separator"
          aria-orientation="horizontal"
        >
          <span className="horizontal-line-widget__line" style={lineStyle} />
          <span className="horizontal-line-widget__logo">
            {logo ? (
              <ImageTag
                attribute="logo"
                content={widget}
                alt=""
                loading="lazy"
              />
            ) : (
              <img src="/favicon.svg" alt="" loading="lazy" />
            )}
          </span>
          <span className="horizontal-line-widget__line" style={lineStyle} />
        </div>
      ) : (
        <hr className="horizontal-line-widget__line" style={lineStyle} />
      )}
    </WidgetTag>
  )
}

provideComponent(HorizontalLineWidget, HorizontalLineWidgetComponent)

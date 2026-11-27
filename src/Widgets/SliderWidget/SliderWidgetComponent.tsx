import { provideComponent, WidgetTag, connect } from 'scrivito'
import { SliderWidget } from './SliderWidgetClass'
import { Slider } from 'src/Components/Elements/Slider'
import { ImageTag } from 'src/Components/Elements/ImageTag'
import { alternativeTextForObj } from 'src/utils/alternativeTextForObj'
import { usesAiForObj } from 'src/utils/usesAiForObj'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'

provideComponent(
  SliderWidget,
  connect(({ widget }) => {
    const images = widget.get('images')
    if (!images.length) {
      return (
        <WidgetTag
          className="widget slider-widget"
          style={widgetSpacingStyle(widget)}
        >
          <div className="alert alert-warning">
            Add at least one image in the widget properties.
          </div>
        </WidgetTag>
      )
    }

    return (
      <WidgetTag
        className="widget slider-widget"
        style={widgetSpacingStyle(widget)}
      >
        <Slider
          ariaLabel="Image slider"
          autoScrollInterval={widget.get('autoScrollInterval')}
          slides={images.map((image) => (
            <ImageTag
              key={image.id()}
              attribute="blob"
              content={image}
              alt={alternativeTextForObj(image)}
              usesAi={usesAiForObj(image)}
            />
          ))}
        />
      </WidgetTag>
    )
  }),
)

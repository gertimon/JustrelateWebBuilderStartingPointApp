import {
  provideComponent,
  LinkTag,
  WidgetTag,
  connect,
  Widget,
  Link,
} from 'scrivito'
import { LinkListWidget } from './LinkListWidgetClass'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'

export const LinkListWidgetComponent = connect(
  ({ widget }: { widget: Widget }) => {
    const links = widget.get('links') as Link[]
    const ListTag = (widget.get('listType') as string) === 'ol' ? 'ol' : 'ul'

    return (
      <WidgetTag
        className="widget link-list-widget"
        style={widgetSpacingStyle(widget)}
      >
        <ListTag>
          {links.map((link, i) => (
            <li key={i}>
              <LinkTag to={link}>{link.title() || link.url() || ''}</LinkTag>
            </li>
          ))}
        </ListTag>
      </WidgetTag>
    )
  },
)

provideComponent(LinkListWidget, LinkListWidgetComponent)

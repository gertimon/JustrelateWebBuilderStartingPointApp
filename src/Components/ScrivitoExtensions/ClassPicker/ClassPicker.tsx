import { connect, uiContext } from 'scrivito'
import { ensureString } from 'src/utils/ensureString'
import './ClassPicker.scss'

const LOREM_IPSUM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'

export type ClassPickerItem = {
  key: string
  cssClass: string
  title?: string
  description?: string
  group?: string
  deprecated?: boolean
}

export type ClassPickerOptions = {
  text?: boolean | string
  size?: 'small' | 'medium' | 'large'
}

type ClassPickerProps = {
  attributeValue: unknown
  items: ClassPickerItem[]
  options?: ClassPickerOptions
  readOnly: boolean
  updateAttributeValue: (value: string) => void
}

export const ClassPicker = connect(function ClassPicker({
  attributeValue,
  items,
  options,
  readOnly,
  updateAttributeValue,
}: ClassPickerProps) {
  const theme = (uiContext() || { theme: null }).theme
  if (!theme) return null

  const size = options?.size || 'small'
  const sampleText = sampleTextFor(options?.text)
  const currentValue = ensureString(attributeValue) || items[0]?.key
  const visibleItems = items.filter(
    (item) => !item.deprecated || item.key === currentValue,
  )

  return (
    <div className={`class-picker scrivito_${theme} class-picker--${size}`}>
      {groupByGroup(visibleItems).map(([group, groupItems]) => (
        <div className="class-picker-group" key={group || '_ungrouped'}>
          {group && <div className="class-picker-group-title">{group}</div>}
          <div className="class-picker-swatches">
            {groupItems.map((item) => (
              <div className="class-picker-item" key={item.key}>
                <button
                  type="button"
                  aria-current={currentValue === item.key}
                  aria-label={item.title || item.key}
                  title={item.description}
                  className={[
                    'class-picker-swatch',
                    item.cssClass,
                    currentValue === item.key
                      ? 'class-picker-swatch-active'
                      : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  disabled={readOnly}
                  onClick={() => updateAttributeValue(item.key)}
                >
                  {sampleText && (
                    <span className="class-picker-swatch-text">
                      {sampleText}
                    </span>
                  )}
                </button>
                <span className="class-picker-item-label">
                  {item.title || item.key}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
})

function sampleTextFor(text: ClassPickerOptions['text']): string | null {
  if (!text) return null
  return text === true ? LOREM_IPSUM : text
}

function groupByGroup(
  items: ClassPickerItem[],
): [string | undefined, ClassPickerItem[]][] {
  const groups = new Map<string | undefined, ClassPickerItem[]>()
  items.forEach((item) => {
    const list = groups.get(item.group)
    if (list) list.push(item)
    else groups.set(item.group, [item])
  })
  return [...groups.entries()]
}

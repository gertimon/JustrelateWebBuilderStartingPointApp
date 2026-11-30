import { useState } from 'react'
import {
  provideComponent,
  connect,
  isInPlaceEditingActive,
  currentPage,
} from 'scrivito'
import { ChevronDownIcon, ChevronUpIcon } from 'src/Components/Elements/Icons'
import { jsonLd } from './Schemas'
import { SchemaWidget, SchemaWidgetInstance } from './SchemaWidgetClass'

const SchemaLd = connect(({ schema }: { schema: SchemaWidgetInstance }) => {
  const type = schema.get('type')
  const page = currentPage()

  if (!type) {
    return isInPlaceEditingActive() ? (
      <div className="alert alert-warning">No type selected</div>
    ) : null
  }

  const createJsonLd = jsonLd[type]

  if (!createJsonLd) {
    return isInPlaceEditingActive() ? (
      <div className="alert alert-warning">Unknown type: {type}</div>
    ) : null
  }

  const json = createJsonLd(schema, page)

  return <SchemaWidgetComponent type={type} json={json} />
})

export const SchemaWidgetComponent = ({
  type,
  json,
}: {
  type: string
  json: object
}) => {
  const [open, setOpen] = useState(false)
  return (
    <>
      {isInPlaceEditingActive() && (
        <div className="alert alert-info">
          <strong>Json for {type}</strong>
          <div>
            <button
              className="cta bg-primary --small"
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Hide JSON' : 'Show JSON'}
            >
              {open ? <ChevronUpIcon /> : <ChevronDownIcon />}
            </button>
            <a
              href="https://developers.google.com/search/docs/appearance/structured-data"
              className="cta bg-primary --small ms-2"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              Validate your markup
            </a>
          </div>
          {open && <pre>{JSON.stringify(json, null, 2)}</pre>}
        </div>
      )}
      {json && (
        <script
          type="application/ld+json"
          // content is JSON.stringify of structured data, not user-supplied HTML
          // eslint-disable-next-line @eslint-react/dom-no-dangerously-set-innerhtml
          dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
        />
      )}
    </>
  )
}

provideComponent(SchemaWidget, ({ widget }) => {
  return <SchemaLd schema={widget} />
})

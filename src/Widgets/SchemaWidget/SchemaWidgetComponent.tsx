import { useState } from 'react'
import {
  provideComponent,
  connect,
  isInPlaceEditingActive,
  currentPage,
  validationResultsFor,
} from 'scrivito'
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CopyIcon,
  ExternalLinkIcon,
} from 'src/Components/Elements/Icons'
import { copyToClipboard } from 'src/utils/copyToClipboard'
import { jsonLd } from './Schemas'
import { SchemaWidget, SchemaWidgetInstance } from './SchemaWidgetClass'

const VALIDATED_ATTRIBUTES = ['email', 'telephone']

export function alertClassFor(schema: SchemaWidgetInstance): string {
  const results = VALIDATED_ATTRIBUTES.flatMap((attribute) =>
    validationResultsFor(schema, attribute),
  )

  if (results.some((result) => result.severity === 'error')) {
    return 'alert-danger'
  }
  if (results.some((result) => result.severity === 'warning')) {
    return 'alert-warning'
  }
  return 'alert-info'
}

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

  return (
    <SchemaWidgetComponent
      type={type}
      json={json}
      alertClassName={alertClassFor(schema)}
    />
  )
})

export const SchemaWidgetComponent = ({
  type,
  json,
  alertClassName = 'alert-info',
}: {
  type: string
  json: object
  alertClassName?: string
}) => {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyJson = () => {
    copyToClipboard(JSON.stringify(json, null, 2)).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <>
      {isInPlaceEditingActive() && (
        <div className={`alert ${alertClassName}`}>
          <strong>Json for {type}</strong>
          <div>
            <button
              className="cta bg-primary --small"
              onClick={() => setOpen(!open)}
              title={open ? 'Hide JSON' : 'Show JSON'}
              aria-label={open ? 'Hide JSON' : 'Show JSON'}
            >
              {open ? <ChevronUpIcon /> : <ChevronDownIcon />}
            </button>
            <button
              className="cta bg-primary --small ms-2"
              onClick={copyJson}
              title="Copy JSON"
              aria-label="Copy JSON"
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
            </button>
            <a
              href="https://developers.google.com/search/docs/appearance/structured-data"
              className="cta bg-primary --small ms-2"
              target="_blank"
              rel="noopener noreferrer nofollow"
              title="Validate your markup"
              aria-label="Validate your markup"
            >
              <ExternalLinkIcon />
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

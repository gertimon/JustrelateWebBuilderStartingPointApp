import { fireEvent, render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { OpenStreetMapWidget } from 'src/Widgets/OpenStreetMapWidget/OpenStreetMapWidgetClass'
import { JsonEditor } from './JsonEditor'

function makeWidget(legend?: Record<string, unknown>) {
  const widget = new OpenStreetMapWidget(
    legend === undefined ? {} : { legend: JSON.stringify(legend) },
  )
  Page.create({ body: [widget] })
  return widget
}

const baseConfig = { primary: '', secondary: '' }

function textboxAt(index: number): HTMLElement {
  const input = screen.getAllByRole('textbox')[index]
  if (!input) throw new Error(`No textbox at index ${index}`)
  return input
}

beforeEach(() => {
  vi.spyOn(Scrivito, 'uiContext').mockReturnValue({ theme: 'light' })
  vi.spyOn(Scrivito, 'canEdit').mockReturnValue(true)
})

afterEach(() => vi.restoreAllMocks())

describe('JsonEditor', () => {
  it('renders nothing when there is no UI theme (not inside the Scrivito editor)', () => {
    vi.spyOn(Scrivito, 'uiContext').mockReturnValue(null)
    const widget = makeWidget()

    const { container } = render(
      <JsonEditor widget={widget} attribute="legend" baseConfig={baseConfig} />,
    )

    expect(container).toBeEmptyDOMElement()
  })

  it('renders a field with its label for every base config key when the attribute is empty', () => {
    const widget = makeWidget()

    render(
      <JsonEditor
        widget={widget}
        attribute="legend"
        baseConfig={baseConfig}
        options={{ keyLabels: { primary: 'Primary color' } }}
      />,
    )

    expect(screen.getByText('Primary color')).toBeInTheDocument()
    expect(screen.getByText('secondary')).toBeInTheDocument()
    expect(screen.getAllByRole('textbox')).toHaveLength(2)
  })

  it('reads existing values from the stored JSON', () => {
    const widget = makeWidget({ primary: 'Headquarters' })

    render(
      <JsonEditor widget={widget} attribute="legend" baseConfig={baseConfig} />,
    )

    expect(screen.getByDisplayValue('Headquarters')).toBeInTheDocument()
  })

  it('backfills a base config key that is missing from already-stored JSON', () => {
    const widget = makeWidget({ primary: 'Headquarters' })

    render(
      <JsonEditor
        widget={widget}
        attribute="legend"
        baseConfig={{ primary: '', secondary: '', tertiary: '' }}
      />,
    )

    expect(screen.getByText('tertiary')).toBeInTheDocument()
    expect(screen.getAllByRole('textbox')).toHaveLength(3)
  })

  it('keeps a key no longer present in the base config as an ordinary, non-protected field', () => {
    const widget = makeWidget({ primary: '', secondary: '', stale: 'old value' })

    render(
      <JsonEditor
        widget={widget}
        attribute="legend"
        baseConfig={baseConfig}
        options={{ allowRemovingFields: true }}
      />,
    )

    expect(screen.getByDisplayValue('old value')).toBeInTheDocument()

    fireEvent.click(screen.getByTitle('Remove stale'))

    expect(JSON.parse(widget.get('legend') as string)).toEqual({
      primary: '',
      secondary: '',
    })
  })

  it('persists an edited value as JSON on the attribute', () => {
    const widget = makeWidget({ primary: '', secondary: '' })

    render(
      <JsonEditor
        widget={widget}
        attribute="legend"
        baseConfig={baseConfig}
        options={{ keyLabels: { primary: 'Primary color' } }}
      />,
    )

    fireEvent.change(textboxAt(0), {
      target: { value: 'Headquarters' },
    })

    expect(JSON.parse(widget.get('legend') as string)).toEqual({
      primary: 'Headquarters',
      secondary: '',
    })
  })

  it('falls back to the base config for malformed stored JSON', () => {
    const widget = new OpenStreetMapWidget({ legend: 'not json' })
    Page.create({ body: [widget] })

    render(
      <JsonEditor widget={widget} attribute="legend" baseConfig={baseConfig} />,
    )

    expect(screen.getAllByRole('textbox')).toHaveLength(2)
  })

  it('renders a boolean value as a checkbox inline in the field header', () => {
    const widget = makeWidget({ primary: true })

    render(
      <JsonEditor
        widget={widget}
        attribute="legend"
        baseConfig={{ primary: false }}
      />,
    )

    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeChecked()
    expect(checkbox.closest('.json-editor-field-header')).not.toBeNull()

    fireEvent.click(checkbox)

    expect(JSON.parse(widget.get('legend') as string)).toEqual({
      primary: false,
    })
  })

  it('gives repeated field names distinct ids, so each label only controls its own field', () => {
    const nestedBaseConfig = {
      list: [{ flag: true }, { flag: false }],
    }
    const widget = makeWidget(nestedBaseConfig)

    render(
      <JsonEditor
        widget={widget}
        attribute="legend"
        baseConfig={nestedBaseConfig}
      />,
    )

    const checkboxes = screen.getAllByRole('checkbox', { name: 'flag' })
    expect(checkboxes).toHaveLength(2)
    expect(checkboxes[0]?.id).not.toBe(checkboxes[1]?.id)

    fireEvent.click(checkboxes[1] as HTMLElement)

    expect(JSON.parse(widget.get('legend') as string)).toEqual({
      list: [{ flag: true }, { flag: true }],
    })
  })

  it('never shows a remove button for a base config key, even when removal is allowed', () => {
    const widget = makeWidget()

    render(
      <JsonEditor
        widget={widget}
        attribute="legend"
        baseConfig={baseConfig}
        options={{ allowRemovingFields: true }}
      />,
    )

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('allows adding and removing extra fields when enabled', () => {
    const widget = makeWidget()

    render(
      <JsonEditor
        widget={widget}
        attribute="legend"
        baseConfig={baseConfig}
        options={{ allowAddingFields: true, allowRemovingFields: true }}
      />,
    )

    fireEvent.change(screen.getByPlaceholderText('New field name'), {
      target: { value: 'extra' },
    })
    fireEvent.click(screen.getByRole('button', { name: '+ Add field' }))

    expect(JSON.parse(widget.get('legend') as string)).toEqual({
      primary: '',
      secondary: '',
      extra: '',
    })

    fireEvent.click(screen.getByTitle('Remove extra'))

    expect(JSON.parse(widget.get('legend') as string)).toEqual({
      primary: '',
      secondary: '',
    })
  })

  it('disables inputs and add actions when read-only', () => {
    vi.spyOn(Scrivito, 'canEdit').mockReturnValue(false)
    const widget = makeWidget()

    render(
      <JsonEditor
        widget={widget}
        attribute="legend"
        baseConfig={baseConfig}
        options={{ allowAddingFields: true }}
      />,
    )

    screen.getAllByRole('textbox').forEach((input) => {
      expect(input).toBeDisabled()
    })
    expect(screen.getByRole('button', { name: '+ Add field' })).toBeDisabled()
  })
})

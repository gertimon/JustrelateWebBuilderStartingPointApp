import { act, fireEvent, render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { copyToClipboard } from 'src/utils/copyToClipboard'
import { SchemaWidget } from './SchemaWidgetClass'
import { alertClassFor, SchemaWidgetComponent } from './SchemaWidgetComponent'

vi.mock('src/utils/copyToClipboard', () => ({
  copyToClipboard: vi.fn().mockResolvedValue(undefined),
}))

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('SchemaWidgetComponent', () => {
  it('renders the JSON-LD script tag for visitors, without the editor panel', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    const json = { '@type': 'Person', name: 'Jane' }

    render(<SchemaWidgetComponent type="Person" json={json} />)

    expect(screen.queryByText('Json for Person')).not.toBeInTheDocument()
    const script = document.querySelector('script[type="application/ld+json"]')
    expect(script?.innerHTML).toBe(JSON.stringify(json))
  })

  it('shows the editor panel while in-place editing, collapsed by default', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(true)

    render(<SchemaWidgetComponent type="Person" json={{ name: 'Jane' }} />)

    expect(screen.getByText('Json for Person')).toBeInTheDocument()
    expect(screen.queryByText(/"name": "Jane"/)).not.toBeInTheDocument()
  })

  it('toggles the JSON preview open and closed', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(true)

    render(<SchemaWidgetComponent type="Person" json={{ name: 'Jane' }} />)

    fireEvent.click(screen.getByRole('button', { name: 'Show JSON' }))
    expect(screen.getByText(/"name": "Jane"/)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Hide JSON' }))
    expect(screen.queryByText(/"name": "Jane"/)).not.toBeInTheDocument()
  })

  it('copies the formatted JSON and briefly confirms, then reverts', async () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(true)
    vi.useFakeTimers()

    render(<SchemaWidgetComponent type="Person" json={{ name: 'Jane' }} />)
    const copyButton = screen.getByRole('button', { name: 'Copy JSON' })
    const iconBefore = copyButton.innerHTML

    await act(async () => {
      fireEvent.click(copyButton)
      await Promise.resolve()
    })

    expect(copyToClipboard).toHaveBeenCalledWith(
      JSON.stringify({ name: 'Jane' }, null, 2),
    )
    expect(copyButton.innerHTML).not.toBe(iconBefore)

    await act(async () => {
      vi.advanceTimersByTime(2000)
    })

    expect(copyButton.innerHTML).toBe(iconBefore)
  })

  it('links to the Rich Results Test to validate the markup', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(true)

    render(<SchemaWidgetComponent type="Person" json={{ name: 'Jane' }} />)

    expect(
      screen.getByRole('link', { name: 'Validate your markup' }),
    ).toHaveAttribute(
      'href',
      'https://developers.google.com/search/docs/appearance/structured-data',
    )
  })

  it('colors the editor panel according to the given validationClasses', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(true)

    render(
      <SchemaWidgetComponent
        type="Person"
        json={{ name: 'Jane' }}
        validationClasses={['alert-danger', 'bg-danger']}
      />,
    )

    expect(screen.getByText('Json for Person').parentElement).toHaveClass(
      'alert',
      'alert-danger',
    )
  })
})

describe('alertClassFor', () => {
  function makeWidget() {
    const widget = new SchemaWidget({ type: 'Person' })
    Page.create({ body: [widget] })
    return widget
  }

  afterEach(() => vi.restoreAllMocks())

  it('is alert-info when there are no validation results', () => {
    vi.spyOn(Scrivito, 'validationResultsFor').mockReturnValue([])

    expect(alertClassFor(makeWidget())).toEqual(['alert-info', 'bg-primary'])
  })

  it('is alert-warning when the worst result is a warning', () => {
    vi.spyOn(Scrivito, 'validationResultsFor').mockReturnValue([
      { message: 'Not a valid phone number.', severity: 'warning' },
    ])

    expect(alertClassFor(makeWidget())).toEqual([
      'alert-warning',
      'bg-warning',
    ])
  })

  it('is alert-danger when the worst result is an error, even alongside a warning', () => {
    vi.spyOn(Scrivito, 'validationResultsFor')
      .mockReturnValueOnce([
        { message: 'Not a valid e-mail address.', severity: 'error' },
      ])
      .mockReturnValueOnce([
        { message: 'Not a valid phone number.', severity: 'warning' },
      ])

    expect(alertClassFor(makeWidget())).toEqual(['alert-danger', 'bg-danger'])
  })
})

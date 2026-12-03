import { fireEvent, render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { PresetInputEditor } from './PresetInputEditor'

const presets = ['1px', '2px', '3px']

function renderEditor(
  props: Partial<Parameters<typeof PresetInputEditor>[0]> = {},
) {
  const updateAttributeValue = vi.fn()
  render(
    <PresetInputEditor
      attributeValue="2px"
      presets={presets}
      readOnly={false}
      updateAttributeValue={updateAttributeValue}
      {...props}
    />,
  )
  return updateAttributeValue
}

afterEach(() => vi.restoreAllMocks())

describe('PresetInputEditor', () => {
  it('renders nothing when there is no UI theme (not inside the Scrivito editor)', () => {
    vi.spyOn(Scrivito, 'uiContext').mockReturnValue(null)

    const { container } = render(
      <PresetInputEditor
        attributeValue="2px"
        presets={presets}
        readOnly={false}
        updateAttributeValue={vi.fn()}
      />,
    )

    expect(container).toBeEmptyDOMElement()
  })

  it('marks the preset matching the current value as active', () => {
    vi.spyOn(Scrivito, 'uiContext').mockReturnValue({ theme: 'light' })
    renderEditor({ attributeValue: '2px' })

    expect(screen.getByRole('button', { name: '2px' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    expect(screen.getByRole('button', { name: '1px' })).toHaveAttribute(
      'aria-current',
      'false',
    )
  })

  it('falls back to an empty string for a non-string attribute value', () => {
    vi.spyOn(Scrivito, 'uiContext').mockReturnValue({ theme: 'light' })
    renderEditor({ attributeValue: undefined })

    expect(screen.getByRole('textbox')).toHaveValue('')
    presets.forEach((preset) => {
      expect(screen.getByRole('button', { name: preset })).toHaveAttribute(
        'aria-current',
        'false',
      )
    })
  })

  it('updates the value when a preset button is clicked', () => {
    vi.spyOn(Scrivito, 'uiContext').mockReturnValue({ theme: 'light' })
    const updateAttributeValue = renderEditor()

    fireEvent.click(screen.getByRole('button', { name: '3px' }))

    expect(updateAttributeValue).toHaveBeenCalledWith('3px')
  })

  it('updates the value when typing a custom value', () => {
    vi.spyOn(Scrivito, 'uiContext').mockReturnValue({ theme: 'light' })
    const updateAttributeValue = renderEditor()

    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: '0.5rem' },
    })

    expect(updateAttributeValue).toHaveBeenCalledWith('0.5rem')
  })

  it('disables the presets and the input when read-only', () => {
    vi.spyOn(Scrivito, 'uiContext').mockReturnValue({ theme: 'light' })
    renderEditor({ readOnly: true })

    expect(screen.getByRole('button', { name: '1px' })).toBeDisabled()
    expect(screen.getByRole('textbox')).toBeDisabled()
  })
})

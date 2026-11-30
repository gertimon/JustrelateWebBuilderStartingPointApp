import { copyToClipboard } from './copyToClipboard'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('copyToClipboard', () => {
  it('uses the async Clipboard API when it is available', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    await copyToClipboard('hello')

    expect(writeText).toHaveBeenCalledWith('hello')
  })

  it('falls back to execCommand when the Clipboard API is blocked', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: vi
          .fn()
          .mockRejectedValue(new DOMException('blocked', 'NotAllowedError')),
      },
      configurable: true,
    })
    const execCommand = vi.fn()
    document.execCommand = execCommand

    await copyToClipboard('hello')

    expect(execCommand).toHaveBeenCalledWith('copy')
    expect(document.querySelectorAll('textarea')).toHaveLength(0)
  })
})

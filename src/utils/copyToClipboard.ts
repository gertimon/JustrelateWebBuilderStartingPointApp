// The async Clipboard API is blocked by the browser's Permissions Policy
// inside the Scrivito in-place editing iframe, so it fails there with a
// NotAllowedError. Fall back to the legacy execCommand, which isn't gated
// by that policy.
export async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    copyWithExecCommand(text)
  }
}

function copyWithExecCommand(text: string) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.focus()
  textarea.select()

  try {
    document.execCommand('copy')
  } finally {
    document.body.removeChild(textarea)
  }
}

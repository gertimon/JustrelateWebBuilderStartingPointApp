// Same pre-existing leaflet typings mismatch as leafletGlobalSetup.ts — a
// default import is required here too, to compare against the exact
// reference it assigns to window.L.
// eslint-disable-next-line import-x/default
import L from 'leaflet'

describe('leafletGlobalSetup', () => {
  it('exposes the leaflet module as window.L for leaflet.markercluster', async () => {
    await import('./leafletGlobalSetup')

    expect((window as unknown as { L: typeof L }).L).toBe(L)
  })
})

import L from 'leaflet'

// leaflet.markercluster@1.5.3 ships a UMD build whose factory reads the bare
// global `L` directly (it never imports/requires leaflet itself), so it
// needs `window.L` to already point at our real leaflet instance before its
// module body runs. This file must be the first static import inside
// OpenStreetMapLeafletView.tsx: ES module evaluation runs each import fully,
// in declaration order, before the next one starts, so this assignment
// completes before `react-leaflet-cluster` (which statically imports
// `leaflet.markercluster`) is evaluated.
//
// Use the default import here (not `import * as L`) so this is the exact
// same object reference that `react-leaflet-cluster`'s own `import L from
// 'leaflet'` resolves to. With a namespace import, bundlers create a fresh
// wrapper object for `L` that's disconnected from that reference — the
// markercluster plugin then attaches `MarkerClusterGroup` to the wrapper
// instead of the real module, which is why bundled/production builds threw
// "L.MarkerClusterGroup is not a constructor" even though it worked in the
// (unbundled) editor dev build.
;(window as unknown as { L: typeof L }).L = L

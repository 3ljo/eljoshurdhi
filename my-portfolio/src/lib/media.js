// Every raster the site ships, by name. Generated renders carry their prompt
// inside the file (impeccable embed-prompt); screenshots carry their source
// URL and capture date the same way.
//
// Images live in public/media/img as <name>-<width>.(avif|webp).

export const images = {
  portrait: { widths: [720, 1080, 1440, 2160], w: 2160, h: 1920 },
  eshb: { widths: [640, 1024, 1600, 2032], w: 2033, h: 1124 },
  sage: { widths: [640, 1024, 1600, 2688], w: 2688, h: 1152 },
  cvclimber: { widths: [640, 1024, 1600, 2048], w: 2048, h: 1360 },
  receptionist: { widths: [640, 1024, 1600, 2048], w: 2048, h: 1360 },
  nderto: { widths: [640, 1024, 1600, 2048], w: 2048, h: 1360 },
  denaro: { widths: [640, 1024, 1600, 2048], w: 2048, h: 1360 },
  posters: { widths: [640, 1024, 1600, 2048], w: 2048, h: 1360 },
  shopper: { widths: [640, 1024, 1600, 2048], w: 2048, h: 1360 },
  laptop: { widths: [560, 900, 1280, 1792], w: 1792, h: 2240 },

  // Free stock photos (CC0, StockSnap via Openverse; no credit needed, see
  // public/media/img/STOCK-CREDITS.md). WebP only: `avif: false`.
  'stock-client-local': { widths: [640, 960], w: 960, h: 640, avif: false },
  'stock-client-ecom': { widths: [640, 960], w: 960, h: 642, avif: false },
  'stock-client-startup': { widths: [640, 960], w: 960, h: 642, avif: false },
  'stock-client-personal': { widths: [640, 960], w: 960, h: 640, avif: false },
  'stock-client-b2b': { widths: [640, 960], w: 960, h: 642, avif: false },
  'stock-trade-salon': { widths: [640, 960], w: 960, h: 678, avif: false },
  'stock-trade-barber': { widths: [640, 960], w: 960, h: 640, avif: false },
  'stock-trade-roofer': { widths: [640, 960], w: 960, h: 642, avif: false },
  'stock-trade-painter': { widths: [640, 960], w: 960, h: 644, avif: false },
  'stock-trade-cleaning': { widths: [640, 960], w: 960, h: 640, avif: false },
  'stock-trade-restaurant': { widths: [640, 960], w: 960, h: 638, avif: false },
  'stock-trade-gbp': { widths: [640, 960], w: 960, h: 640, avif: false },
  'stock-pkg-starter': { widths: [640, 960], w: 960, h: 638, avif: false },
  'stock-pkg-growth': { widths: [640, 960], w: 960, h: 640, avif: false },
  'stock-pkg-full': { widths: [640, 960], w: 960, h: 794, avif: false },
}

export const srcSet = (name, ext) =>
  images[name].widths.map(width => `/media/img/${name}-${width}.${ext} ${width}w`).join(', ')

export const largest = name => {
  const { widths } = images[name]
  return `/media/img/${name}-${widths[widths.length - 1]}.webp`
}

// The studio photos (Eljo in the leather chair), in public/media/studio as
// <name>-<width>.webp, all 1520x2688 at full size.
export const studioSrcSet = name => [640, 960, 1520].map(w => `/media/studio/${name}-${w}.webp ${w}w`).join(', ')

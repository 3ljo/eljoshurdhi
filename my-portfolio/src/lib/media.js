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
}

export const srcSet = (name, ext) =>
  images[name].widths.map(width => `/media/img/${name}-${width}.${ext} ${width}w`).join(', ')

export const largest = name => {
  const { widths } = images[name]
  return `/media/img/${name}-${widths[widths.length - 1]}.webp`
}

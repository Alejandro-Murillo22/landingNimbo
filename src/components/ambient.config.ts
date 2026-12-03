interface GradientField {
  color: `var(--nimbo-ambient-${string})` | `#${string}`
  /** Ellipse radii and positions relative to the containing frame. */
  radius: readonly [number, number]
  position: readonly [number, number]
  /** Low-contrast fields merge into the main gradient without defined edges. */
  strength?: number
}

export const ambientFields = [
  // Shadows break up the left-biased, low-luminance reflections. All sections
  // share this one document-length composition rather than repeating a tile.
  { color: 'var(--nimbo-ambient-base)', radius: [44, 12], position: [54, 9], strength: 76 },
  { color: 'var(--nimbo-ambient-base)', radius: [54, 16], position: [66, 48], strength: 84 },
  { color: 'var(--nimbo-ambient-base)', radius: [40, 13], position: [35, 81], strength: 68 },
  { color: 'var(--nimbo-ambient-mineral)', radius: [54, 17], position: [-14, 8], strength: 76 },
  { color: 'var(--nimbo-ambient-mineral)', radius: [58, 18], position: [-18, 36], strength: 64 },
  { color: 'var(--nimbo-ambient-mineral)', radius: [50, 16], position: [-12, 62], strength: 70 },
  { color: 'var(--nimbo-ambient-mineral)', radius: [60, 19], position: [-20, 90], strength: 62 },
] as const satisfies readonly GradientField[]

export const ambientSettings = {
  grain: {
    baseFrequency: 0.89,
    octaves: 3,
    seed: 19,
    tileSize: 512,
    contrast: 1.85,
    tint: '#B8B8B8',
    threshold: 0.67,
  },
} as const

export function createGradient(fields: readonly GradientField[] = ambientFields): string {
  return fields.map(({ color, radius, position, strength = 100 }) => {
    const [rx, ry] = radius
    const [x, y] = position

    const stop = (coverage: number) =>
      `color-mix(in srgb, ${color} ${coverage * strength / 100}%, transparent)`

    // Tighter shoulders give the charcoal forms definition without hard edges.
    return `radial-gradient(ellipse ${rx}% ${ry}% at ${x}% ${y}%, ${strength === 100 ? color : stop(100)} 0%, ${stop(78)} 18%, ${stop(38)} 43%, ${stop(8)} 70%, ${stop(0)} 100%)`
  }).join(', ')
}

export function createGrainMask(): string {
  // Match the texture to the actual illuminated fields. Their rightmost edge
  // ends before the center, leaving the rest of the surface clean and dark.
  return createGradient(ambientFields
    .filter(({ color }) => color === 'var(--nimbo-ambient-mineral)')
    .map((field) => ({ ...field, color: '#000' as const })))
}

export function createGrainTexture(contrast: number = ambientSettings.grain.contrast): string {
  const { baseFrequency, octaves, seed, tileSize, tint, threshold } = ambientSettings.grain
  const tonalRange = contrast === 1 ? '' : ['R', 'G', 'B'].map((channel) =>
    `<feFunc${channel} type="linear" slope="${contrast}" intercept="${(1 - contrast) / 2}"/>`).join('')
  // Only the bright tail of the static noise becomes neutral metallic dust.
  // Variable alpha gives the fine specks different luminosities without blur.
  const maskSlope = 1 / (1 - threshold)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${tileSize}" height="${tileSize}" viewBox="0 0 ${tileSize} ${tileSize}"><filter id="grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${baseFrequency}" numOctaves="${octaves}" seed="${seed}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer>${tonalRange}<feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0"/><feComponentTransfer result="dust-mask"><feFuncA type="linear" slope="${maskSlope}" intercept="${-threshold * maskSlope}"/></feComponentTransfer><feFlood flood-color="${tint}"/><feComposite in2="dust-mask" operator="in"/></filter><rect width="100%" height="100%" filter="url(#grain)"/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

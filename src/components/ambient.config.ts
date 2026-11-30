interface GradientField {
  color: `var(--nimbo-ambient-${string})`
  /** Ellipse radii and positions relative to the containing frame. */
  radius: readonly [number, number]
  position: readonly [number, number]
}

export const ambientFields = [
  { color: 'var(--nimbo-ambient-warm)', radius: [85, 88], position: [2, 100] },
  { color: 'var(--nimbo-ambient-slate)', radius: [82, 90], position: [103, 58] },
  { color: 'var(--nimbo-ambient-mineral)', radius: [80, 85], position: [46, -8] },
] as const satisfies readonly GradientField[]

export const ambientSettings = {
  grain: {
    baseFrequency: 0.87,
    octaves: 3,
    seed: 19,
    tileSize: 256,
  },
} as const

export function createGradient(): string {
  return ambientFields.map(({ color, radius, position }) => {
    const [rx, ry] = radius
    const [x, y] = position

    const stop = (strength: number) =>
      `color-mix(in srgb, ${color} ${strength}%, transparent)`

    // Broad stops preserve the organic composition; CSS controls intensity.
    return `radial-gradient(ellipse ${rx}% ${ry}% at ${x}% ${y}%, ${color} 0%, ${stop(83)} 24%, ${stop(42)} 53%, ${stop(12)} 78%, ${stop(0)} 100%)`
  }).join(', ')
}

export function createGrainTexture(): string {
  const { baseFrequency, octaves, seed, tileSize } = ambientSettings.grain
  // Embedded SVG, with a fixed seed and seamless, opaque monochrome output.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${tileSize}" height="${tileSize}" viewBox="0 0 ${tileSize} ${tileSize}"><filter id="grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${baseFrequency}" numOctaves="${octaves}" seed="${seed}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter><rect width="100%" height="100%" filter="url(#grain)"/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

function hexToRgb(value: string): [number, number, number] | null {
  const normalized = value.trim().replace(/^#/, '')
  const expanded = normalized.length === 3
    ? normalized.split('').map((channel) => `${channel}${channel}`).join('')
    : normalized
  if (!/^[0-9a-f]{6}$/iu.test(expanded)) return null

  return [0, 2, 4].map((index) => Number.parseInt(expanded.slice(index, index + 2), 16)) as [number, number, number]
}

function relativeLuminance(channel: number): number {
  const normalized = channel / 255
  return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4
}

export function contrastAgainstWhite(value: string): number {
  const rgb = hexToRgb(value)
  if (!rgb) return 0
  const luminance = 0.2126 * relativeLuminance(rgb[0]) + 0.7152 * relativeLuminance(rgb[1]) + 0.0722 * relativeLuminance(rgb[2])
  return 1.05 / (luminance + 0.05)
}

export function isAccessibleAccentColor(value: string): boolean {
  return contrastAgainstWhite(value) >= 4.5
}

export const accentPalette = [
  { name: 'Pino', value: '#176b59' },
  { name: 'Azul noche', value: '#24557a' },
  { name: 'Ciruela', value: '#713b73' },
  { name: 'Terracota', value: '#97412d' },
] as const

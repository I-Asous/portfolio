export const PIN_COLORS = [
  '#ef4444',
  '#f97316',
  '#f59e0b',
  '#22c55e',
  '#3b82f6',
  '#a855f7',
  '#ec4899',
] as const

export type PinColor = (typeof PIN_COLORS)[number]

const HEX_COLOR_RE = /^#[0-9a-f]{6}$/i

export function isValidHexColor(value: unknown): value is string {
  return typeof value === 'string' && HEX_COLOR_RE.test(value)
}

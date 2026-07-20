/** WCAG 2.2 contrast utilities — used in CI token audits */

export type ContrastLevel = 'AA' | 'AA-large' | 'AAA' | 'AAA-large';

const THRESHOLDS: Record<ContrastLevel, number> = {
  AA: 4.5,
  'AA-large': 3,
  AAA: 7,
  'AAA-large': 4.5,
};

function expandHex(hex: string): string {
  const raw = hex.replace('#', '').trim();
  if (raw.length === 3) {
    return raw
      .split('')
      .map((c) => c + c)
      .join('');
  }
  return raw.slice(0, 6);
}

export function parseHexColor(hex: string): [number, number, number] {
  const expanded = expandHex(hex);
  const r = parseInt(expanded.slice(0, 2), 16);
  const g = parseInt(expanded.slice(2, 4), 16);
  const b = parseInt(expanded.slice(4, 6), 16);
  if ([r, g, b].some((v) => Number.isNaN(v))) {
    throw new Error(`Invalid hex color: ${hex}`);
  }
  return [r, g, b];
}

function channelLinear(value: number): number {
  const s = value / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHexColor(hex);
  return 0.2126 * channelLinear(r) + 0.7152 * channelLinear(g) + 0.0722 * channelLinear(b);
}

export function contrastRatio(foreground: string, background: string): number {
  const l1 = relativeLuminance(foreground);
  const l2 = relativeLuminance(background);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function meetsContrast(
  foreground: string,
  background: string,
  level: ContrastLevel = 'AA',
): boolean {
  return contrastRatio(foreground, background) >= THRESHOLDS[level];
}

export function formatContrastRatio(ratio: number): string {
  return `${ratio.toFixed(2)}:1`;
}

import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const tokens = Object.fromEntries(
  [...readFileSync('src/styles/tokens.css', 'utf8').matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map(
    ([, name, hex]) => [name, hex],
  ),
) as Record<string, string>;

function luminance(name: string) {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((at) => {
    const value = parseInt((tokens[name] ?? '').slice(at, at + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Text color, background. Add a pair when a new one is used.
it.each([
  ['ink', 'bg'],
  ['ink', 'card'],
  ['ink', 'active'],
  ['mute', 'bg'],
  ['mute', 'card'],
  ['mute', 'active'],
  ['acc', 'bg'],
  ['on-ink', 'ink'],
  ['on-ink', 'acc'],
  ['ink', 'glow'],
  ['mute', 'glow'],
  ['acc', 'glow'],
  ['blue', 'glow'],
  ['warm', 'glow'],
  ['ink', 'active-warm'],
  ['mute', 'active-warm'],
])('%s on %s has a contrast of at least 4.5:1', (text, background) => {
  const [light = 0, dark = 0] = [luminance(text), luminance(background)].sort((a, b) => b - a);
  expect((light + 0.05) / (dark + 0.05)).toBeGreaterThanOrEqual(4.5);
});

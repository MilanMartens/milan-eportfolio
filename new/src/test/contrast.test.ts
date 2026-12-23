import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const stylesheet: string = readFileSync('src/styles.css', 'utf8');

function color(name: string): string {
  const match: RegExpMatchArray | null = stylesheet.match(
    new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})\\s*;`, 'i'),
  );
  if (!match) throw new Error(`Kleur ${name} ontbreekt in het thema`);
  return match[1];
}

function luminance(hex: string): number {
  const components: number[] = [1, 3, 5].map((offset: number): number => {
    const value: number = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return (
    components[0] * 0.2126 + components[1] * 0.7152 + components[2] * 0.0722
  );
}

function contrast(foreground: string, background: string): number {
  const first: number = luminance(color(foreground));
  const second: number = luminance(color(background));
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

test('tekst en interactieve kleuren hebben voldoende contrast op hun vlakken', (): void => {
  const combinations: [string, string][] = [
    ['cream', 'forest'],
    ['muted', 'forest'],
    ['turquoise', 'forest'],
    ['cream', 'ocean'],
    ['muted', 'ocean'],
    ['sky', 'ocean'],
    ['gold', 'ocean'],
    ['cream', 'ruby'],
    ['muted', 'ruby'],
    ['coral', 'ruby'],
    ['sun', 'ruby'],
    ['ink', 'sand'],
    ['ink-muted', 'sand'],
    ['ochre', 'sand'],
    ['ink', 'paper'],
    ['ink-muted', 'paper'],
    ['ochre', 'paper'],
    ['ink', 'sun'],
    ['ink', 'sun-hover'],
  ];
  combinations.forEach(([foreground, background]: [string, string]): void => {
    expect(
      contrast(foreground, background),
      `${foreground} op ${background}`,
    ).toBeGreaterThanOrEqual(4.5);
  });
});

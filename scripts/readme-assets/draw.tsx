/** Satori rendering plus shared pieces: section marks, stars and logos. */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { CSSProperties, ReactNode } from 'react';
import satori, { type Font, type FontWeight } from 'satori';
import { googleFont } from './fetch';
import { LOGOS } from './paths';
import { FONT_WEIGHTS, INK, type Kind, SHAPES } from './tokens';

let fonts: Promise<Font[]> | undefined;

function loadFonts(): Promise<Font[]> {
  fonts ??= Promise.all(
    Object.entries(FONT_WEIGHTS).flatMap(([name, weights]) =>
      weights.map(async (weight) => ({
        name,
        weight: weight as FontWeight,
        style: 'normal' as const,
        data: await Bun.file(await googleFont(name, weight)).arrayBuffer()
      }))
    )
  );
  return fonts;
}

type Size =
  | { width: number }
  | { height: number }
  | { width: number; height: number };

/** An SVG of `node`; text is outlined because GitHub strips web fonts from README images. */
export async function render(node: ReactNode, size: Size): Promise<string> {
  return `${await satori(node, { ...size, fonts: await loadFonts() })}\n`;
}

export function heightOf(svg: string): number {
  return Number(svg.match(/height="([\d.]+)"/)?.[1]);
}

export function Mark({
  kind,
  size,
  style
}: {
  kind: Kind;
  size: number;
  style?: CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      {SHAPES[kind].body}
    </svg>
  );
}

export function Star({ r }: { r: number }) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    return `${(r + rad * Math.cos(a)).toFixed(2)},${(r + rad * Math.sin(a)).toFixed(2)}`;
  });
  return (
    <svg width={r * 2} height={r * 2} viewBox={`0 0 ${r * 2} ${r * 2}`}>
      <polygon points={points.join(' ')} fill={INK} />
    </svg>
  );
}

function isDark(colour: string): boolean {
  if (colour === 'black') return true;
  let h = colour.slice(1);
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  const [r = 0, g = 0, b = 0] = [0, 2, 4].map((i) =>
    Number.parseInt(h.slice(i, i + 2), 16)
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 100;
}

/** Swap dark fills for the on-ink foreground; brand colours stay as they are. */
function onInk(svg: string, fg: string): string {
  return svg.replace(
    /(fill|stroke)(="|:)(#[0-9a-fA-F]{3,6}|black)/g,
    (_, attr, sep, colour) => `${attr}${sep}${isDark(colour) ? fg : colour}`
  );
}

// Figma exports carry preserveAspectRatio="none" and overflow="visible", which
// would stretch or spill the logo out of its box.
const ROOT_ATTR_DROP =
  /\s(width|height|viewBox|version|id|style|class|preserveAspectRatio|overflow)="[^"]*"/g;

/** scripts/logos/<name>.svg scaled into a box. `fg` recolours dark fills for use on ink; `viewBox` crops. */
export function Logo({
  name,
  size,
  fg,
  recolor = {},
  viewBox
}: {
  name: string;
  size: number | [number, number];
  fg?: string;
  recolor?: Record<string, string>;
  viewBox?: string;
}) {
  const [w, h] = typeof size === 'number' ? [size, size] : size;
  let svg = readFileSync(join(LOGOS, `${name}.svg`), 'utf8').replace(
    /<\?xml[^>]*\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>/g,
    ''
  );
  svg = svg.replace(/<svg\b([^>]*)>/, (_, attrs: string) => {
    const attr = (k: string) =>
      attrs.match(new RegExp(`\\s${k}="([^"]*)"`))?.[1];
    const box =
      viewBox ?? attr('viewBox') ?? `0 0 ${attr('width')} ${attr('height')}`;
    return `<svg${attrs.replace(ROOT_ATTR_DROP, '')} viewBox="${box}" width="${w}" height="${h}">`;
  });
  for (const [from, to] of Object.entries(recolor))
    svg = svg.replaceAll(from, to);
  if (fg) svg = onInk(svg, fg);
  const src = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
  return <img src={src} width={w} height={h} />;
}

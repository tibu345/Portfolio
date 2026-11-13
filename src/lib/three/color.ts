/**
 * Resolves a CSS custom property holding any CSS colour (the theme uses oklch) to sRGB in 0–1,
 * by letting the browser paint it. Returns `fallback` if the property is missing or unparsable.
 */
export function cssVarToRgb(name: string, fallback: [number, number, number]): [number, number, number] {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!value || !ctx) return fallback;

  ctx.canvas.width = ctx.canvas.height = 1;
  ctx.fillStyle = '#000';
  ctx.fillStyle = value; // ignored if the browser cannot parse it
  if (ctx.fillStyle === '#000000' && !/^(#0{3,8}|black)$/i.test(value)) return fallback;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

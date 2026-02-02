/**
 * Color palettes for terminal applications
 */

import { Color, RGB } from './types';

/**
 * Standard ANSI colors (0-7)
 */
export const ANSI = {
  black: new Color(0),
  red: new Color(1),
  green: new Color(2),
  yellow: new Color(3),
  blue: new Color(4),
  magenta: new Color(5),
  cyan: new Color(6),
  white: new Color(7),
} as const;

/**
 * Bright ANSI colors (8-15)
 */
export const ANSIBright = {
  black: new Color(8),
  red: new Color(9),
  green: new Color(10),
  yellow: new Color(11),
  blue: new Color(12),
  magenta: new Color(13),
  cyan: new Color(14),
  white: new Color(15),
} as const;

/**
 * Complete ANSI palette (0-15)
 */
export const ANSIColors = {
  ...ANSI,
  brightBlack: ANSIBright.black,
  brightRed: ANSIBright.red,
  brightGreen: ANSIBright.green,
  brightYellow: ANSIBright.yellow,
  brightBlue: ANSIBright.blue,
  brightMagenta: ANSIBright.magenta,
  brightCyan: ANSIBright.cyan,
  brightWhite: ANSIBright.white,
} as const;

/**
 * Web-safe named colors
 */
export const WebColors = {
  // Reds
  indianRed: new Color('#CD5C5C'),
  lightCoral: new Color('#F08080'),
  salmon: new Color('#FA8072'),
  darkSalmon: new Color('#E9967A'),
  lightSalmon: new Color('#FFA07A'),
  crimson: new Color('#DC143C'),
  red: new Color('#FF0000'),
  fireBrick: new Color('#B22222'),
  darkRed: new Color('#8B0000'),

  // Pinks
  pink: new Color('#FFC0CB'),
  lightPink: new Color('#FFB6C1'),
  hotPink: new Color('#FF69B4'),
  deepPink: new Color('#FF1493'),
  mediumVioletRed: new Color('#C71585'),
  paleVioletRed: new Color('#DB7093'),

  // Oranges
  coral: new Color('#FF7F50'),
  tomato: new Color('#FF6347'),
  orangeRed: new Color('#FF4500'),
  darkOrange: new Color('#FF8C00'),
  orange: new Color('#FFA500'),

  // Yellows
  gold: new Color('#FFD700'),
  yellow: new Color('#FFFF00'),
  lightYellow: new Color('#FFFFE0'),
  lemonChiffon: new Color('#FFFACD'),

  // Purples
  lavender: new Color('#E6E6FA'),
  thistle: new Color('#D8BFD8'),
  plum: new Color('#DDA0DD'),
  violet: new Color('#EE82EE'),
  orchid: new Color('#DA70D6'),
  fuchsia: new Color('#FF00FF'),
  magenta: new Color('#FF00FF'),
  mediumOrchid: new Color('#BA55D3'),
  mediumPurple: new Color('#9370DB'),
  rebeccaPurple: new Color('#663399'),
  blueViolet: new Color('#8A2BE2'),
  darkViolet: new Color('#9400D3'),
  darkOrchid: new Color('#9932CC'),
  darkMagenta: new Color('#8B008B'),
  purple: new Color('#800080'),
  indigo: new Color('#4B0082'),

  // Greens
  greenYellow: new Color('#ADFF2F'),
  chartreuse: new Color('#7FFF00'),
  lawnGreen: new Color('#7CFC00'),
  lime: new Color('#00FF00'),
  limeGreen: new Color('#32CD32'),
  paleGreen: new Color('#98FB98'),
  lightGreen: new Color('#90EE90'),
  mediumSpringGreen: new Color('#00FA9A'),
  springGreen: new Color('#00FF7F'),
  mediumSeaGreen: new Color('#3CB371'),
  seaGreen: new Color('#2E8B57'),
  forestGreen: new Color('#228B22'),
  green: new Color('#008000'),
  darkGreen: new Color('#006400'),
  yellowGreen: new Color('#9ACD32'),
  oliveDrab: new Color('#6B8E23'),
  olive: new Color('#808000'),
  darkOliveGreen: new Color('#556B2F'),
  mediumAquamarine: new Color('#66CDAA'),
  darkSeaGreen: new Color('#8FBC8F'),
  lightSeaGreen: new Color('#20B2AA'),
  darkCyan: new Color('#008B8B'),
  teal: new Color('#008080'),

  // Blues
  aqua: new Color('#00FFFF'),
  cyan: new Color('#00FFFF'),
  lightCyan: new Color('#E0FFFF'),
  paleTurquoise: new Color('#AFEEEE'),
  aquamarine: new Color('#7FFFD4'),
  turquoise: new Color('#40E0D0'),
  mediumTurquoise: new Color('#48D1CC'),
  darkTurquoise: new Color('#00CED1'),
  cadetBlue: new Color('#5F9EA0'),
  steelBlue: new Color('#4682B4'),
  lightSteelBlue: new Color('#B0C4DE'),
  powderBlue: new Color('#B0E0E6'),
  lightBlue: new Color('#ADD8E6'),
  skyBlue: new Color('#87CEEB'),
  lightSkyBlue: new Color('#87CEFA'),
  deepSkyBlue: new Color('#00BFFF'),
  dodgerBlue: new Color('#1E90FF'),
  cornflowerBlue: new Color('#6495ED'),
  royalBlue: new Color('#4169E1'),
  blue: new Color('#0000FF'),
  mediumBlue: new Color('#0000CD'),
  darkBlue: new Color('#00008B'),
  navy: new Color('#000080'),
  midnightBlue: new Color('#191970'),

  // Browns
  cornsilk: new Color('#FFF8DC'),
  blanchedAlmond: new Color('#FFEBCD'),
  bisque: new Color('#FFE4C4'),
  navajoWhite: new Color('#FFDEAD'),
  wheat: new Color('#F5DEB3'),
  burlyWood: new Color('#DEB887'),
  tan: new Color('#D2B48C'),
  rosyBrown: new Color('#BC8F8F'),
  sandyBrown: new Color('#F4A460'),
  goldenrod: new Color('#DAA520'),
  darkGoldenrod: new Color('#B8860B'),
  peru: new Color('#CD853F'),
  chocolate: new Color('#D2691E'),
  saddleBrown: new Color('#8B4513'),
  sienna: new Color('#A0522D'),
  brown: new Color('#A52A2A'),
  maroon: new Color('#800000'),

  // Whites
  white: new Color('#FFFFFF'),
  snow: new Color('#FFFAFA'),
  honeydew: new Color('#F0FFF0'),
  mintCream: new Color('#F5FFFA'),
  azure: new Color('#F0FFFF'),
  aliceBlue: new Color('#F0F8FF'),
  ghostWhite: new Color('#F8F8FF'),
  whiteSmoke: new Color('#F5F5F5'),
  seashell: new Color('#FFF5EE'),
  beige: new Color('#F5F5DC'),
  oldLace: new Color('#FDF5E6'),
  floralWhite: new Color('#FFFAF0'),
  ivory: new Color('#FFFFF0'),
  antiqueWhite: new Color('#FAEBD7'),
  linen: new Color('#FAF0E6'),
  lavenderBlush: new Color('#FFF0F5'),
  mistyRose: new Color('#FFE4E1'),

  // Grays
  gainsboro: new Color('#DCDCDC'),
  lightGray: new Color('#D3D3D3'),
  silver: new Color('#C0C0C0'),
  darkGray: new Color('#A9A9A9'),
  gray: new Color('#808080'),
  dimGray: new Color('#696969'),
  lightSlateGray: new Color('#778899'),
  slateGray: new Color('#708090'),
  darkSlateGray: new Color('#2F4F4F'),
  black: new Color('#000000'),
} as const;

/**
 * Grayscale palette (24 levels from 232-255)
 */
export function grayscale(level: number): Color {
  // Clamp to valid range
  level = Math.max(0, Math.min(23, level));
  return new Color(232 + level);
}

/**
 * Get a color from the 6x6x6 color cube (16-231)
 */
export function colorCube(r: number, g: number, b: number): Color {
  // Clamp values to 0-5
  r = Math.max(0, Math.min(5, r));
  g = Math.max(0, Math.min(5, g));
  b = Math.max(0, Math.min(5, b));
  return new Color(16 + 36 * r + 6 * g + b);
}

/**
 * Create a color from RGB values
 */
export function rgb(r: number, g: number, b: number): Color {
  r = Math.max(0, Math.min(255, Math.round(r)));
  g = Math.max(0, Math.min(255, Math.round(g)));
  b = Math.max(0, Math.min(255, Math.round(b)));
  const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  return new Color(hex);
}

/**
 * Create a color from a hex string
 */
export function hex(value: string): Color {
  if (!value.startsWith('#')) {
    value = '#' + value;
  }
  return new Color(value);
}

/**
 * Create a color from HSL values
 */
export function hsl(h: number, s: number, l: number): Color {
  // Normalize h to 0-360, s and l to 0-1
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(1, s));
  l = Math.max(0, Math.min(1, l));

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;

  let r = 0, g = 0, b = 0;

  if (h < 60) {
    r = c; g = x; b = 0;
  } else if (h < 120) {
    r = x; g = c; b = 0;
  } else if (h < 180) {
    r = 0; g = c; b = x;
  } else if (h < 240) {
    r = 0; g = x; b = c;
  } else if (h < 300) {
    r = x; g = 0; b = c;
  } else {
    r = c; g = 0; b = x;
  }

  return rgb(
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255)
  );
}

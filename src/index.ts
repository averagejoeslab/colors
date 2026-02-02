/**
 * @puppuccino/colors
 *
 * Color palette library for terminal applications
 */

// Core types
export type { RGB, HSL, TerminalColor } from './types';
export { ColorProfile, NoColor, Color, AdaptiveColor, CompleteColor } from './types';

// Palettes
export {
  ANSI,
  ANSIBright,
  ANSIColors,
  WebColors,
  grayscale,
  colorCube,
  rgb,
  hex,
  hsl,
} from './palette';

// Themes
export type { ThemeColor, ThemeDefinition } from './theme';
export { Theme, DarkTheme, LightTheme, createAdaptiveTheme } from './theme';

/**
 * Core color types and interfaces
 */

/**
 * RGB color representation
 */
export interface RGB {
  r: number;
  g: number;
  b: number;
}

/**
 * HSL color representation
 */
export interface HSL {
  h: number;
  s: number;
  l: number;
}

/**
 * Color profile levels
 */
export enum ColorProfile {
  None = 0,
  ANSI = 1,
  ANSI256 = 2,
  TrueColor = 3,
}

/**
 * Base interface for terminal colors
 */
export interface TerminalColor {
  /**
   * Get the ANSI escape sequence for this color as foreground
   */
  fg(profile: ColorProfile): string;

  /**
   * Get the ANSI escape sequence for this color as background
   */
  bg(profile: ColorProfile): string;

  /**
   * Get RGB representation of this color
   */
  toRGB(): RGB;

  /**
   * Get hex string representation
   */
  toHex(): string;
}

/**
 * No color - represents the absence of color styling
 */
export class NoColor implements TerminalColor {
  fg(_profile: ColorProfile): string {
    return '';
  }

  bg(_profile: ColorProfile): string {
    return '';
  }

  toRGB(): RGB {
    return { r: 0, g: 0, b: 0 };
  }

  toHex(): string {
    return '#000000';
  }
}

/**
 * A color specified by hex string or ANSI code
 */
export class Color implements TerminalColor {
  private value: string;
  private rgb: RGB | null = null;

  constructor(value: string | number) {
    if (typeof value === 'number') {
      this.value = String(value);
    } else {
      this.value = value;
    }
  }

  private parseToRGB(): RGB {
    if (this.rgb) return this.rgb;

    // Check if it's a hex color
    if (this.value.startsWith('#')) {
      let hex = this.value.slice(1);
      if (hex.length === 3) {
        hex = hex.split('').map(c => c + c).join('');
      }
      const num = parseInt(hex, 16);
      this.rgb = {
        r: (num >> 16) & 0xff,
        g: (num >> 8) & 0xff,
        b: num & 0xff,
      };
    } else {
      // Assume it's an ANSI color code
      const ansi = parseInt(this.value, 10);
      this.rgb = ansiToRGB(ansi);
    }

    return this.rgb;
  }

  fg(profile: ColorProfile): string {
    if (profile === ColorProfile.None) return '';

    // Check if it's a hex color
    if (this.value.startsWith('#')) {
      const rgb = this.parseToRGB();
      if (profile === ColorProfile.TrueColor) {
        return `\x1b[38;2;${rgb.r};${rgb.g};${rgb.b}m`;
      }
      // Downgrade to 256 or ANSI
      const ansi = rgbTo256(rgb);
      if (profile === ColorProfile.ANSI256) {
        return `\x1b[38;5;${ansi}m`;
      }
      // ANSI - use closest basic color
      const basic = ansi256ToBasic(ansi);
      return `\x1b[${30 + basic}m`;
    }

    // It's an ANSI code
    const code = parseInt(this.value, 10);
    if (code < 16 && profile === ColorProfile.ANSI) {
      // Basic color
      if (code < 8) {
        return `\x1b[${30 + code}m`;
      }
      return `\x1b[${90 + (code - 8)}m`;
    }
    return `\x1b[38;5;${code}m`;
  }

  bg(profile: ColorProfile): string {
    if (profile === ColorProfile.None) return '';

    // Check if it's a hex color
    if (this.value.startsWith('#')) {
      const rgb = this.parseToRGB();
      if (profile === ColorProfile.TrueColor) {
        return `\x1b[48;2;${rgb.r};${rgb.g};${rgb.b}m`;
      }
      const ansi = rgbTo256(rgb);
      if (profile === ColorProfile.ANSI256) {
        return `\x1b[48;5;${ansi}m`;
      }
      const basic = ansi256ToBasic(ansi);
      return `\x1b[${40 + basic}m`;
    }

    const code = parseInt(this.value, 10);
    if (code < 16 && profile === ColorProfile.ANSI) {
      if (code < 8) {
        return `\x1b[${40 + code}m`;
      }
      return `\x1b[${100 + (code - 8)}m`;
    }
    return `\x1b[48;5;${code}m`;
  }

  toRGB(): RGB {
    return this.parseToRGB();
  }

  toHex(): string {
    const rgb = this.parseToRGB();
    const r = rgb.r.toString(16).padStart(2, '0');
    const g = rgb.g.toString(16).padStart(2, '0');
    const b = rgb.b.toString(16).padStart(2, '0');
    return `#${r}${g}${b}`;
  }
}

/**
 * Adaptive color - provides different colors for light and dark backgrounds
 */
export class AdaptiveColor implements TerminalColor {
  private light: Color;
  private dark: Color;
  private isDark: boolean;

  constructor(options: { light: string; dark: string }, isDarkBackground = true) {
    this.light = new Color(options.light);
    this.dark = new Color(options.dark);
    this.isDark = isDarkBackground;
  }

  setDarkBackground(isDark: boolean): void {
    this.isDark = isDark;
  }

  fg(profile: ColorProfile): string {
    return this.isDark ? this.dark.fg(profile) : this.light.fg(profile);
  }

  bg(profile: ColorProfile): string {
    return this.isDark ? this.dark.bg(profile) : this.light.bg(profile);
  }

  toRGB(): RGB {
    return this.isDark ? this.dark.toRGB() : this.light.toRGB();
  }

  toHex(): string {
    return this.isDark ? this.dark.toHex() : this.light.toHex();
  }
}

/**
 * Complete color - provides exact values for each color profile
 */
export class CompleteColor implements TerminalColor {
  private trueColor: Color;
  private ansi256: Color;
  private ansi: Color;

  constructor(options: { trueColor: string; ansi256: string; ansi: string }) {
    this.trueColor = new Color(options.trueColor);
    this.ansi256 = new Color(options.ansi256);
    this.ansi = new Color(options.ansi);
  }

  fg(profile: ColorProfile): string {
    switch (profile) {
      case ColorProfile.TrueColor:
        return this.trueColor.fg(profile);
      case ColorProfile.ANSI256:
        return this.ansi256.fg(profile);
      case ColorProfile.ANSI:
        return this.ansi.fg(profile);
      default:
        return '';
    }
  }

  bg(profile: ColorProfile): string {
    switch (profile) {
      case ColorProfile.TrueColor:
        return this.trueColor.bg(profile);
      case ColorProfile.ANSI256:
        return this.ansi256.bg(profile);
      case ColorProfile.ANSI:
        return this.ansi.bg(profile);
      default:
        return '';
    }
  }

  toRGB(): RGB {
    return this.trueColor.toRGB();
  }

  toHex(): string {
    return this.trueColor.toHex();
  }
}

// Helper functions

/**
 * Convert ANSI color code to RGB
 */
function ansiToRGB(code: number): RGB {
  // Standard colors (0-15)
  if (code < 16) {
    const standard: RGB[] = [
      { r: 0, g: 0, b: 0 },       // black
      { r: 128, g: 0, b: 0 },     // red
      { r: 0, g: 128, b: 0 },     // green
      { r: 128, g: 128, b: 0 },   // yellow
      { r: 0, g: 0, b: 128 },     // blue
      { r: 128, g: 0, b: 128 },   // magenta
      { r: 0, g: 128, b: 128 },   // cyan
      { r: 192, g: 192, b: 192 }, // white
      { r: 128, g: 128, b: 128 }, // bright black
      { r: 255, g: 0, b: 0 },     // bright red
      { r: 0, g: 255, b: 0 },     // bright green
      { r: 255, g: 255, b: 0 },   // bright yellow
      { r: 0, g: 0, b: 255 },     // bright blue
      { r: 255, g: 0, b: 255 },   // bright magenta
      { r: 0, g: 255, b: 255 },   // bright cyan
      { r: 255, g: 255, b: 255 }, // bright white
    ];
    return standard[code];
  }

  // 216-color cube (16-231)
  if (code < 232) {
    const n = code - 16;
    const b = (n % 6) * 51;
    const g = (Math.floor(n / 6) % 6) * 51;
    const r = Math.floor(n / 36) * 51;
    return { r, g, b };
  }

  // Grayscale (232-255)
  const gray = (code - 232) * 10 + 8;
  return { r: gray, g: gray, b: gray };
}

/**
 * Convert RGB to 256-color palette index
 */
function rgbTo256(rgb: RGB): number {
  const { r, g, b } = rgb;

  // Check for grayscale
  if (r === g && g === b) {
    if (r < 8) return 16;
    if (r > 248) return 231;
    return Math.round((r - 8) / 10) + 232;
  }

  // Convert to 6x6x6 color cube
  const rIdx = Math.round((r / 255) * 5);
  const gIdx = Math.round((g / 255) * 5);
  const bIdx = Math.round((b / 255) * 5);

  return 16 + 36 * rIdx + 6 * gIdx + bIdx;
}

/**
 * Convert 256-color to basic ANSI (0-7)
 */
function ansi256ToBasic(code: number): number {
  if (code < 16) {
    return code % 8;
  }

  // Convert 256 to RGB, then find closest basic color
  const rgb = ansiToRGB(code);
  const { r, g, b } = rgb;

  // Simple luminance-based conversion
  let result = 0;
  if (r > 127) result |= 1;
  if (g > 127) result |= 2;
  if (b > 127) result |= 4;

  return result;
}

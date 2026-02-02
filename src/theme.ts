/**
 * Theme support for color palettes
 */

import { Color, AdaptiveColor, TerminalColor, ColorProfile, RGB } from './types';

/**
 * Theme color definition
 */
export interface ThemeColor {
  name: string;
  color: TerminalColor;
}

/**
 * Theme definition
 */
export interface ThemeDefinition {
  name: string;
  colors: Record<string, TerminalColor>;
  isDark?: boolean;
}

/**
 * Create a theme from a definition
 */
export class Theme {
  readonly name: string;
  readonly isDark: boolean;
  private colors: Map<string, TerminalColor>;
  private profile: ColorProfile = ColorProfile.TrueColor;

  constructor(definition: ThemeDefinition) {
    this.name = definition.name;
    this.isDark = definition.isDark ?? true;
    this.colors = new Map(Object.entries(definition.colors));
  }

  /**
   * Set the color profile for rendering
   */
  setProfile(profile: ColorProfile): void {
    this.profile = profile;
  }

  /**
   * Get a color by name
   */
  get(name: string): TerminalColor | undefined {
    return this.colors.get(name);
  }

  /**
   * Get all color names
   */
  colorNames(): string[] {
    return Array.from(this.colors.keys());
  }

  /**
   * Get foreground escape sequence for a named color
   */
  fg(name: string): string {
    const color = this.colors.get(name);
    return color ? color.fg(this.profile) : '';
  }

  /**
   * Get background escape sequence for a named color
   */
  bg(name: string): string {
    const color = this.colors.get(name);
    return color ? color.bg(this.profile) : '';
  }

  /**
   * Add or update a color
   */
  set(name: string, color: TerminalColor): void {
    this.colors.set(name, color);
  }

  /**
   * Remove a color
   */
  remove(name: string): boolean {
    return this.colors.delete(name);
  }

  /**
   * Create a copy of this theme
   */
  clone(): Theme {
    const definition: ThemeDefinition = {
      name: this.name,
      isDark: this.isDark,
      colors: Object.fromEntries(this.colors),
    };
    const theme = new Theme(definition);
    theme.setProfile(this.profile);
    return theme;
  }
}

/**
 * Default dark theme
 */
export const DarkTheme = new Theme({
  name: 'dark',
  isDark: true,
  colors: {
    // Semantic colors
    primary: new Color('#7C3AED'),
    secondary: new Color('#10B981'),
    accent: new Color('#F59E0B'),
    success: new Color('#10B981'),
    warning: new Color('#F59E0B'),
    error: new Color('#EF4444'),
    info: new Color('#3B82F6'),

    // Text colors
    text: new Color('#F3F4F6'),
    textMuted: new Color('#9CA3AF'),
    textSubtle: new Color('#6B7280'),

    // Background colors
    background: new Color('#111827'),
    backgroundAlt: new Color('#1F2937'),
    backgroundHover: new Color('#374151'),

    // Border colors
    border: new Color('#374151'),
    borderHover: new Color('#4B5563'),
    borderFocus: new Color('#7C3AED'),

    // Syntax highlighting
    keyword: new Color('#C084FC'),
    string: new Color('#A5D6FF'),
    number: new Color('#FCD34D'),
    comment: new Color('#6B7280'),
    function: new Color('#60A5FA'),
    variable: new Color('#F472B6'),
    operator: new Color('#9CA3AF'),
  },
});

/**
 * Default light theme
 */
export const LightTheme = new Theme({
  name: 'light',
  isDark: false,
  colors: {
    // Semantic colors
    primary: new Color('#7C3AED'),
    secondary: new Color('#059669'),
    accent: new Color('#D97706'),
    success: new Color('#059669'),
    warning: new Color('#D97706'),
    error: new Color('#DC2626'),
    info: new Color('#2563EB'),

    // Text colors
    text: new Color('#111827'),
    textMuted: new Color('#4B5563'),
    textSubtle: new Color('#6B7280'),

    // Background colors
    background: new Color('#FFFFFF'),
    backgroundAlt: new Color('#F3F4F6'),
    backgroundHover: new Color('#E5E7EB'),

    // Border colors
    border: new Color('#E5E7EB'),
    borderHover: new Color('#D1D5DB'),
    borderFocus: new Color('#7C3AED'),

    // Syntax highlighting
    keyword: new Color('#9333EA'),
    string: new Color('#0284C7'),
    number: new Color('#CA8A04'),
    comment: new Color('#6B7280'),
    function: new Color('#2563EB'),
    variable: new Color('#DB2777'),
    operator: new Color('#4B5563'),
  },
});

/**
 * Create adaptive theme that switches between light and dark
 */
export function createAdaptiveTheme(
  name: string,
  lightColors: Record<string, string>,
  darkColors: Record<string, string>,
  isDarkBackground = true
): Theme {
  const colors: Record<string, TerminalColor> = {};

  // Merge all color keys
  const allKeys = new Set([...Object.keys(lightColors), ...Object.keys(darkColors)]);

  for (const key of allKeys) {
    const light = lightColors[key] || darkColors[key] || '#000000';
    const dark = darkColors[key] || lightColors[key] || '#FFFFFF';
    colors[key] = new AdaptiveColor({ light, dark }, isDarkBackground);
  }

  return new Theme({
    name,
    isDark: isDarkBackground,
    colors,
  });
}

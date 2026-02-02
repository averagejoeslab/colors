import { describe, it, expect } from 'vitest';
import { Theme, DarkTheme, LightTheme, createAdaptiveTheme } from '../src/theme';
import { Color, ColorProfile } from '../src/types';

describe('Theme', () => {
  describe('constructor', () => {
    it('should create theme from definition', () => {
      const theme = new Theme({
        name: 'test',
        colors: {
          primary: new Color('#FF0000'),
          secondary: new Color('#00FF00'),
        },
      });

      expect(theme.name).toBe('test');
      expect(theme.isDark).toBe(true); // default
      expect(theme.colorNames()).toContain('primary');
      expect(theme.colorNames()).toContain('secondary');
    });

    it('should respect isDark setting', () => {
      const lightTheme = new Theme({
        name: 'light',
        isDark: false,
        colors: {},
      });

      expect(lightTheme.isDark).toBe(false);
    });
  });

  describe('get', () => {
    it('should return color by name', () => {
      const color = new Color('#FF0000');
      const theme = new Theme({
        name: 'test',
        colors: { primary: color },
      });

      expect(theme.get('primary')).toBe(color);
    });

    it('should return undefined for unknown color', () => {
      const theme = new Theme({
        name: 'test',
        colors: {},
      });

      expect(theme.get('unknown')).toBeUndefined();
    });
  });

  describe('fg and bg', () => {
    it('should return foreground sequence for named color', () => {
      const theme = new Theme({
        name: 'test',
        colors: { primary: new Color('#FF0000') },
      });
      theme.setProfile(ColorProfile.TrueColor);

      expect(theme.fg('primary')).toBe('\x1b[38;2;255;0;0m');
    });

    it('should return background sequence for named color', () => {
      const theme = new Theme({
        name: 'test',
        colors: { primary: new Color('#00FF00') },
      });
      theme.setProfile(ColorProfile.TrueColor);

      expect(theme.bg('primary')).toBe('\x1b[48;2;0;255;0m');
    });

    it('should return empty string for unknown color', () => {
      const theme = new Theme({
        name: 'test',
        colors: {},
      });

      expect(theme.fg('unknown')).toBe('');
      expect(theme.bg('unknown')).toBe('');
    });
  });

  describe('set and remove', () => {
    it('should add new color', () => {
      const theme = new Theme({
        name: 'test',
        colors: {},
      });

      theme.set('accent', new Color('#0000FF'));
      expect(theme.get('accent')).toBeDefined();
    });

    it('should update existing color', () => {
      const theme = new Theme({
        name: 'test',
        colors: { accent: new Color('#FF0000') },
      });
      theme.setProfile(ColorProfile.TrueColor);

      theme.set('accent', new Color('#0000FF'));
      expect(theme.fg('accent')).toBe('\x1b[38;2;0;0;255m');
    });

    it('should remove color', () => {
      const theme = new Theme({
        name: 'test',
        colors: { accent: new Color('#FF0000') },
      });

      expect(theme.remove('accent')).toBe(true);
      expect(theme.get('accent')).toBeUndefined();
    });

    it('should return false when removing non-existent color', () => {
      const theme = new Theme({
        name: 'test',
        colors: {},
      });

      expect(theme.remove('unknown')).toBe(false);
    });
  });

  describe('clone', () => {
    it('should create independent copy', () => {
      const original = new Theme({
        name: 'original',
        colors: { primary: new Color('#FF0000') },
      });

      const clone = original.clone();
      clone.set('primary', new Color('#0000FF'));

      expect(original.get('primary')?.toHex()).toBe('#ff0000');
      expect(clone.get('primary')?.toHex()).toBe('#0000ff');
    });

    it('should preserve name and isDark', () => {
      const original = new Theme({
        name: 'test',
        isDark: false,
        colors: {},
      });

      const clone = original.clone();
      expect(clone.name).toBe('test');
      expect(clone.isDark).toBe(false);
    });
  });
});

describe('DarkTheme', () => {
  it('should have semantic colors', () => {
    expect(DarkTheme.get('primary')).toBeDefined();
    expect(DarkTheme.get('secondary')).toBeDefined();
    expect(DarkTheme.get('error')).toBeDefined();
    expect(DarkTheme.get('warning')).toBeDefined();
    expect(DarkTheme.get('success')).toBeDefined();
  });

  it('should be dark', () => {
    expect(DarkTheme.isDark).toBe(true);
  });
});

describe('LightTheme', () => {
  it('should have semantic colors', () => {
    expect(LightTheme.get('primary')).toBeDefined();
    expect(LightTheme.get('secondary')).toBeDefined();
    expect(LightTheme.get('error')).toBeDefined();
    expect(LightTheme.get('warning')).toBeDefined();
    expect(LightTheme.get('success')).toBeDefined();
  });

  it('should be light', () => {
    expect(LightTheme.isDark).toBe(false);
  });
});

describe('createAdaptiveTheme', () => {
  it('should create theme with adaptive colors', () => {
    const theme = createAdaptiveTheme(
      'adaptive',
      { primary: '#000000' },
      { primary: '#FFFFFF' },
      true
    );

    expect(theme.name).toBe('adaptive');
    expect(theme.get('primary')).toBeDefined();
  });

  it('should use dark colors when isDarkBackground is true', () => {
    const theme = createAdaptiveTheme(
      'adaptive',
      { primary: '#000000' },
      { primary: '#FFFFFF' },
      true
    );
    theme.setProfile(ColorProfile.TrueColor);

    expect(theme.fg('primary')).toBe('\x1b[38;2;255;255;255m');
  });

  it('should use light colors when isDarkBackground is false', () => {
    const theme = createAdaptiveTheme(
      'adaptive',
      { primary: '#000000' },
      { primary: '#FFFFFF' },
      false
    );
    theme.setProfile(ColorProfile.TrueColor);

    expect(theme.fg('primary')).toBe('\x1b[38;2;0;0;0m');
  });
});

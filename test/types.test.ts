import { describe, it, expect } from 'vitest';
import {
  Color,
  NoColor,
  AdaptiveColor,
  CompleteColor,
  ColorProfile,
} from '../src/types';

describe('Color types', () => {
  describe('NoColor', () => {
    it('should return empty strings for fg and bg', () => {
      const noColor = new NoColor();
      expect(noColor.fg(ColorProfile.TrueColor)).toBe('');
      expect(noColor.bg(ColorProfile.TrueColor)).toBe('');
    });

    it('should return black RGB', () => {
      const noColor = new NoColor();
      expect(noColor.toRGB()).toEqual({ r: 0, g: 0, b: 0 });
    });
  });

  describe('Color', () => {
    describe('from hex', () => {
      it('should parse 6-digit hex', () => {
        const color = new Color('#FF0000');
        expect(color.toRGB()).toEqual({ r: 255, g: 0, b: 0 });
        expect(color.toHex()).toBe('#ff0000');
      });

      it('should parse 3-digit hex', () => {
        const color = new Color('#F00');
        expect(color.toRGB()).toEqual({ r: 255, g: 0, b: 0 });
      });

      it('should generate true color fg sequence', () => {
        const color = new Color('#FF0000');
        expect(color.fg(ColorProfile.TrueColor)).toBe('\x1b[38;2;255;0;0m');
      });

      it('should generate true color bg sequence', () => {
        const color = new Color('#00FF00');
        expect(color.bg(ColorProfile.TrueColor)).toBe('\x1b[48;2;0;255;0m');
      });
    });

    describe('from ANSI code', () => {
      it('should handle basic ANSI colors', () => {
        const red = new Color(1);
        expect(red.fg(ColorProfile.ANSI)).toBe('\x1b[31m');
        expect(red.bg(ColorProfile.ANSI)).toBe('\x1b[41m');
      });

      it('should handle bright ANSI colors', () => {
        const brightRed = new Color(9);
        expect(brightRed.fg(ColorProfile.ANSI)).toBe('\x1b[91m');
        expect(brightRed.bg(ColorProfile.ANSI)).toBe('\x1b[101m');
      });

      it('should handle 256-color codes', () => {
        const color = new Color(196);
        expect(color.fg(ColorProfile.ANSI256)).toBe('\x1b[38;5;196m');
        expect(color.bg(ColorProfile.ANSI256)).toBe('\x1b[48;5;196m');
      });
    });

    it('should return empty string for None profile', () => {
      const color = new Color('#FF0000');
      expect(color.fg(ColorProfile.None)).toBe('');
      expect(color.bg(ColorProfile.None)).toBe('');
    });
  });

  describe('AdaptiveColor', () => {
    it('should use dark color when isDarkBackground is true', () => {
      const adaptive = new AdaptiveColor(
        { light: '#000000', dark: '#FFFFFF' },
        true
      );
      expect(adaptive.toRGB()).toEqual({ r: 255, g: 255, b: 255 });
    });

    it('should use light color when isDarkBackground is false', () => {
      const adaptive = new AdaptiveColor(
        { light: '#000000', dark: '#FFFFFF' },
        false
      );
      expect(adaptive.toRGB()).toEqual({ r: 0, g: 0, b: 0 });
    });

    it('should switch colors when setDarkBackground is called', () => {
      const adaptive = new AdaptiveColor(
        { light: '#000000', dark: '#FFFFFF' },
        true
      );
      expect(adaptive.toHex()).toBe('#ffffff');

      adaptive.setDarkBackground(false);
      expect(adaptive.toHex()).toBe('#000000');
    });
  });

  describe('CompleteColor', () => {
    it('should use appropriate color for each profile', () => {
      const complete = new CompleteColor({
        trueColor: '#FF0000',
        ansi256: '196',
        ansi: '1',
      });

      expect(complete.fg(ColorProfile.TrueColor)).toBe('\x1b[38;2;255;0;0m');
      expect(complete.fg(ColorProfile.ANSI256)).toBe('\x1b[38;5;196m');
      expect(complete.fg(ColorProfile.ANSI)).toBe('\x1b[31m');
      expect(complete.fg(ColorProfile.None)).toBe('');
    });

    it('should return trueColor RGB', () => {
      const complete = new CompleteColor({
        trueColor: '#00FF00',
        ansi256: '46',
        ansi: '2',
      });
      expect(complete.toRGB()).toEqual({ r: 0, g: 255, b: 0 });
    });
  });
});

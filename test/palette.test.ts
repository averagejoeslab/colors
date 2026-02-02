import { describe, it, expect } from 'vitest';
import {
  ANSI,
  ANSIBright,
  ANSIColors,
  WebColors,
  grayscale,
  colorCube,
  rgb,
  hex,
  hsl,
} from '../src/palette';
import { ColorProfile } from '../src/types';

describe('Color palettes', () => {
  describe('ANSI', () => {
    it('should have 8 standard colors', () => {
      expect(Object.keys(ANSI)).toHaveLength(8);
    });

    it('should have correct color codes', () => {
      expect(ANSI.black.fg(ColorProfile.ANSI)).toBe('\x1b[30m');
      expect(ANSI.red.fg(ColorProfile.ANSI)).toBe('\x1b[31m');
      expect(ANSI.green.fg(ColorProfile.ANSI)).toBe('\x1b[32m');
      expect(ANSI.yellow.fg(ColorProfile.ANSI)).toBe('\x1b[33m');
      expect(ANSI.blue.fg(ColorProfile.ANSI)).toBe('\x1b[34m');
      expect(ANSI.magenta.fg(ColorProfile.ANSI)).toBe('\x1b[35m');
      expect(ANSI.cyan.fg(ColorProfile.ANSI)).toBe('\x1b[36m');
      expect(ANSI.white.fg(ColorProfile.ANSI)).toBe('\x1b[37m');
    });
  });

  describe('ANSIBright', () => {
    it('should have 8 bright colors', () => {
      expect(Object.keys(ANSIBright)).toHaveLength(8);
    });

    it('should have correct bright color codes', () => {
      expect(ANSIBright.black.fg(ColorProfile.ANSI)).toBe('\x1b[90m');
      expect(ANSIBright.red.fg(ColorProfile.ANSI)).toBe('\x1b[91m');
      expect(ANSIBright.white.fg(ColorProfile.ANSI)).toBe('\x1b[97m');
    });
  });

  describe('ANSIColors', () => {
    it('should have 16 colors', () => {
      expect(Object.keys(ANSIColors)).toHaveLength(16);
    });

    it('should include both standard and bright colors', () => {
      expect(ANSIColors.red).toBeDefined();
      expect(ANSIColors.brightRed).toBeDefined();
    });
  });

  describe('WebColors', () => {
    it('should have many named colors', () => {
      expect(Object.keys(WebColors).length).toBeGreaterThan(100);
    });

    it('should have correct hex values', () => {
      expect(WebColors.red.toHex()).toBe('#ff0000');
      expect(WebColors.green.toHex()).toBe('#008000');
      expect(WebColors.blue.toHex()).toBe('#0000ff');
      expect(WebColors.white.toHex()).toBe('#ffffff');
      expect(WebColors.black.toHex()).toBe('#000000');
    });
  });

  describe('grayscale', () => {
    it('should return colors in grayscale range', () => {
      const dark = grayscale(0);
      const light = grayscale(23);

      expect(dark.fg(ColorProfile.ANSI256)).toBe('\x1b[38;5;232m');
      expect(light.fg(ColorProfile.ANSI256)).toBe('\x1b[38;5;255m');
    });

    it('should clamp out of range values', () => {
      const tooLow = grayscale(-5);
      const tooHigh = grayscale(30);

      expect(tooLow.fg(ColorProfile.ANSI256)).toBe('\x1b[38;5;232m');
      expect(tooHigh.fg(ColorProfile.ANSI256)).toBe('\x1b[38;5;255m');
    });
  });

  describe('colorCube', () => {
    it('should return colors in 6x6x6 cube range', () => {
      const black = colorCube(0, 0, 0);
      const red = colorCube(5, 0, 0);
      const white = colorCube(5, 5, 5);

      expect(black.fg(ColorProfile.ANSI256)).toBe('\x1b[38;5;16m');
      expect(red.fg(ColorProfile.ANSI256)).toBe('\x1b[38;5;196m');
      expect(white.fg(ColorProfile.ANSI256)).toBe('\x1b[38;5;231m');
    });

    it('should clamp out of range values', () => {
      const clamped = colorCube(10, -2, 3);
      expect(clamped.fg(ColorProfile.ANSI256)).toBe('\x1b[38;5;' + (16 + 36 * 5 + 6 * 0 + 3) + 'm');
    });
  });

  describe('rgb', () => {
    it('should create color from RGB values', () => {
      const red = rgb(255, 0, 0);
      expect(red.toRGB()).toEqual({ r: 255, g: 0, b: 0 });
      expect(red.toHex()).toBe('#ff0000');
    });

    it('should clamp out of range values', () => {
      const clamped = rgb(300, -50, 128);
      expect(clamped.toRGB()).toEqual({ r: 255, g: 0, b: 128 });
    });
  });

  describe('hex', () => {
    it('should create color from hex string with #', () => {
      const color = hex('#ff0000');
      expect(color.toHex()).toBe('#ff0000');
    });

    it('should create color from hex string without #', () => {
      const color = hex('00ff00');
      expect(color.toHex()).toBe('#00ff00');
    });
  });

  describe('hsl', () => {
    it('should create red from HSL', () => {
      const red = hsl(0, 1, 0.5);
      const rgb = red.toRGB();
      expect(rgb.r).toBe(255);
      expect(rgb.g).toBe(0);
      expect(rgb.b).toBe(0);
    });

    it('should create green from HSL', () => {
      const green = hsl(120, 1, 0.5);
      const rgb = green.toRGB();
      expect(rgb.r).toBe(0);
      expect(rgb.g).toBe(255);
      expect(rgb.b).toBe(0);
    });

    it('should create blue from HSL', () => {
      const blue = hsl(240, 1, 0.5);
      const rgb = blue.toRGB();
      expect(rgb.r).toBe(0);
      expect(rgb.g).toBe(0);
      expect(rgb.b).toBe(255);
    });

    it('should handle grayscale (saturation = 0)', () => {
      const gray = hsl(0, 0, 0.5);
      const rgb = gray.toRGB();
      expect(rgb.r).toBeCloseTo(128, 0);
      expect(rgb.g).toBeCloseTo(128, 0);
      expect(rgb.b).toBeCloseTo(128, 0);
    });
  });
});

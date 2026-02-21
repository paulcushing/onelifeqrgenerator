import { describe, expect, it } from 'vitest';

import { buildQrRenderOptions } from '@/lib/qr/options';

describe('qr options builder', () => {
  it('returns defaults', () => {
    expect(buildQrRenderOptions()).toEqual({
      size: 1024,
      margin: 2,
      logoScale: 0.2,
      errorCorrectionLevel: 'H',
      dotStyle: 'square',
      cornerSquareStyle: 'square',
      cornerDotStyle: 'dot',
      darkColor: '#102a23',
      lightColor: '#ffffff',
      transparentBackground: false,
      useDotGradient: false,
      gradientStart: '#0f766e',
      gradientEnd: '#0f172a',
      logoColor: '#000000',
    });
  });

  it('applies valid overrides', () => {
    expect(buildQrRenderOptions({ size: 768, logoScale: 0.15, darkColor: '#000000' })).toMatchObject({
      size: 768,
      logoScale: 0.15,
      margin: 2,
      darkColor: '#000000',
    });
  });

  it('applies style preset defaults', () => {
    expect(buildQrRenderOptions({}, 'bold')).toMatchObject({
      dotStyle: 'classy-rounded',
      useDotGradient: true,
      darkColor: '#0f172a',
      logoColor: '#0f172a',
    });
  });

  it('throws for unsafe logo size', () => {
    expect(() => buildQrRenderOptions({ logoScale: 0.35 })).toThrow(
      'Logo scale must stay between 0.08 and 0.28 for scan reliability.',
    );
  });

  it('throws for invalid colors', () => {
    expect(() => buildQrRenderOptions({ darkColor: 'red' })).toThrow('QR colors must be valid hex colors.');
    expect(() => buildQrRenderOptions({ logoColor: 'red' })).toThrow('Logo color must be a valid hex color.');
  });
});

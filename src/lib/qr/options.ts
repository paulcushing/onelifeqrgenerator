export type QrFormat = 'png' | 'jpg';

export type QrStylePreset = 'clean' | 'rounded' | 'bold';
export type QrDotStyle = 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'square' | 'extra-rounded';
export type QrCornerSquareStyle =
  | 'dot'
  | 'square'
  | 'extra-rounded'
  | 'rounded'
  | 'dots'
  | 'classy'
  | 'classy-rounded';
export type QrCornerDotStyle =
  | 'dot'
  | 'square'
  | 'rounded'
  | 'dots'
  | 'classy'
  | 'classy-rounded'
  | 'extra-rounded';

export const QR_STYLE_PRESETS: Array<{ label: string; value: QrStylePreset }> = [
  { label: 'Clean (Recommended)', value: 'clean' },
  { label: 'Rounded', value: 'rounded' },
  { label: 'Bold', value: 'bold' },
];

export const QR_DOT_STYLE_OPTIONS: Array<{ label: string; value: QrDotStyle }> = [
  { label: 'Square', value: 'square' },
  { label: 'Rounded', value: 'rounded' },
  { label: 'Dots', value: 'dots' },
  { label: 'Classy', value: 'classy' },
  { label: 'Classy Rounded', value: 'classy-rounded' },
  { label: 'Extra Rounded', value: 'extra-rounded' },
];

export const QR_CORNER_SQUARE_STYLE_OPTIONS: Array<{ label: string; value: QrCornerSquareStyle }> = [
  { label: 'Square', value: 'square' },
  { label: 'Rounded', value: 'rounded' },
  { label: 'Dot', value: 'dot' },
  { label: 'Dots', value: 'dots' },
  { label: 'Classy', value: 'classy' },
  { label: 'Classy Rounded', value: 'classy-rounded' },
  { label: 'Extra Rounded', value: 'extra-rounded' },
];

export const QR_CORNER_DOT_STYLE_OPTIONS: Array<{ label: string; value: QrCornerDotStyle }> = [
  { label: 'Dot', value: 'dot' },
  { label: 'Square', value: 'square' },
  { label: 'Rounded', value: 'rounded' },
  { label: 'Dots', value: 'dots' },
  { label: 'Classy', value: 'classy' },
  { label: 'Classy Rounded', value: 'classy-rounded' },
  { label: 'Extra Rounded', value: 'extra-rounded' },
];

export type QrRenderOptions = {
  size: number;
  margin: number;
  logoScale: number;
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  dotStyle: QrDotStyle;
  cornerSquareStyle: QrCornerSquareStyle;
  cornerDotStyle: QrCornerDotStyle;
  darkColor: string;
  lightColor: string;
  useDotGradient: boolean;
  gradientStart: string;
  gradientEnd: string;
};

const BASE_OPTIONS: QrRenderOptions = {
  size: 1024,
  margin: 2,
  logoScale: 0.2,
  errorCorrectionLevel: 'H',
  dotStyle: 'square',
  cornerSquareStyle: 'square',
  cornerDotStyle: 'dot',
  darkColor: '#102a23',
  lightColor: '#ffffff',
  useDotGradient: false,
  gradientStart: '#0f766e',
  gradientEnd: '#0f172a',
};

const PRESET_OVERRIDES: Record<QrStylePreset, Partial<QrRenderOptions>> = {
  clean: {
    dotStyle: 'square',
    cornerSquareStyle: 'square',
    cornerDotStyle: 'dot',
    darkColor: '#102a23',
    lightColor: '#ffffff',
    useDotGradient: false,
  },
  rounded: {
    dotStyle: 'rounded',
    cornerSquareStyle: 'extra-rounded',
    cornerDotStyle: 'rounded',
    darkColor: '#14532d',
    lightColor: '#f8fafc',
    useDotGradient: false,
  },
  bold: {
    dotStyle: 'classy-rounded',
    cornerSquareStyle: 'classy-rounded',
    cornerDotStyle: 'classy',
    darkColor: '#0f172a',
    lightColor: '#f8fafc',
    useDotGradient: true,
    gradientStart: '#0f766e',
    gradientEnd: '#0f172a',
    logoScale: 0.18,
  },
};

export function buildQrRenderOptions(
  overrides: Partial<QrRenderOptions> = {},
  preset: QrStylePreset = 'clean',
): QrRenderOptions {
  const options = {
    ...BASE_OPTIONS,
    ...PRESET_OVERRIDES[preset],
    ...overrides,
  };

  if (options.size < 256) {
    throw new Error('QR size must be at least 256px.');
  }

  if (options.margin < 1) {
    throw new Error('QR margin must be at least 1 module.');
  }

  if (options.logoScale < 0.08 || options.logoScale > 0.28) {
    throw new Error('Logo scale must stay between 0.08 and 0.28 for scan reliability.');
  }

  if (!isHexColor(options.darkColor) || !isHexColor(options.lightColor)) {
    throw new Error('QR colors must be valid hex colors.');
  }

  if (options.useDotGradient && (!isHexColor(options.gradientStart) || !isHexColor(options.gradientEnd))) {
    throw new Error('Gradient colors must be valid hex colors.');
  }

  return options;
}

export function getPresetOverrides(preset: QrStylePreset): Partial<QrRenderOptions> {
  return PRESET_OVERRIDES[preset];
}

function isHexColor(input: string): boolean {
  return /^#([A-Fa-f0-9]{6})$/.test(input);
}

import QRCodeStyling from 'qr-code-styling';

import type { QrFormat, QrRenderOptions } from '@/lib/qr/options';

type GenerateStyledQrInput = {
  url: string;
  logoSrc?: string;
  options: QrRenderOptions;
};

export type StyledQrArtifact = {
  instance: QRCodeStyling;
  previewUrl: string;
};

export async function generateStyledQr(input: GenerateStyledQrInput): Promise<StyledQrArtifact> {
  const qrCode = new QRCodeStyling({
    width: input.options.size,
    height: input.options.size,
    type: 'canvas',
    data: input.url,
    image: input.logoSrc,
    margin: input.options.margin,
    qrOptions: {
      errorCorrectionLevel: input.options.errorCorrectionLevel,
    },
    dotsOptions: {
      type: input.options.dotStyle,
      color: input.options.darkColor,
      gradient: input.options.useDotGradient
        ? {
            type: 'linear',
            rotation: Math.PI / 4,
            colorStops: [
              { offset: 0, color: input.options.gradientStart },
              { offset: 1, color: input.options.gradientEnd },
            ],
          }
        : undefined,
    },
    cornersSquareOptions: {
      type: input.options.cornerSquareStyle,
      color: input.options.darkColor,
    },
    cornersDotOptions: {
      type: input.options.cornerDotStyle,
      color: input.options.darkColor,
    },
    backgroundOptions: {
      color: input.options.transparentBackground ? 'transparent' : input.options.lightColor,
    },
    imageOptions: {
      imageSize: input.options.logoScale,
      margin: Math.round(input.options.size * 0.03),
      hideBackgroundDots: true,
      crossOrigin: 'anonymous',
    },
  });

  const previewBlob = await getQrBlob(qrCode, 'png');

  return {
    instance: qrCode,
    previewUrl: URL.createObjectURL(previewBlob),
  };
}

export async function downloadStyledQr(
  artifact: StyledQrArtifact,
  format: QrFormat,
  fileBaseName: string,
): Promise<void> {
  const extension = format === 'jpg' ? 'jpeg' : 'png';
  const blob = await getQrBlob(artifact.instance, extension);
  const objectUrl = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = `${fileBaseName}.${format}`;
  anchor.click();

  URL.revokeObjectURL(objectUrl);
}

export function disposeStyledQr(artifact: StyledQrArtifact | null): void {
  if (!artifact) {
    return;
  }

  URL.revokeObjectURL(artifact.previewUrl);
}

async function getQrBlob(qrCode: QRCodeStyling, extension: 'png' | 'jpeg'): Promise<Blob> {
  const rawData = await qrCode.getRawData(extension);

  if (rawData instanceof Blob) {
    return rawData;
  }

  if (rawData instanceof ArrayBuffer) {
    return new Blob([rawData], { type: extension === 'png' ? 'image/png' : 'image/jpeg' });
  }

  if (rawData && ArrayBuffer.isView(rawData)) {
    const view = Uint8Array.from(rawData);
    return new Blob([view], { type: extension === 'png' ? 'image/png' : 'image/jpeg' });
  }

  throw new Error('Unable to create QR code image data.');
}

import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { QrGeneratorCard } from '@/components/qr-generator-card';

const mockGenerateStyledQr = vi.fn();
const mockDownloadStyledQr = vi.fn();
const mockDisposeStyledQr = vi.fn();

vi.mock('@/lib/qr/generator', () => ({
  generateStyledQr: (...args: unknown[]) => mockGenerateStyledQr(...args),
  downloadStyledQr: (...args: unknown[]) => mockDownloadStyledQr(...args),
  disposeStyledQr: (...args: unknown[]) => mockDisposeStyledQr(...args),
}));

describe('QrGeneratorCard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('blocks generation for disallowed domains', async () => {
    render(<QrGeneratorCard />);

    const input = screen.getByLabelText('URL Input');
    fireEvent.change(input, { target: { value: 'https://example.com/nope' } });

    fireEvent.click(screen.getByRole('button', { name: 'Generate QR' }));

    await waitFor(() => {
      expect(screen.getByText(/This domain is not in the approved/i)).toBeInTheDocument();
    });

    expect(mockGenerateStyledQr).not.toHaveBeenCalled();
  });

  it('disables jpg download and shows message when transparency is enabled', () => {
    render(<QrGeneratorCard />);

    fireEvent.click(screen.getByRole('button', { name: 'Show Advanced' }));
    fireEvent.click(screen.getByLabelText('Transparent background (PNG only)'));

    const jpgButton = screen.getByRole('button', { name: 'Download JPG' });
    expect(jpgButton).toBeDisabled();
    expect(jpgButton.closest('span')).toHaveAttribute(
      'title',
      "saving as a jpg isn't supported with transparency.",
    );
  });

  it('generates preview and enables downloads', async () => {
    mockGenerateStyledQr.mockResolvedValue({
      instance: {},
      previewUrl: 'blob:http://localhost/preview',
    });

    render(<QrGeneratorCard />);

    const input = screen.getByLabelText('URL Input');
    fireEvent.change(input, { target: { value: 'https://media.olc.church/events/fall' } });

    const generateButton = screen.getByRole('button', { name: 'Generate QR' });
    fireEvent.click(generateButton);

    await waitFor(() => {
      expect(screen.getByAltText('Generated QR code preview')).toBeInTheDocument();
    });

    const pngButton = screen.getByRole('button', { name: 'Download PNG' });
    const jpgButton = screen.getByRole('button', { name: 'Download JPG' });
    expect(pngButton).toBeEnabled();
    expect(jpgButton).toBeEnabled();

    fireEvent.click(pngButton);
    await waitFor(() => {
      expect(mockDownloadStyledQr).toHaveBeenCalled();
    });
  });
});

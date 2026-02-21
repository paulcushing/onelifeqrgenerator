import { describe, expect, it } from 'vitest';

import { getAllowedDomainSettings, isAllowedDomainUrl, normalizeUrl, validateAllowedDomainUrl } from '@/lib/qr/validation';

describe('qr url validation', () => {
  it('loads allowed domain configuration', () => {
    const settings = getAllowedDomainSettings();

    expect(settings.domains.length).toBeGreaterThan(0);
  });

  it('normalizes urls by removing hash fragments', () => {
    expect(normalizeUrl('https://olc.church/events#upcoming')).toBe('https://olc.church/events');
  });

  it('accepts urls from allowed domains and rejects others', () => {
    expect(isAllowedDomainUrl('https://olc.church/summer-camp')).toBe(true);
    expect(isAllowedDomainUrl('https://media.olc.church/watch')).toBe(true);
    expect(isAllowedDomainUrl('https://example.com/')).toBe(false);
  });

  it('returns typed error for malformed urls', () => {
    const result = validateAllowedDomainUrl('not-a-url');

    expect(result).toEqual({
      ok: false,
      error: 'Enter a valid URL.',
    });
  });

  it('returns typed error for disallowed domain', () => {
    const result = validateAllowedDomainUrl('https://vercel.com');

    expect(result).toEqual({
      ok: false,
      error: 'This domain is not in the approved allowlist.',
    });
  });
});

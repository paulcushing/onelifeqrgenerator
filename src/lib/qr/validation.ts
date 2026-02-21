import { z } from 'zod';

import allowedDomainsJson from '@/config/allowed-domains.json';

const allowedDomainSettingsSchema = z.object({
  domains: z.array(z.string().min(1)).min(1),
});

export type AllowedDomainSettings = z.infer<typeof allowedDomainSettingsSchema>;

const allowedDomainSettings = allowedDomainSettingsSchema.parse(allowedDomainsJson);
const domainAllowlist = new Set(
  allowedDomainSettings.domains.map((domain) => normalizeDomain(domain)),
);

export function getAllowedDomainSettings(): AllowedDomainSettings {
  return allowedDomainSettings;
}

export function normalizeUrl(input: string): string {
  const parsed = new URL(input);
  parsed.hash = '';

  return parsed.toString();
}

export function normalizeDomain(input: string): string {
  return input.trim().toLowerCase();
}

export function isAllowedDomainUrl(input: string): boolean {
  try {
    const hostname = normalizeDomain(new URL(input).hostname);

    for (const allowedDomain of domainAllowlist) {
      if (isAllowedHostname(hostname, allowedDomain)) {
        return true;
      }
    }

    return false;
  } catch {
    return false;
  }
}

export function validateAllowedDomainUrl(
  input: string,
): { ok: true; value: string } | { ok: false; error: string } {
  const parsed = z.string().url().safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: 'Enter a valid URL.' };
  }

  if (!isAllowedDomainUrl(input)) {
    return {
      ok: false,
      error: 'This domain is not in the approved allowlist.',
    };
  }

  return { ok: true, value: normalizeUrl(input) };
}

function isAllowedHostname(hostname: string, allowedDomain: string): boolean {
  if (allowedDomain.startsWith('*.')) {
    const wildcardRoot = allowedDomain.slice(2);

    return hostname === wildcardRoot || hostname.endsWith(`.${wildcardRoot}`);
  }

  return hostname === allowedDomain;
}

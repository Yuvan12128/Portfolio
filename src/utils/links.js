/**
 * Validates that a URL is a non-empty http(s) link or mailto link.
 * Prevents broken anchors or unsafe javascript: schemes.
 */
export function isValidUrl(url) {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;

  if (trimmed.startsWith('mailto:')) {
    return trimmed.length > 7 && trimmed.includes('@');
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Formats an email address into a safe mailto: URI.
 */
export function formatMailto(email) {
  if (typeof email !== 'string' || !email.includes('@')) return '';
  return `mailto:${email.trim()}`;
}

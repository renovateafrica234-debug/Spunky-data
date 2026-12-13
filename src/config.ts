/**
 * PASTE YOUR FORM LINK HERE:
 * Replace the placeholder string below with your live Google Form URL
 * (e.g. https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true).
 */
export const FORM_LINK = 'https://docs.google.[STRIPPED 79 bytes]?embedded=true';

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/spunkynetwork',
  instagramHandle: '@spunkynetwork',
  website: 'https://spunkynetwork.ng',
  websiteLabel: 'spunkynetwork.ng',
} as const;

export function isPlaceholderFormLink(url: string): boolean {
  return (
    !url ||
    url === 'PASTE YOUR FORM LINK HERE' ||
    url.includes('[STRIPPED') ||
    !/^https?:\/\/[^[\]\s]+$/i.test(url.trim())
  );
}

export function toGoogleFormEmbedUrl(url: string): string {
  const trimmed = url.trim();
  if (isPlaceholderFormLink(trimmed)) {
    return '';
  }
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.hostname === 'docs.google.com' &&
      parsed.pathname.includes('/forms/')
    ) {
      let path = parsed.pathname.replace(/\/+$/, '');
      if (/\/(edit|formResponse|prefill)$/i.test(path)) {
        path = path.replace(/\/(edit|formResponse|prefill)$/i, '/viewform');
      } else if (!/\/viewform$/i.test(path)) {
        path = `${path}/viewform`;
      }
      parsed.pathname = path;
      parsed.search = '?embedded=true';
      parsed.hash = '';
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

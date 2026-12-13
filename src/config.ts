/**
 * PASTE YOUR FORM LINK HERE:
 * Replace the placeholder string below with your live Google Form, Tally, or Typeform URL.
 * Every CTA button on the site automatically links to this URL, and "Fill the DATA Form" embeds it in a modal.
 */
export const FORM_LINK = 'PASTE YOUR FORM LINK HERE';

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
      parsed.searchParams.set('embedded', 'true');
      return parsed.toString();
    }
    return trimmed;
  } catch {
    return '';
  }
}

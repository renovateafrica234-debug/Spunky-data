/**
 * PASTE YOUR FORM LINK HERE:
 * Replace the placeholder string below with your live Google Form, Tally, or Typeform URL.
 * Every CTA button on the site automatically links to this URL.
 */
export const FORM_LINK = 'PASTE YOUR FORM LINK HERE';

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/spunkynetwork',
  instagramHandle: '@spunkynetwork',
  website: 'https://spunkynetwork.ng',
  websiteLabel: 'spunkynetwork.ng',
} as const;

export function isPlaceholderFormLink(url: string): boolean {
  return !url || url === 'PASTE YOUR FORM LINK HERE' || !/^https?:\/\//i.test(url.trim());
}

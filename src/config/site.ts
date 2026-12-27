export const site = {
  name: 'ORUTEC',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://orutec.com').replace(/\/$/, ''),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contato@orutec.com',
};

export function contactHref(subject: string): string {
  return `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}`;
}

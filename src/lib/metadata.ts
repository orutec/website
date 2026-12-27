import type { Metadata } from 'next';
import type { Locale } from 'next-intl';

import { site } from '@/config/site';
import { routing } from '@/i18n/routing';

const openGraphLocale: Record<Locale, string> = {
  'pt-BR': 'pt_BR',
  en: 'en_US',
  es: 'es_ES',
  fr: 'fr_FR',
};

export type Path = '' | '/privacy';

export const localizedUrl = (locale: Locale, path: Path) => `${site.url}/${locale}${path}`;

export function languageAlternates(path: Path): Record<string, string> {
  return {
    ...Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(l, path)])),
    'x-default': localizedUrl(routing.defaultLocale, path),
  };
}

interface PageMetadata {
  locale: Locale;
  path: Path;
  title: string;
  description: string;
  imageAlt: string;
}

export function pageMetadata({
  locale,
  path,
  title,
  description,
  imageAlt,
}: PageMetadata): Metadata {
  const url = localizedUrl(locale, path);
  const image = { url: `/${locale}/og`, width: 1200, height: 630, alt: imageAlt };

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: openGraphLocale[locale],
      alternateLocale: Object.values(openGraphLocale).filter((l) => l !== openGraphLocale[locale]),
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

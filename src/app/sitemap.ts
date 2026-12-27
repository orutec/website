import type { MetadataRoute } from 'next';

import { routing } from '@/i18n/routing';
import { languageAlternates, localizedUrl, type Path } from '@/lib/metadata';

const paths: Path[] = ['', '/privacy'];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      alternates: { languages: languageAlternates(path) },
    })),
  );
}

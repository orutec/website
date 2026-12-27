import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['pt-BR', 'en', 'es', 'fr'],
  defaultLocale: 'pt-BR',
  localePrefix: 'always',
  // Sem cookie: a raiz "/" é negociada pelo Accept-Language; a URL guarda a escolha.
  localeCookie: false,
  // hreflang é emitido pelos metadados e pelo sitemap; evita duas fontes.
  alternateLinks: false,
});

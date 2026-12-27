import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';

import fallback from '../../messages/pt-BR.json';
import { mergeMessages } from './merge';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const messages = (await import(`../../messages/${locale}.json`)) as { default: typeof fallback };

  return { locale, messages: mergeMessages(fallback, messages.default) };
});

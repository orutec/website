import createMiddleware from 'next-intl/middleware';

import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Tudo, exceto APIs, internos do Next e arquivos com extensão.
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};

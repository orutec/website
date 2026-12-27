import { ImageResponse } from 'next/og';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import { tokens } from '@orutec/ui/tokens';

import { routing } from '@/i18n/routing';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return new Response(null, { status: 404 });
  const t = await getTranslations({ locale, namespace: 'Hero' });
  const { color } = tokens;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 80,
        background: color.navy,
        color: color.onNavy,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', fontSize: 40, letterSpacing: 4 }}>
        <div style={{ width: 40, height: 40, marginRight: 24, background: color.primary }} />
        ORUTEC
      </div>
      <div style={{ display: 'flex', maxWidth: 960, fontSize: 72, lineHeight: 1.15 }}>
        {t('title')}
      </div>
      <div style={{ display: 'flex', fontSize: 28, color: color.onNavyMuted }}>orutec.com</div>
    </div>,
    { width: 1200, height: 630 },
  );
}

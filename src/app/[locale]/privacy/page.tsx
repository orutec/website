import type { Metadata } from 'next';
import type { Locale } from 'next-intl';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { Container, Heading, Section, Stack, Text } from '@orutec/ui';

import { site } from '@/config/site';
import { pageMetadata } from '@/lib/metadata';

interface Props {
  params: Promise<{ locale: Locale }>;
}

const sections = ['scope', 'collected', 'purpose', 'hosting', 'rights'] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return pageMetadata({
    locale,
    path: '/privacy',
    title: t('privacyTitle'),
    description: t('privacyDescription'),
    imageAlt: t('ogAlt'),
  });
}

export default function PrivacyPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Privacy');

  return (
    <Section>
      <Container size="narrow">
        <Stack gap={6}>
          <Heading level={1} size="title">
            {t('title')}
          </Heading>
          <Text tone="muted">{t('updated')}</Text>
          {sections.map((id) => (
            <Stack key={id} gap={3}>
              <Heading level={2} size="subtitle">
                {t(`sections.${id}.title`)}
              </Heading>
              <Text>{t(`sections.${id}.body`, { email: site.contactEmail })}</Text>
            </Stack>
          ))}
        </Stack>
      </Container>
    </Section>
  );
}

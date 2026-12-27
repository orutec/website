import type { Metadata } from 'next';
import type { Locale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { pageMetadata } from '@/lib/metadata';
import { About } from '@/sections/About';
import { ContactCta } from '@/sections/ContactCta';
import { Hero } from '@/sections/Hero';
import { Principles } from '@/sections/Principles';
import { Services } from '@/sections/Services';
import { Solutions } from '@/sections/Solutions';

interface Props {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return pageMetadata({
    locale,
    path: '',
    title: t('homeTitle'),
    description: t('homeDescription'),
    imageAlt: t('ogAlt'),
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Solutions />
      <Services />
      <Principles />
      <About />
      <ContactCta />
    </>
  );
}

import { useTranslations } from 'next-intl';

import { Container, Section, Text } from '@orutec/ui';

import { SectionHeading } from '@/components/SectionHeading';

import styles from './About.module.css';

export function About() {
  const t = useTranslations('About');

  return (
    <Section id="about" aria-labelledby="about-title">
      <Container size="narrow">
        <SectionHeading id="about-title" eyebrow={t('eyebrow')} title={t('title')} />
        <Text className={styles.body}>{t('body')}</Text>
      </Container>
    </Section>
  );
}

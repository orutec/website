import { useTranslations } from 'next-intl';

import { Container, Heading, Icon, Section, Text } from '@orutec/ui';

import { SectionHeading } from '@/components/SectionHeading';
import { services } from '@/content/services';

import styles from './Cards.module.css';

export function Services() {
  const t = useTranslations('Services');

  return (
    <Section id="services" aria-labelledby="services-title">
      <Container>
        <SectionHeading id="services-title" eyebrow={t('eyebrow')} title={t('title')} />
        <ul className={styles.grid}>
          {services.map(({ id, icon }) => (
            <li key={id} className={styles.card}>
              <Icon name={icon} size={32} className={styles.icon} />
              <Heading level={3}>{t(`items.${id}.title`)}</Heading>
              <Text tone="muted">{t(`items.${id}.description`)}</Text>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

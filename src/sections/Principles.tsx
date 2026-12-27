import { useTranslations } from 'next-intl';

import { Container, Heading, Icon, Section, Text } from '@orutec/ui';

import { principles } from '@/content/services';

import styles from './Principles.module.css';

export function Principles() {
  const t = useTranslations('Principles');

  return (
    <Section tone="navy" aria-labelledby="principles-title">
      <Container className={styles.layout}>
        <Heading id="principles-title" className={styles.title}>
          {t('title')}
        </Heading>
        <ul className={styles.list}>
          {principles.map((id) => (
            <li key={id} className={styles.item}>
              <Icon name="check" className={styles.icon} />
              <div>
                <Heading level={3} className={styles.name}>
                  {t(`items.${id}.title`)}
                </Heading>
                <Text className={styles.text}>{t(`items.${id}.description`)}</Text>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

import { useTranslations } from 'next-intl';

import { Container, Heading, Icon, Inline, LinkButton, Section, Stack, Text } from '@orutec/ui';

import { HeroGraphic } from '@/components/HeroGraphic';

import styles from './Hero.module.css';

export function Hero() {
  const t = useTranslations('Hero');

  return (
    <Section id="top" aria-labelledby="hero-title" className={styles.hero}>
      <Container className={styles.layout}>
        <Stack gap={5}>
          <Heading level={1} id="hero-title">
            {t('title')}
          </Heading>
          <Text size="lg" tone="muted" className={styles.lead}>
            {t('description')}
          </Text>
          <Inline gap={3}>
            <LinkButton href="#solutions" size="lg">
              {t('primary')}
              <Icon name="arrow-right" size={18} />
            </LinkButton>
            <LinkButton href="#contact" size="lg" variant="secondary">
              {t('secondary')}
            </LinkButton>
          </Inline>
        </Stack>
        <HeroGraphic />
      </Container>
    </Section>
  );
}

import { useTranslations } from 'next-intl';

import { Container, Heading, Icon, LinkButton, Section, Stack, Text } from '@orutec/ui';

import { contactHref, site } from '@/config/site';

import styles from './ContactCta.module.css';

export function ContactCta() {
  const t = useTranslations('Cta');

  return (
    <Section id="contact" tone="surface" aria-labelledby="contact-title">
      <Container>
        <Stack gap={5} align="center" className={styles.panel}>
          <Heading id="contact-title">{t('title')}</Heading>
          <Text size="lg" className={styles.description}>
            {t('description')}
          </Text>
          <LinkButton href={contactHref(t('subject'))} size="lg" variant="inverse">
            <Icon name="mail" size={18} />
            {t('button')}
          </LinkButton>
          {/* Endereço visível para quem não tem cliente de e-mail configurado. */}
          <Text size="sm" className={styles.email}>
            {t('emailHint', { email: site.contactEmail })}
          </Text>
        </Stack>
      </Container>
    </Section>
  );
}

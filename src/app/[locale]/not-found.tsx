import { useTranslations } from 'next-intl';

import { Container, getButtonClassName, Heading, Section, Stack, Text } from '@orutec/ui';

import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <Section>
      <Container size="narrow">
        <Stack gap={5} align="flex-start">
          <Heading level={1} size="title">
            {t('title')}
          </Heading>
          <Text tone="muted">{t('description')}</Text>
          <Link href="/" className={getButtonClassName()}>
            {t('back')}
          </Link>
        </Stack>
      </Container>
    </Section>
  );
}

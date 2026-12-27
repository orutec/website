'use client';

import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

import { Button, Container, Heading, Section, Stack, Text } from '@orutec/ui';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('Error');

  useEffect(() => console.error(error), [error]);

  return (
    <Section>
      <Container size="narrow">
        <Stack gap={5} align="flex-start">
          <Heading level={1} size="title">
            {t('title')}
          </Heading>
          <Text tone="muted">{t('description')}</Text>
          <Button onClick={reset}>{t('retry')}</Button>
        </Stack>
      </Container>
    </Section>
  );
}

'use client';

import '@orutec/ui/styles.css';

import { Button, Container, Heading, Stack } from '@orutec/ui';

// Substitui o layout raiz, sem provider de idioma: usa o idioma padrão.
import messages from '../../messages/pt-BR.json';

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="pt-BR">
      <body>
        <Container size="narrow">
          <Stack gap={5} align="flex-start">
            <Heading level={1} size="title">
              {messages.Error.title}
            </Heading>
            <Button onClick={reset}>{messages.Error.retry}</Button>
          </Stack>
        </Container>
      </body>
    </html>
  );
}

import { useMessages, useTranslations } from 'next-intl';

import { Badge, Container, Heading, Icon, Section, Text } from '@orutec/ui';

import { SectionHeading } from '@/components/SectionHeading';
import { categories, products } from '@/content/solutions';

import styles from './Cards.module.css';

export function Solutions() {
  const t = useTranslations('Solutions');
  // Produtos vêm de dados: as chaves não são conhecidas em tempo de compilação.
  const messages = useMessages() as unknown as {
    Solutions: { products: Record<string, { description: string }> };
  };

  return (
    <Section id="solutions" tone="surface" aria-labelledby="solutions-title">
      <Container>
        <SectionHeading
          id="solutions-title"
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
        />
        <ul className={styles.grid}>
          {categories.map(({ id, icon }) => (
            <li key={id} className={styles.card}>
              <Icon name={icon} size={32} className={styles.icon} />
              <Heading level={3}>{t(`categories.${id}.title`)}</Heading>
              <Text tone="muted">{t(`categories.${id}.description`)}</Text>
            </li>
          ))}
        </ul>
        {products.length > 0 && (
          <ul className={styles.grid}>
            {products.map((product) => (
              <li key={product.id} className={styles.card}>
                <Badge variant="primary">{t(`categories.${product.category}.title`)}</Badge>
                <Heading level={3}>
                  <a href={product.url}>{product.name}</a>
                </Heading>
                <Text tone="muted">{messages.Solutions.products[product.id]?.description}</Text>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </Section>
  );
}

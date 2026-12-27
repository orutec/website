import { Heading, Stack, Text } from '@orutec/ui';

import styles from './SectionHeading.module.css';

interface Props {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ id, eyebrow, title, description }: Props) {
  return (
    <Stack gap={3} className={styles.heading}>
      <Text as="span" size="sm" className={styles.eyebrow}>
        {eyebrow}
      </Text>
      <Heading id={id}>{title}</Heading>
      {description && (
        <Text size="lg" className={styles.description}>
          {description}
        </Text>
      )}
    </Stack>
  );
}

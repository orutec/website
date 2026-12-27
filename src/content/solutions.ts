import type { IconName } from '@orutec/ui/icons';

export const categories = [
  { id: 'saas', icon: 'saas' },
  { id: 'automation', icon: 'automation' },
  { id: 'integrations', icon: 'integration' },
  { id: 'tools', icon: 'tools' },
] as const satisfies ReadonlyArray<{ id: string; icon: IconName }>;

export interface Product {
  /** Chave em `Solutions.products.<id>` nos quatro arquivos de mensagens. */
  id: string;
  /** Nome próprio, não traduzido. */
  name: string;
  category: (typeof categories)[number]['id'];
  url: string;
}

/**
 * Para publicar um produto, adicione-o aqui e inclua
 * `Solutions.products.<id>.description` em cada idioma.
 */
export const products: readonly Product[] = [];

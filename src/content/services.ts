import type { IconName } from '@orutec/ui/icons';

export const services = [
  { id: 'development', icon: 'code' },
  { id: 'integrations', icon: 'integration' },
  { id: 'automation', icon: 'automation' },
  { id: 'consulting', icon: 'consulting' },
] as const satisfies ReadonlyArray<{ id: string; icon: IconName }>;

export const principles = ['results', 'architecture', 'simplicity', 'technology', 'needs'] as const;
